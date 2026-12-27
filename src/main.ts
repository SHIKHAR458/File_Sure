import { decode } from "./results.ts"
import "@fontsource-variable/geist/index.css"
import "@fontsource-variable/geist-mono/index.css"
import Papa from "papaparse"
import { createIcons, CircleHelp, ArrowUpRight, Check, ClipboardList, Upload, FlaskConical, FileUp, LockKeyhole, ArrowRight, Copy, Download, X } from "lucide"
import type { FormatResult } from "./validation.ts"

createIcons({icons:{CircleHelp, ArrowUpRight, Check, ClipboardList, Upload, FlaskConical, FileUp, LockKeyhole, ArrowRight, Copy, Download, X},attrs:{"aria-hidden":"true"}})
const el = (id:string) => document.getElementById(id)!
const button = (id:string) => el(id) as HTMLButtonElement
const ids = el("ids") as HTMLTextAreaElement
const file = el("file") as HTMLInputElement
const column = el("column") as HTMLSelectElement
const names = el("names") as HTMLSelectElement
const heading = el("heading") as HTMLInputElement
let expected:string[] = []
let imported:string[][] = []
let worker:Worker | undefined
let revision = 0
let offsets = [0]
let page = 0
let focusResults = false
let pendingCount = 0
let invalidText = ""
let copyTimer = 0
const copyInvalid = button("copyInvalid")
const copyLabel = el("copyLabel")

copyInvalid.onclick = async () => {
  const token = revision
  copyInvalid.disabled = true
  el("notice").textContent = ""
  try {
    await navigator.clipboard.writeText(invalidText)
    if (token !== revision) return
    copyLabel.textContent = "Copied"
    copyTimer = window.setTimeout(() => {
      copyLabel.textContent = "Copy invalid"
      copyInvalid.disabled = false
    },1600)
  } catch {
    if (token !== revision) return
    copyInvalid.disabled = false
    el("notice").textContent = "Could not copy. Check browser clipboard permissions and try again."
  }
}

button("help").onclick = () => document.querySelector("dialog")!.showModal()

function invalidate() {
  revision++
  clearTimeout(copyTimer)
  invalidText = ""
  copyInvalid.disabled = true
  copyLabel.textContent = "Copy invalid"
  worker?.terminate()
  worker = undefined
  el("results").hidden = true
  document.querySelector("tbody")!.replaceChildren()
  el("error").textContent = ""
  el("notice").textContent = ""
  button("run").disabled = false
  button("export").disabled = false
}

function gutter() {
  const first = Math.floor(ids.scrollTop / 28)
  const length = Math.ceil(ids.clientHeight / 28) + 1
  el("numbers").textContent = Array.from({length}, (_,i) => first + i + 1).join("\n")
  el("numbers").style.transform = "translateY(-" + ids.scrollTop % 28 + "px)"
}
ids.onscroll = gutter
new ResizeObserver(gutter).observe(ids)
gutter()

function refresh() {
  invalidate()
  el("clear").hidden = !ids.value
  el("sample").hidden = !!ids.value.trim() || !el("filePane").hidden
  clearTimeout(pendingCount)
  el("count").textContent = ""
  pendingCount = window.setTimeout(() => {
    const count = ids.value.split(/[\n\u2028\u2029]/).filter(line => /[^\p{White_Space}]/u.test(line)).length
    el("count").textContent = count.toLocaleString() + (count === 1 ? " identifier" : " identifiers")
  }, 120)
}
ids.oninput = () => {
  const hadNames = expected.length > 0
  expected = []
  refresh()
  if (hadNames) el("notice").textContent = "List edited. Import the CSV again to restore expected names."
}
// Avoid Chrome's per-line editing overhead for large clipboard inserts.
ids.onpaste = event => {
  const text = event.clipboardData?.getData("text/plain")
  if (!text || text.length < 4096) return
  event.preventDefault()
  const start = ids.selectionStart
  const pasted = text.replace(/\r\n?/g,"\n")
  ids.value = ids.value.slice(0,start) + pasted + ids.value.slice(ids.selectionEnd)
  ids.setSelectionRange(start,start)
  ids.dispatchEvent(new Event("input",{bubbles:true}))
}
function mode(upload:boolean) {
  el("filePane").hidden = !upload
  el("pastePane").hidden = upload
  el("run").hidden = upload
  button("paste").setAttribute("aria-pressed",String(!upload))
  button("upload").setAttribute("aria-pressed",String(upload))
  refresh()
}
function load(value:string, references:string[] = []) {
  expected = references
  ids.value = value
  ids.scrollTop = 0
  mode(false)
  ids.focus()
}
button("paste").onclick = () => mode(false)
button("upload").onclick = () => mode(true)
button("clear").onclick = () => load("")
button("sample").onclick = () => load("U62013MH2023PTC411571\nAAA-0001\nU62-13MH2023PTC411571\nAAA0001\nL17110MH1973PLC019786\nU00000ZZ1883GAT000001")

function preview() {
  const sample = imported[heading.checked ? 1 : 0]
  el("preview").textContent = "First identifier · " + (sample?.[Number(column.value)] || "Empty")
}
column.onchange = heading.onchange = preview
async function read(selected:File) {
  invalidate()
  const token = revision
  el("mapping").hidden = true
  el("notice").textContent = "Reading file…"
  try {
    const text = await selected.text()
    if (revision !== token) return
    el("notice").textContent = ""
    if (!text.trim()) throw Error("This file is empty.")
    if (/\.txt$/i.test(selected.name)) return load(text)
    if (!/\.csv$/i.test(selected.name)) throw Error("Choose a CSV or TXT file.")
    const parsed = Papa.parse<string[]>(text,{delimiter:","})
    if (parsed.errors.length) throw Error("Check the quotation marks in the CSV.")
    imported = parsed.data
    column.replaceChildren()
    names.replaceChildren(new Option("None","-1"))
    const width = imported.reduce((max,row) => Math.max(max,row.length),0)
    if (width > 500) throw Error("Choose a smaller CSV with just the relevant columns.")
    for (let i=0;i<width;i++) {
      const label = (i+1) + " · " + (imported[0]?.[i] || "Column").slice(0,60)
      column.add(new Option(label,String(i)))
      names.add(new Option(label,String(i)))
    }
    heading.checked = /^(cin|llpin|identifier)$/i.test(imported[0]?.[0]?.trim() ?? "")
    el("mapping").hidden = false
    preview()
    column.focus()
  } catch (error) {
    if (revision !== token) return
    el("notice").textContent = ""
    el("error").textContent = error instanceof Error ? error.message : "Unable to read file."
  }
}
button("importRows").onclick = () => {
  const values = imported.map((row,index) => heading.checked && !index ? "" : row[Number(column.value)] ?? "")
  if (values.some(value => /[\r\n\u2028\u2029]/.test(value))) {
    el("error").textContent = "Choose a column with one identifier per cell."
    return
  }
  load(values.join("\n"), names.value === "-1" ? [] : imported.map(row => row[Number(names.value)] ?? ""))
  imported = []
  el("mapping").hidden = true
}
button("browse").onclick = () => file.click()
file.onchange = () => {
  if (file.files?.[0]) read(file.files[0])
  file.value = ""
}
el("browse").ondragover = event => event.preventDefault()
el("browse").ondrop = event => {
  event.preventDefault()
  if (event.dataTransfer?.files[0]) read(event.dataTransfer.files[0])
}

function edit(row:FormatResult) {
  const start = offsets[row.line-1]!
  ids.focus()
  ids.setSelectionRange(start,start + row.original.length)
  ids.scrollTop = Math.max(0,(row.line-3)*28)
  ids.scrollIntoView({block:"center"})
}
function label(parent: HTMLElement, text: string, className = "") {
  const line = document.createElement("div")
  line.className = className
  line.textContent = text
  parent.append(line)
}

function identifier(row: FormatResult) {
  const code = document.createElement("code")
  const margin = row.original.match(/^\p{White_Space}*/u)![0].length
  let cursor = 0
  for (const {range,severity} of row.issues) {
    if (!range) continue
    const mark = document.createElement("mark")
    mark.className = severity
    mark.textContent = row.original.slice(margin + range.start,margin + range.end)
    code.append(row.original.slice(cursor,margin + range.start),mark)
    cursor = margin + range.end
  }
  code.append(row.original.slice(cursor))
  return code
}

function display(rows:(FormatResult & {duplicate:boolean})[], pages:number) {
  const body = document.querySelector("tbody")!
  body.replaceChildren()
  for (const row of rows) {
    const d = decode(row)
    const tr = body.insertRow()
    tr.className = "result " + d.status
    tr.insertCell().textContent = String(row.line)
    const identity = tr.insertCell()
    const toggle = document.createElement("button")
    toggle.className = "toggle"
    toggle.setAttribute("aria-label","Format breakdown for line " + row.line)
    toggle.append(identifier(row))
    identity.append(toggle)
    if (row.duplicate) label(identity,"Duplicate","duplicate")
    const reference = expected[row.line-1]
    if (reference) label(identity,"Expected · " + reference,"secondary")
    const badge = document.createElement("strong")
    badge.textContent = d.status
    tr.insertCell().append(badge)

    const entity = tr.insertCell()
    label(entity,[d.entity,d.listing].filter(Boolean).join(" · ") || "—","primaryText")
    if (d.type) label(entity,d.type,"secondary")
    const state = tr.insertCell()
    if (row.kind === "LLPIN") label(state,"Not encoded in LLPIN","secondary")
    else {
      label(state,d.state || "—")
      if (d.year) label(state,"Inc. " + d.year,"secondary")
    }
    const actions = document.createElement("div")
    actions.className = "rowActions"
    tr.insertCell().append(actions)
    const details = document.createElement("div")
    for (const issue of row.issues) label(details,issue.message)
    if (!row.issues.length && d.nic) label(details,"NIC " + d.nic,"secondary")
    const change = document.createElement("button")
    change.textContent = "Edit"
    change.setAttribute("aria-label","Edit line " + row.line)
    change.onclick = event => {
      event.stopPropagation()
      edit(row)
    }
    actions.append(details,change)

    const extra = body.insertRow()
    extra.className = "breakdown"
    extra.id = "parts-" + row.line
    extra.hidden = true
    const cell = extra.insertCell()
    cell.colSpan = 6
    const pills = document.createElement("code")
    const key = document.createElement("div")
    key.className = "key"
    for (const {segment,value,issue} of d.parts) {
      const pill = document.createElement("b")
      pill.textContent = value.replace(/\p{Default_Ignorable_Code_Point}/gu,"⟦hidden⟧") || "Missing -"
      const legend = document.createElement("span")
      legend.textContent = segment[0]!.toUpperCase() + segment.slice(1)
      if (issue) {
        pill.className = legend.className = issue.severity
        pill.title = issue.message
      }
      pills.append(pill)
      key.append(legend)
    }
    cell.append(pills,key)
    toggle.setAttribute("aria-controls",extra.id)
    toggle.setAttribute("aria-expanded","false")
    tr.onclick = () => {
      extra.hidden = !extra.hidden
      toggle.setAttribute("aria-expanded",String(!extra.hidden))
      tr.classList.toggle("expanded",!extra.hidden)
    }
  }
  el("none").hidden = !!rows.length
  el("pager").hidden = pages <= 1
  el("page").textContent = "Page " + (page+1) + " of " + pages
  button("prev").disabled = !page
  button("next").disabled = page+1 >= pages
  el("notice").textContent = ""
  if (focusResults) {
    el("summary").focus({preventScroll:true})
    el("results").scrollIntoView({block:"start"})
    focusResults = false
  }
}
function paginate(delta:number) {
  page += delta
  focusResults = true
  button("prev").disabled = button("next").disabled = true
  worker?.postMessage({page})
}
button("prev").onclick = () => paginate(-1)
button("next").onclick = () => paginate(1)
button("export").onclick = () => {
  button("export").disabled = true
  worker?.postMessage({action:"export"})
}
function filters(categories:string[], counts:number[]) {
  el("filters").replaceChildren()
  categories.forEach((label,index) => {
    const control = document.createElement("button")
    const metric = document.createElement("span")
    metric.className = "metric"
    metric.textContent = counts[index]!.toLocaleString()
    control.append(label, metric)
    control.setAttribute("aria-pressed",String(!index))
    control.onclick = () => {
      for (const sibling of el("filters").children) sibling.setAttribute("aria-pressed",String(sibling === control))
      page = 0
      worker?.postMessage({page,filter:index})
    }
    el("filters").append(control)
  })
}
function check() {
  invalidate()
  const text = ids.value
  if (!/[^\p{White_Space}]/u.test(text)) {
    el("error").textContent = "Enter at least one CIN or LLPIN, or try the sample."
    ids.focus()
    return
  }
  offsets = [0]
  for (const match of text.matchAll(/[\n\u2028\u2029]/g)) offsets.push(match.index + 1)
  page = 0
  focusResults = true
  el("notice").textContent = "Checking identifiers…"
  button("run").disabled = true
  const task = new Worker(new URL("./check.worker.ts",import.meta.url),{type:"module"})
  worker = task
  task.onerror = () => {
    if (task !== worker) return
    invalidate()
    el("error").textContent = "Check interrupted. Try again with a smaller batch."
  }
  task.onmessage = ({data}) => {
    if (task !== worker) return
    if (data.action === "summary") {
      button("run").disabled = false
      el("results").hidden = false
      const total = document.createElement("span")
      total.className = "metric"
      total.textContent = data.counts[0].toLocaleString()
      el("summary").replaceChildren("Results · ", total, " checked")
      invalidText = data.invalidText
      copyInvalid.disabled = !invalidText
      filters(data.categories,data.counts)
    } else if (data.action === "download") {
      const link = document.createElement("a")
      link.href = URL.createObjectURL(data.file)
      link.download = "filesure-results.csv"
      link.click()
      setTimeout(() => URL.revokeObjectURL(link.href),30000)
      button("export").disabled = false
    } else display(data.rows,data.pages)
  }
  task.postMessage({action:"check",text,page,filter:0})
}
button("run").onclick = check
ids.onkeydown = event => {
  if ((event.ctrlKey || event.metaKey) && event.key === "Enter") {
    event.preventDefault()
    check()
  }
}
