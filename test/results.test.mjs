import { test, expect } from "vitest"
import Papa from "papaparse"
import { validateLines } from "../src/validation.ts"
import { decode, duplicateLines, exportCsv } from "../src/results.ts"

test("CSV keeps original input, line, zeroes and only encoded LLPIN fields", () => {
  const csv = exportCsv(validateLines("\n u00123pn2023ptc000001 \nAAA-0001"))
  expect(csv.split("\r\n")).toHaveLength(3)
  expect(Papa.parse(csv).data).toEqual([
    ["Line","Identifier","Status","Entity","Listing Status","State","Incorporation Year","Company Type","NIC Code","Registration Number","Diagnostics"],
    ["2"," u00123pn2023ptc000001 ","Valid","Company","Unlisted","Maharashtra — Pune (PN)","2023","Private Limited (PTC)","00123","000001",""],
    ["3","AAA-0001","Valid","LLP","","","","Limited Liability Partnership","","0001",""]
  ])
})

test("CSV escapes quotes and neutralizes spreadsheet formula prefixes", () => {
  const inputs = ['=SUM("1",2)'," +1","-2","@test","\tname","\u200b=1"]
  const rows = validateLines(inputs.join("\n"))
  const data = Papa.parse(exportCsv(rows)).data.slice(1)
  expect(data.map(r => r[1])).toEqual(inputs.map(value => "'" + value))
  expect(data.map(r => r[10])).toEqual(rows.map(r => r.issues.map(i => i.message).join(" | ")))
})

test("mixed severity is preserved per segment and invalid NIC is withheld", () => {
  const d = decode(validateLines("L12-45ZZ2023PLC000001")[0])
  expect(d).toMatchObject({status:"Invalid",listing:"Listed",nic:"",state:"Unrecognised (ZZ)"})
  expect(d.parts.map(p => p.issue?.severity)).toEqual([undefined,"error","review",undefined,undefined,undefined])
})

test("missing separator leaves the four suffix digits intact", () => {
  const d = decode(validateLines("AAA0001")[0])
  expect(d.parts.map(p => p.value)).toEqual(["AAA","","0001"])
  expect(d.parts[1].issue.severity).toBe("error")
})

test("later normalized duplicates retain original line numbers", () => {
  expect([...duplicateLines(validateLines("AAA-0001\n\n aaa-0001 \nAAA-0001"))]).toEqual([3,4])
})

test("review rows show unfamiliar codes without guessing a classification", () => {
  expect(decode(validateLines("U00000OD2023XYZ000001")[0])).toMatchObject({
    status:"Review",state:"Odisha (OD)",type:"Unrecognised (XYZ)"
  })
})
