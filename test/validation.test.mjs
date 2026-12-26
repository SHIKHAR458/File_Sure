import { test } from "vitest"
import assert from "node:assert/strict"
import { normaliseLine, validateFormat, validateLines, assessIdentifier } from "../src/validation.ts"

const check = (value, options) => validateFormat(normaliseLine(value), options)
const cin = "U62013MH2023PTC411571"
const llpin = "AAA-0001"

test("published FileSure CIN and adjacent MCA LLPINs match the standard format", () => {
  for (const [value, kind] of [[cin, "CIN"], [llpin, "LLPIN"], ["AAA-0002", "LLPIN"]]) {
    const result = check(value)
    assert.equal(result.kind, kind)
    assert.equal(result.standardFormat, true)
    assert.deepEqual(result.issues, [])
    assert.equal(assessIdentifier(result).registryMatch, "not-checked")
  }
})

test("normalisation is explicit, preserves source text and leaves internal characters alone", () => {
  const row = normaliseLine("  aaa-0001\t", 17)
  assert.deepEqual(row, { original: "  aaa-0001\t", normalised: llpin, line: 17 })
  assert.deepEqual(normaliseLine(row.normalised).normalised, row.normalised)
  for (const value of ["AA A-0001", "AAA–0001", "AAA-０００１", "AſA-0001", "AAA0001"]) {
    assert.equal(check(value).standardFormat, false, value)
  }
})

test("mixed line endings, empty rows, duplicates and leading zeros retain source alignment", () => {
  const rows = validateLines(" aaa-0001 \r\n\rAAA-0001\n")
  assert.deepEqual(rows.map(r => [r.line, r.original, r.standardFormat]), [
    [1, " aaa-0001 ", true], [3, llpin, true]
  ])
  assert.deepEqual(check("  ").issues, [])
})

test("historical field combinations remain acceptable (constructed fixtures)", () => {
  for (const jurisdiction of ["PN", "TZ", "OR", "UR", "DN", "JH"]) {
    for (const classification of ["GAT", "ULT", "FLC", "OPC"]) {
      assert.deepEqual(check(`U00000${jurisdiction}1883${classification}000001`).issues, [])
    }
  }
})

test("unknown codes and conflicting years request review without failing format", () => {
  const result = check("L00000ZZ1883ZZZ000001", { expectedIncorporationYear: "1884" })
  assert.equal(result.standardFormat, true)
  assert.deepEqual(result.issues.map(i => [i.code, i.severity]), [
    ["unfamiliar-code", "review"], ["year-conflict", "review"], ["unfamiliar-code", "review"]
  ])
})

test("all damaged CIN segments receive independent diagnostics", () => {
  const result = check("X1234AM220A3P1C00000X")
  assert.equal(result.standardFormat, false)
  assert.deepEqual(result.issues.map(i => i.segment), ["listing", "activity", "jurisdiction", "year", "classification", "registration"])
})

test("LLPIN type hint works even when all three fields are damaged", () => {
  assert.deepEqual(check("0AA/0A01", { expectedKind: "LLPIN" }).issues.map(i => i.segment), ["prefix", "separator", "suffix"])
})

test("short and long inputs fail length checks even with otherwise valid prefixes", () => {
  for (const value of [cin.slice(0, -1), cin + "0", "AAA-001", "AAA-00001"]) {
    const result = check(value)
    assert.equal(result.standardFormat, false)
    assert.ok(result.issues.some(i => i.code === "length"))
  }
})

test("zero suffixes and year boundaries get only structural checks", () => {
  for (const value of ["AAA-0000", "ZZZ-9999", "U00000MH0000PTC000000", "L99999MH9999PLC999999"]) {
    assert.equal(check(value).standardFormat, true)
  }
})

test("unrecognised identifiers request a type check", () => {
  for (const value of ["F12345", "123456", "?"]) {
    assert.equal(check(value).issues[0].code, "unknown-type")
  }
})

// Synthetic registry responses exercise evidence handling, not real names or statuses.
const record = { outcome: "found", identifier: llpin, identity: "unconfirmed", legalName: "Fixture LLP",
  source: "test extract", checkedAt: "2026-12-26", status: { value: "Inactive", asOf: "2020-01-01" } }

test("record found, intended entity confirmation and dated status are independent", () => {
  const format = check(llpin)
  for (const identity of ["unconfirmed", "confirmed-match", "confirmed-mismatch"]) {
    const result = assessIdentifier(format, { ...record, identity })
    assert.equal(result.registryMatch, identity)
    assert.deepEqual(result.entityStatus, record.status)
    assert.equal(result.format.standardFormat, true)
    assert.equal(result.registryIssue?.severity, identity === "confirmed-mismatch" ? "error" : undefined)
  }
})

test("a one-digit difference cannot attach a different record's status", () => {
  const result = assessIdentifier(check("AAA-0002"), record)
  assert.equal(result.registryMatch, "different-identifier")
  assert.equal(result.registryIssue.severity, "error")
  assert.equal(result.entityStatus, null)
})

test("a historical jurisdiction is never silently substituted", () => {
  const result = assessIdentifier(check("U00000AP2000PTC000123"), { ...record, identifier: "U00000TG2000PTC000123" })
  assert.equal(result.registryMatch, "different-identifier")
})

test("unavailable status, failed lookup and absence in an extract stay distinct", () => {
  const { status, ...undated } = record
  assert.equal(assessIdentifier(check(llpin), undated).entityStatus, null)
  for (const evidence of [{ outcome: "not-checked" }, { outcome: "lookup-failed", checkedAt: "2026-12-26" },
    { outcome: "absent-in-extract", queriedIdentifier: llpin, checkedAt: "2026-12-26", source: "test extract", extractDate: "2020-01-01" }]) {
    const result = assessIdentifier(check(llpin), evidence)
    assert.equal(result.registryMatch, evidence.outcome)
    assert.deepEqual(result.evidence, evidence)
    assert.equal(result.entityStatus, null)
  }
})

test.each([
  ["U62-13MH2023PTC411571", "CIN", "segment", "activity"],
  ["AAAZ0001", "LLPIN", "segment", "separator"],
  ["Quarterly client list", null, "unknown-type", "identifier"],
  ["U6201MH2023PTC411571", "CIN", "length", "identifier"],
  [cin + "0", "CIN", "length", "identifier"],
  ["AAA0001", "LLPIN", "missing-hyphen", "separator"]
])("targeted diagnostic for %s", (input, kind, code, segment) => {
  const result = check(input)
  assert.equal(result.kind, kind)
  assert.equal(result.standardFormat, false)
  assert.deepEqual(result.issues.map(i => [i.code, i.segment]), [[code, segment]])
})

test.each([
  ["  AAA-00\u200B1", 9, "200B"], ["\uFEFFAAA-0001", 1, "FEFF"],
  ["AAA-0001\uFEFF", 9, "FEFF"], ["\u{1F600}\u200B", 2, "200B"], ["\uFEFF", 1, "FEFF"]
])("invisible character in original row %j", (input, position, hex) => {
  const [row] = validateLines(input)
  assert.equal(row.original, input)
  assert.equal(row.standardFormat, false)
  assert.deepEqual(row.issues.map(i => [i.code, i.position]), [["invisible-character", position]])
  assert.ok(row.issues[0].message.includes("U+" + hex))
})

test("tabular headers, names and empty spreadsheet cells get column guidance", () => {
  const rows = validateLines("CIN\tExpected name\r\n" + cin + "\tFileSure India Private Limited\r\nAAA-0001\tFixture LLP\nAAA-0002\t")
  assert.equal(rows.length, 4)
  for (const row of rows) {
    assert.equal(row.kind, null)
    assert.deepEqual(row.issues.map(i => i.code), ["multiple-columns"])
    assert.match(row.issues[0].message, /paste only the identifier column/i)
  }
})

test("all five line boundaries retain original line numbers and skip blank rows", () => {
  const rows = validateLines(" \r\n" + cin + "\u2028AAA-0001\u2029\rAAA-0002\n \r\n")
  assert.deepEqual(rows.map(r => [r.original, r.line, r.standardFormat]),
    [[cin, 2, true], [llpin, 3, true], ["AAA-0002", 5, true]])
  assert.equal(validateLines("AAA-0001\r\nAAA-0002\r\n").length, 2)
  assert.deepEqual(validateLines(" \r\n\t\n"), [])
})

const confirmed = { ...record, identity: "confirmed-match" }
const absent = { outcome: "absent-in-extract", queriedIdentifier: llpin, checkedAt: record.checkedAt,
  source: record.source, extractDate: "2020-01-01" }

function assertRejected(result, reason) {
  assert.equal(result.registryMatch, reason)
  assert.equal(result.registryIssue.severity, "error")
  assert.equal(result.entityStatus, null)
  assert.equal(result.evidence, null)
}

test.each([" ", "AAA-0X01", "AAA-0001\t", "\uFEFFAAA-0001"])("invalid row %j cannot receive evidence", original => {
  const format = check(original)
  for (const evidence of [
    { ...confirmed, identifier: format.normalised },
    { ...absent, queriedIdentifier: format.normalised },
    { outcome: "lookup-failed", checkedAt: record.checkedAt }
  ]) assertRejected(assessIdentifier(format, evidence), "invalid-input")
})

test("editing the original before or after validation cannot reuse the old match", () => {
  const input = normaliseLine(llpin, 5)
  const old = validateFormat(input)
  input.original = "AAA-0002"
  const edited = validateFormat(input)
  assert.equal(edited.normalised, "AAA-0002")
  assertRejected(assessIdentifier(edited, confirmed), "different-identifier")
  old.original = "AAA-0002"
  assertRejected(assessIdentifier(old, confirmed), "invalid-input")
})

test("absence evidence is bound to the queried identifier", () => {
  assert.equal(assessIdentifier(check(llpin), absent).registryMatch, "absent-in-extract")
  assertRejected(assessIdentifier(check("AAA-0002"), absent), "different-identifier")
  const { queriedIdentifier, ...missingQuery } = absent
  assertRejected(assessIdentifier(check(llpin), missingQuery), "incomplete-evidence")
})

test.each([
  { legalName: " " }, { source: "" }, { checkedAt: "" },
  { status: { value: "Active", asOf: " " } }, { status: { value: "", asOf: record.checkedAt } },
  { legalName: "", source: "", checkedAt: "", status: { value: "Active", asOf: "" } }
])("incomplete confirmed record is rejected (%j)", override => {
  assertRejected(assessIdentifier(check(llpin), { ...confirmed, ...override }), "incomplete-evidence")
})

test("an empty extract date cannot establish dated absence", () => {
  assertRejected(assessIdentifier(check(llpin), { ...absent, extractDate: " " }), "incomplete-evidence")
})
