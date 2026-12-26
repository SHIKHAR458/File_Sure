import { validateLines, type FormatResult } from "./validation.ts"
import Papa from "papaparse"

let rows: FormatResult[] = []
let visible: FormatResult[] = []
let names: string[] = []
const size = 25
const categories = ["All", "Needs attention", "Errors", "Review", "Passed"]
const matches = [
  () => true,
  (row: FormatResult) => row.issues.length > 0,
  (row: FormatResult) => !row.standardFormat,
  (row: FormatResult) => row.standardFormat && row.issues.length > 0,
  (row: FormatResult) => !row.issues.length
]

self.onmessage = ({data}) => {
  if (data.action === "check") {
    rows = validateLines(data.text)
    names = data.names
    self.postMessage({action:"summary", categories, counts: matches.map(match => rows.filter(match).length)})
  }
  if (data.action === "export") {
    const csv = Papa.unparse([
      ["Line","Original","Normalised","Expected name","Type","Format","Diagnostics","Registry match","Entity status"],
      ...rows.map(row => [row.line, row.original, row.normalised, names[row.line-1] ?? "", row.kind ?? "",
        row.standardFormat ? "Pass" : "Error", row.issues.map(issue => issue.message).join(" | "), "Unchecked", "Unchecked"])
    ], {escapeFormulae:true})
    self.postMessage({action:"download", file:new Blob(["\ufeff",csv], {type:"text/csv;charset=utf-8"})})
    return
  }
  if (data.filter !== undefined) visible = rows.filter(matches[data.filter]!)
  const start = data.page * size
  self.postMessage({action:"page", rows:visible.slice(start,start + size), pages:Math.ceil(visible.length / size)})
}
