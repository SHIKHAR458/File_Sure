import { recognisedClassifications, recognisedJurisdictions } from "./codes.ts"

export type Kind = "CIN" | "LLPIN"
export interface InputLine {
  original: string
  normalised: string
  line: number
}

// ASCII case folding avoids converting non-ASCII lookalikes into valid letters.
export function normaliseLine(original: string, line = 1): InputLine {
  return { original, normalised: original.replace(/^[\p{White_Space}]+|[\p{White_Space}]+$/gu, "").replace(/[a-z]/g, c => c.toUpperCase()), line }
}

type Segment = "identifier" | "listing" | "activity" | "jurisdiction" | "year"
  | "classification" | "registration" | "prefix" | "separator" | "suffix"

export interface Issue {
  severity: "error" | "review"
  position?: number
  range?: { start: number; end: number }
  code: "invisible-character" | "multiple-columns" | "missing-hyphen" | "unknown-type" | "length" | "segment" | "unfamiliar-code" | "year-conflict"
  segment: Segment
  message: string
}

interface Rule {
  segment: Segment
  width: number
  pattern: RegExp
  required: string
  known?: ReadonlySet<string>
}

export const rules: Record<Kind, readonly Rule[]> = {
  CIN: [
    { segment: "listing", width: 1, pattern: /^[LU]$/, required: "L or U" },
    { segment: "activity", width: 5, pattern: /^[0-9]{5}$/, required: "five digits" },
    { segment: "jurisdiction", width: 2, pattern: /^[A-Z]{2}$/, required: "two letters", known: recognisedJurisdictions },
    { segment: "year", width: 4, pattern: /^[0-9]{4}$/, required: "four digits" },
    { segment: "classification", width: 3, pattern: /^[A-Z]{3}$/, required: "three letters", known: recognisedClassifications },
    { segment: "registration", width: 6, pattern: /^[0-9]{6}$/, required: "six digits" }
  ],
  LLPIN: [
    { segment: "prefix", width: 3, pattern: /^[A-Z]{3}$/, required: "three letters" },
    { segment: "separator", width: 1, pattern: /^-$/, required: "an ASCII hyphen (-)" },
    { segment: "suffix", width: 4, pattern: /^[0-9]{4}$/, required: "four digits" }
  ]
}

export interface ValidationOptions {
  expectedKind?: Kind
  expectedIncorporationYear?: string
}

export interface FormatResult extends InputLine {
  kind: Kind | null
  standardFormat: boolean
  issues: Issue[]
}

// A candidate selects field diagnostics, never registry identity.
function candidate(value: string): Kind | null {
  if (/^[A-Z ]+$/u.test(value) && value.includes(" ")) return null
  if (/^[LU][0-9]/.test(value) || /^.[0-9]{5}[A-Z]{2}/.test(value) || value.length === 21) return "CIN"
  if (/^[A-Z]{3}(?:[^A-Z0-9]|.?[0-9]{4}$)/.test(value) || value[3] === "-") return "LLPIN"
  return null
}

function checkLine(row: InputLine, options: ValidationOptions): FormatResult {
  const { original, normalised: value } = row
  const issues: Issue[] = []
  const result: FormatResult = { ...row, kind: null, standardFormat: false, issues }
  if (!value) return result

  if (original.includes("\t")) {
    issues.push({ severity: "error", code: "multiple-columns", segment: "identifier",
      message: "Tab-separated cells detected. Paste only the identifier column." })
  }
  if (/\p{Default_Ignorable_Code_Point}/u.test(original)) {
    let position = 0
    for (const character of original) {
      position++
      if (!/\p{Default_Ignorable_Code_Point}/u.test(character)) continue
      const hex = character.codePointAt(0)!.toString(16).toUpperCase().padStart(4, "0")
      issues.push({ severity: "error", code: "invisible-character", segment: "identifier", position,
        message: `Remove invisible character U+${hex} at position ${position} in the original line.` })
    }
  }
  if (issues.length) return result

  const kind = options.expectedKind ?? candidate(value)
  result.kind = kind
  if (!kind) {
    issues.push({ severity: "error", code: "unknown-type", segment: "identifier",
      message: "Unrecognised identifier or possible header. Enter a CIN or domestic LLPIN." })
    return result
  }
  if (kind === "LLPIN" && /^[A-Z]{3}[0-9]{4}$/.test(value)) {
    issues.push({ severity: "error", code: "missing-hyphen", segment: "separator",
      message: "Insert a hyphen between the three letters and four digits." })
    return result
  }
  const length = kind === "CIN" ? 21 : 8
  if (value.length !== length) {
    issues.push({ severity: "error", code: "length", segment: "identifier",
      message: `Expected ${length} characters for ${kind}; found ${value.length}. Check for missing or extra characters.` })
    return result
  }
  let offset = 0
  for (const rule of rules[kind]) {
    const part = value.slice(offset, offset + rule.width)
    const position = offset + 1
    offset += rule.width
    if (!rule.pattern.test(part)) {
      issues.push({ severity: "error", code: "segment", segment: rule.segment, range: { start: position - 1, end: offset },
        message: `Check ${rule.segment} at position ${position} in the normalised identifier. Expected ${rule.required}.` })
    } else if (rule.known && !rule.known.has(part)) {
      issues.push({ severity: "review", code: "unfamiliar-code", segment: rule.segment, range: { start: position - 1, end: offset },
        message: `Unfamiliar ${rule.segment} code ${part}. Check the registry record.` })
    } else if (rule.segment === "year" && options.expectedIncorporationYear !== undefined && part !== options.expectedIncorporationYear) {
      issues.push({ severity: "review", code: "year-conflict", segment: "year",
        message: `CIN year ${part} differs from supplied year ${options.expectedIncorporationYear}. Check the incorporation date.` })
    }
  }
  result.standardFormat = !issues.some(issue => issue.severity === "error")
  return result
}

export function validateFormat(input: InputLine, options: ValidationOptions = {}): FormatResult {
  return checkLine(normaliseLine(input.original, input.line), options)
}

export function validateLines(text: string, options: ValidationOptions = {}): FormatResult[] {
  const results: FormatResult[] = []
  for (const [index, original] of text.split(/\r\n|[\r\n\u2028\u2029]/u).entries()) {
    const row = normaliseLine(original, index + 1)
    if (row.normalised) results.push(checkLine(row, options))
  }
  return results
}

export type RegistryEvidence =
  | { outcome: "not-checked" }
  | { outcome: "lookup-failed"; checkedAt: string }
  | { outcome: "absent-in-extract"; queriedIdentifier: string; source: string; extractDate: string; checkedAt: string }
  | { outcome: "found"; identifier: string; legalName: string; checkedAt: string; source: string;
      identity: "unconfirmed" | "confirmed-match" | "confirmed-mismatch";
      status?: { value: string; asOf: string } }

export function assessIdentifier(submitted: FormatResult, evidence: RegistryEvidence = { outcome: "not-checked" }) {
  const current = validateFormat(submitted)
  const stale = current.normalised !== submitted.normalised
  // Preserve contextual diagnostics (such as a supplied year conflict) unless the row changed.
  const format = stale || (submitted.standardFormat && !current.standardFormat) ? current : submitted

  function reject(registryMatch: "invalid-input" | "different-identifier" | "incomplete-evidence", message: string) {
    return { format, evidence: null, registryMatch, entityStatus: null, registryIssue: { severity: "error" as const, message } }
  }
  if (evidence.outcome === "not-checked") {
    return { format, evidence, registryMatch: evidence.outcome, entityStatus: null, registryIssue: null }
  }
  if (stale || !current.standardFormat || !format.standardFormat) {
    return reject("invalid-input", "Recheck the original identifier before attaching a registry result.")
  }
  if (!evidence.checkedAt?.trim()) return reject("incomplete-evidence", "Supply the lookup date (checkedAt).")
  if (evidence.outcome === "lookup-failed") {
    return { format, evidence, registryMatch: evidence.outcome, entityStatus: null, registryIssue: null }
  }

  const identifier = evidence.outcome === "found" ? evidence.identifier : evidence.queriedIdentifier
  if (!identifier?.trim()) return reject("incomplete-evidence", "Supply the identifier used for the registry result.")
  if (identifier.includes("\t") || normaliseLine(identifier).normalised !== current.normalised) {
    return reject("different-identifier", "The registry result refers to a different identifier. Check the original row.")
  }
  if (!evidence.source?.trim()) return reject("incomplete-evidence", "Supply the registry source.")
  if (evidence.outcome === "absent-in-extract") {
    if (!evidence.extractDate?.trim()) return reject("incomplete-evidence", "Supply the extract date.")
    return { format, evidence, registryMatch: evidence.outcome, entityStatus: null, registryIssue: null }
  }

  if (!evidence.legalName?.trim()) return reject("incomplete-evidence", "Supply the registered legal name.")
  if (evidence.status !== undefined && (!evidence.status?.value?.trim() || !evidence.status?.asOf?.trim())) {
    return reject("incomplete-evidence", "Supply the registry status and its as-of date.")
  }
  return { format, evidence, registryMatch: evidence.identity, entityStatus: evidence.status ?? null,
    registryIssue: evidence.identity === "confirmed-mismatch"
      ? { severity: "error" as const, message: "The record belongs to a different entity. Check the intended name and identifier." } : null }
}
