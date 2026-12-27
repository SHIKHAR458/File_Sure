import Papa from "papaparse"
import { rules, type FormatResult, type Issue } from "./validation.ts"

const states = new Map(Object.entries({
  AN:"Andaman and Nicobar Islands", AP:"Andhra Pradesh", AR:"Arunachal Pradesh",
  AS:"Assam", BR:"Bihar", CH:"Chandigarh", CT:"Chhattisgarh", DD:"Daman and Diu",
  DL:"Delhi", DN:"Dadra and Nagar Haveli", GA:"Goa", GJ:"Gujarat", HP:"Himachal Pradesh",
  HR:"Haryana", JH:"Jharkhand", JK:"Jammu and Kashmir", KA:"Karnataka", KL:"Kerala",
  LD:"Lakshadweep", MH:"Maharashtra", ML:"Meghalaya", MN:"Manipur", MP:"Madhya Pradesh",
  MZ:"Mizoram", NL:"Nagaland", OD:"Odisha", OR:"Odisha", PB:"Punjab",
  PN:"Maharashtra — Pune", PY:"Puducherry", RJ:"Rajasthan", SK:"Sikkim",
  TG:"Telangana", TN:"Tamil Nadu", TR:"Tripura", TS:"Telangana",
  TZ:"Tamil Nadu — Coimbatore", UP:"Uttar Pradesh", UR:"Uttarakhand",
  UT:"Uttarakhand", WB:"West Bengal"
}))

const types = new Map(Object.entries({
  FLC:"Foreign Public Limited", FTC:"Foreign Company Subsidiary",
  GAP:"Guarantee & Association Public", GAT:"Guarantee & Association Private",
  GOI:"Government of India", NPL:"Not-for-Profit", OPC:"One Person Company",
  PLC:"Public Limited", PTC:"Private Limited", SGC:"State Government Company",
  ULL:"Public Unlimited Liability", ULT:"Private Unlimited Liability"
}))

function describe(names: Map<string,string>, code: string) {
  return code ? `${names.get(code) ?? "Unrecognised"} (${code})` : ""
}

export function duplicateLines(rows: FormatResult[]) {
  const seen = new Set<string>()
  const duplicates = new Set<number>()
  for (const row of rows) {
    if (seen.has(row.normalised)) duplicates.add(row.line)
    seen.add(row.normalised)
  }
  return duplicates
}

type Segment = Issue["segment"]
interface Part {
  segment: Segment
  value: string
  issue: Issue | undefined
}

export function decode(row: FormatResult) {
  const parts: Part[] = []
  const fields: Partial<Record<Segment,string>> = {}
  const globalIssue = row.issues.find(issue => issue.segment === "identifier")
  if (!row.kind || globalIssue) {
    // An unknown layout or shifted offsets cannot be decoded reliably.
    parts.push({segment:"identifier", value:row.normalised, issue:globalIssue})
  } else {
    let start = 0
    for (const {segment,width} of rules[row.kind]) {
      const issue = row.issues.find(item => item.segment === segment)
      const end = start + (issue?.code === "missing-hyphen" ? 0 : width)
      const value = row.normalised.slice(start,end)
      parts.push({segment,value,issue})
      if (issue?.severity !== "error") fields[segment] = value
      start = end
    }
  }
  const llp = row.kind === "LLPIN"
  return {
    parts,
    status: !row.standardFormat ? "Invalid" : row.issues.length ? "Review" : "Valid",
    entity: llp ? "LLP" : row.kind === "CIN" ? "Company" : "",
    listing: fields.listing === "L" ? "Listed" : fields.listing === "U" ? "Unlisted" : "",
    state: describe(states,fields.jurisdiction ?? ""),
    year: fields.year ?? "",
    type: llp ? "Limited Liability Partnership" : describe(types,fields.classification ?? ""),
    nic: fields.activity ?? "",
    registration: fields.registration ?? fields.suffix ?? ""
  }
}

export function exportCsv(rows: FormatResult[]) {
  return Papa.unparse([
    ["Line","Identifier","Status","Entity","Listing Status","State","Incorporation Year",
      "Company Type","NIC Code","Registration Number","Diagnostics"],
    ...rows.map(row => {
      const d = decode(row)
      return [row.line,row.original,d.status,d.entity,d.listing,d.state,d.year,d.type,d.nic,
        d.registration,row.issues.map(issue => issue.message).join(" | ")]
    })
  ], {
    quotes:true, newline:"\r\n",
    escapeFormulae:/^(?:[\t\r\n]|[\s\p{Cc}\p{Default_Ignorable_Code_Point}]*[=+@\-＝＋＠－])/u
  })
}
