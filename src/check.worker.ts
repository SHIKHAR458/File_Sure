import { validateLines, type FormatResult } from "./validation.ts"
import { duplicateLines, exportCsv } from "./results.ts"

let rows: FormatResult[] = []
let visible: FormatResult[] = []
let duplicates = new Set<number>()
const size = 25
const categories = ["All", "Needs attention", "Invalid", "Review", "Valid"]
const invalid = (row: FormatResult) => !row.standardFormat
const matches = [
  () => true,
  (row: FormatResult) => row.issues.length > 0,
  invalid,
  (row: FormatResult) => row.standardFormat && row.issues.length > 0,
  (row: FormatResult) => !row.issues.length
]

self.onmessage = ({data}) => {
  if (data.action === "check") {
    rows = validateLines(data.text)
    duplicates = duplicateLines(rows)
    const invalidText = rows.filter(invalid).map(row => row.original).join("\n")
    self.postMessage({action:"summary", categories, invalidText, counts: matches.map(match => rows.filter(match).length)})
  }
  if (data.action === "export") {
    const csv = exportCsv(rows)
    self.postMessage({action:"download", file:new Blob(["\ufeff",csv], {type:"text/csv;charset=utf-8"})})
    return
  }
  if (data.filter !== undefined) visible = rows.filter(matches[data.filter]!)
  const start = data.page * size
  self.postMessage({action:"page", rows:visible.slice(start,start + size).map(row => ({...row, duplicate:duplicates.has(row.line)})), pages:Math.ceil(visible.length / size)})
}
