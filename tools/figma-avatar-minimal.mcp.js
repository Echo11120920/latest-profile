const createdNodeIds = []
await figma.loadFontAsync({ family: 'Inter', style: 'Regular' })
await figma.loadFontAsync({ family: 'Inter', style: 'Semi Bold' })
await figma.loadFontAsync({ family: 'Inter', style: 'Bold' })
const bg = { r: 0.949, g: 0.957, b: 0.945 }
const td = { r: 0.161, g: 0.161, b: 0.161 }
const tm = { r: 0.42, g: 0.42, b: 0.42 }
const g = { r: 0.694, g: 1, b: 0.325 }
function T(s, n, st, c, w) {
  const t = figma.createText()
  t.fontName = { family: 'Inter', style: st === 'b' ? 'Bold' : st === 's' ? 'Semi Bold' : 'Regular' }
  t.fontSize = n
  t.fills = [{ type: 'SOLID', color: c }]
  t.textAutoResize = 'HEIGHT'
  t.resize(w, 400)
  t.characters = s
  t.textAlignHorizontal = 'CENTER'
  return t
}
function PB(l) {
  const b = figma.createFrame()
  b.layoutMode = 'HORIZONTAL'
  b.primaryAxisAlignItems = 'CENTER'
  b.counterAxisAlignItems = 'CENTER'
  b.fills = [{ type: 'SOLID', color: g }]
  b.cornerRadius = 32
  b.resize(300, 50)
  b.appendChild(T(l, 16, 'b', td, 260))
  return b
}
function GB() {
  const b = figma.createFrame()
  b.layoutMode = 'HORIZONTAL'
  b.primaryAxisAlignItems = 'CENTER'
  b.counterAxisAlignItems = 'CENTER'
  b.resize(300, 40)
  b.appendChild(T('Cancel', 15, 's', { r: 0.45, g: 0.45, b: 0.45 }, 260))
  return b
}
function SB(n) {
  const f = figma.createFrame()
  f.name = n
  f.layoutMode = 'VERTICAL'
  f.primaryAxisAlignItems = 'CENTER'
  f.counterAxisAlignItems = 'CENTER'
  f.paddingLeft = f.paddingRight = 20
  f.paddingTop = 36
  f.paddingBottom = 28
  f.itemSpacing = 12
  f.resize(340, 680)
  f.fills = [{ type: 'SOLID', color: bg }]
  f.cornerRadius = 20
  return f
}
const sub = 'Your new photo will guide how Alex appears in future images.'
let page = figma.currentPage
const loc = figma.getNodeById('24:106')
let sx = 200,
  sy = 80
if (loc) {
  let p = loc
  while (p && p.type !== 'PAGE') p = p.parent
  if (p && p.type === 'PAGE') {
    await figma.setCurrentPageAsync(p)
    page = p
  }
  const box =
    'absoluteBoundingBox' in loc && loc.absoluteBoundingBox
      ? loc.absoluteBoundingBox
      : { x: 0, y: 0, width: 0, height: 0 }
  sx = box.x + box.width + 48
  sy = box.y
} else {
  let mx = 0
  for (const c of page.children) mx = Math.max(mx, c.x + c.width)
  sx = mx + 80
}
const s1 = SB('01 Choose photo')
s1.appendChild(T('Update Photo', 20, 'b', td, 280))
s1.appendChild(T(sub, 14, 'r', tm, 280))
const q = figma.createFrame()
q.resize(260, 260)
q.cornerRadius = 18
q.fills = [{ type: 'SOLID', color: { r: 0.92, g: 0.93, b: 0.91 } }]
s1.appendChild(q)
s1.appendChild(PB('Choose photo'))
s1.appendChild(GB())
const s2 = SB('02 Preview')
s2.appendChild(T('Update Photo', 20, 'b', td, 280))
s2.appendChild(T(sub, 14, 'r', tm, 280))
const w = figma.createFrame()
w.layoutMode = 'NONE'
w.resize(260, 260)
w.cornerRadius = 18
w.clipsContent = true
const im = figma.createRectangle()
im.resize(260, 260)
im.cornerRadius = 18
im.fills = [{ type: 'SOLID', color: { r: 0.88, g: 0.9, b: 0.84 } }]
const bd = figma.createFrame()
bd.resize(36, 36)
bd.cornerRadius = 18
bd.fills = [{ type: 'SOLID', color: { r: 0.2, g: 0.2, b: 0.2 }, opacity: 0.55 }]
bd.layoutPositioning = 'ABSOLUTE'
bd.x = 214
bd.y = 8
bd.layoutMode = 'HORIZONTAL'
bd.primaryAxisAlignItems = 'CENTER'
bd.counterAxisAlignItems = 'CENTER'
bd.appendChild(T('↻', 16, 'b', { r: 1, g: 1, b: 1 }, 28))
w.appendChild(im)
w.appendChild(bd)
s2.appendChild(w)
s2.appendChild(T('Tap photo to change', 11, 'r', { r: 0.45, g: 0.45, b: 0.45 }, 280))
s2.appendChild(PB('Confirm'))
s2.appendChild(GB())
const s3 = SB('03 Identifying')
s3.appendChild(T('Update Photo', 20, 'b', td, 280))
const w3 = figma.createFrame()
w3.layoutMode = 'NONE'
w3.resize(260, 260)
w3.cornerRadius = 18
w3.clipsContent = true
const im3 = figma.createRectangle()
im3.resize(260, 260)
im3.cornerRadius = 18
im3.fills = [{ type: 'SOLID', color: { r: 0.75, g: 0.8, b: 0.72 } }]
const ov = figma.createRectangle()
ov.resize(260, 260)
ov.fills = [{ type: 'SOLID', color: { r: 0, g: 0, b: 0 }, opacity: 0.45 }]
const lb = T('Identifying...', 15, 's', { r: 1, g: 1, b: 1 }, 260)
lb.layoutPositioning = 'ABSOLUTE'
lb.x = 0
lb.y = 118
w3.appendChild(im3)
w3.appendChild(ov)
w3.appendChild(lb)
s3.appendChild(w3)
s3.appendChild(T('Please wait…', 12, 'r', tm, 260))
const row = figma.createFrame()
row.name = 'Avatar upload · key screens'
row.layoutMode = 'HORIZONTAL'
row.primaryAxisAlignItems = 'CENTER'
row.counterAxisAlignItems = 'CENTER'
row.itemSpacing = 20
row.fills = []
row.appendChild(s1)
row.appendChild(T('→', 24, 'r', tm, 32))
row.appendChild(s2)
row.appendChild(T('→', 24, 'r', tm, 32))
row.appendChild(s3)
page.appendChild(row)
row.x = sx
row.y = sy
createdNodeIds.push(row.id, s1.id, s2.id, s3.id)
return { ok: true, createdNodeIds, rowId: row.id, x: row.x, y: row.y, usedLocator: !!loc }
