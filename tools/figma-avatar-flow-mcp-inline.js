const createdNodeIds = []
await figma.loadFontAsync({ family: 'Inter', style: 'Regular' })
await figma.loadFontAsync({ family: 'Inter', style: 'Semi Bold' })
await figma.loadFontAsync({ family: 'Inter', style: 'Bold' })
const bg = { r: 0.949, g: 0.957, b: 0.945 }
const textDark = { r: 0.161, g: 0.161, b: 0.161 }
const textMuted = { r: 0.42, g: 0.42, b: 0.42 }
const green = { r: 0.694, g: 1, b: 0.325 }
const red = { r: 0.9, g: 0.2, b: 0.2 }
function txt(content, size, style, color, w) {
  const t = figma.createText()
  t.fontName = {
    family: 'Inter',
    style: style === 'bold' ? 'Bold' : style === 'semibold' ? 'Semi Bold' : 'Regular',
  }
  t.fontSize = size
  t.fills = [{ type: 'SOLID', color }]
  t.textAutoResize = 'HEIGHT'
  t.resize(w, 600)
  t.characters = content
  t.textAlignHorizontal = 'CENTER'
  return t
}
function primaryBtn(label) {
  const btn = figma.createFrame()
  btn.layoutMode = 'HORIZONTAL'
  btn.primaryAxisAlignItems = 'CENTER'
  btn.counterAxisAlignItems = 'CENTER'
  btn.fills = [{ type: 'SOLID', color: green }]
  btn.cornerRadius = 32
  btn.resize(310, 52)
  btn.appendChild(txt(label, 17, 'bold', textDark, 280))
  return btn
}
function ghostBtn(label, muted) {
  const btn = figma.createFrame()
  btn.layoutMode = 'HORIZONTAL'
  btn.primaryAxisAlignItems = 'CENTER'
  btn.counterAxisAlignItems = 'CENTER'
  btn.fills = []
  btn.resize(310, 44)
  const c = muted ? { r: 0.45, g: 0.45, b: 0.45 } : textDark
  btn.appendChild(txt(label, 16, 'semibold', c, 280))
  return btn
}
function screenBase(name) {
  const f = figma.createFrame()
  f.name = name
  f.layoutMode = 'VERTICAL'
  f.primaryAxisAlignItems = 'CENTER'
  f.counterAxisAlignItems = 'CENTER'
  f.paddingLeft = 24
  f.paddingRight = 24
  f.paddingTop = 40
  f.paddingBottom = 32
  f.itemSpacing = 14
  f.resize(360, 720)
  f.fills = [{ type: 'SOLID', color: bg }]
  f.strokes = [{ type: 'SOLID', color: { r: 0, g: 0, b: 0 }, opacity: 0.06 }]
  f.strokeWeight = 1
  f.cornerRadius = 24
  return f
}
function arrow() {
  const t = txt('→', 28, 'regular', textMuted, 40)
  return t
}
const sub =
  'Your new photo will guide how Alex appears in future images.'
let page = figma.currentPage
const loc = figma.getNodeById('24:106')
let startX = 200
let startY = 100
if (loc) {
  const pg = loc.parent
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
  startX = box.x + box.width + 64
  startY = box.y
} else {
  let maxX = 0
  for (const c of page.children) {
    maxX = Math.max(maxX, c.x + c.width)
  }
  startX = maxX + 100
  startY = 100
}
const s1 = screenBase('01 · Choose photo')
s1.appendChild(txt('Update Photo', 22, 'bold', textDark, 300))
s1.appendChild(txt(sub, 15, 'regular', textMuted, 300))
const sq1 = figma.createFrame()
sq1.resize(280, 280)
sq1.cornerRadius = 20
sq1.fills = [{ type: 'SOLID', color: { r: 0.92, g: 0.93, b: 0.91 } }]
s1.appendChild(sq1)
s1.appendChild(primaryBtn('Choose photo'))
s1.appendChild(ghostBtn('Cancel', true))
const s2 = screenBase('02 · Preview & confirm')
s2.appendChild(txt('Update Photo', 22, 'bold', textDark, 300))
s2.appendChild(txt(sub, 15, 'regular', textMuted, 300))
const wrap = figma.createFrame()
wrap.layoutMode = 'NONE'
wrap.resize(280, 280)
wrap.cornerRadius = 20
wrap.clipsContent = true
const img = figma.createRectangle()
img.resize(280, 280)
img.cornerRadius = 20
img.fills = [{ type: 'SOLID', color: { r: 0.88, g: 0.9, b: 0.84 } }]
const badge = figma.createFrame()
badge.resize(40, 40)
badge.cornerRadius = 20
badge.fills = [{ type: 'SOLID', color: { r: 0.2, g: 0.2, b: 0.2 }, opacity: 0.55 }]
badge.layoutPositioning = 'ABSOLUTE'
badge.x = 230
badge.y = 10
badge.layoutMode = 'HORIZONTAL'
badge.primaryAxisAlignItems = 'CENTER'
badge.counterAxisAlignItems = 'CENTER'
badge.appendChild(txt('↻', 18, 'bold', { r: 1, g: 1, b: 1 }, 32))
wrap.appendChild(img)
wrap.appendChild(badge)
s2.appendChild(wrap)
s2.appendChild(
  txt('Tap the photo to pick another one', 12, 'regular', { r: 0.45, g: 0.45, b: 0.45 }, 300),
)
s2.appendChild(primaryBtn('Confirm'))
s2.appendChild(ghostBtn('Cancel', true))
const s3 = screenBase('03 · Identifying')
s3.appendChild(txt('Update Photo', 22, 'bold', textDark, 300))
const wrap3 = figma.createFrame()
wrap3.layoutMode = 'NONE'
wrap3.resize(280, 280)
wrap3.cornerRadius = 20
wrap3.clipsContent = true
const img3 = figma.createRectangle()
img3.resize(280, 280)
img3.cornerRadius = 20
img3.fills = [{ type: 'SOLID', color: { r: 0.75, g: 0.8, b: 0.72 } }]
const ov = figma.createRectangle()
ov.resize(280, 280)
ov.fills = [{ type: 'SOLID', color: { r: 0, g: 0, b: 0 }, opacity: 0.45 }]
const idLabel = txt('Identifying...', 16, 'semibold', { r: 1, g: 1, b: 1 }, 280)
idLabel.layoutPositioning = 'ABSOLUTE'
idLabel.x = 0
idLabel.y = 124
wrap3.appendChild(img3)
wrap3.appendChild(ov)
wrap3.appendChild(idLabel)
s3.appendChild(wrap3)
s3.appendChild(txt('Please wait…', 13, 'regular', textMuted, 280))
const s4 = screenBase('04 · Messages')
s4.appendChild(txt('After success (Home)', 16, 'semibold', textDark, 300))
const toast = figma.createFrame()
toast.resize(300, 44)
toast.cornerRadius = 16
toast.fills = [{ type: 'SOLID', color: { r: 0.16, g: 0.16, b: 0.16 }, opacity: 0.92 }]
toast.layoutMode = 'HORIZONTAL'
toast.primaryAxisAlignItems = 'CENTER'
toast.counterAxisAlignItems = 'CENTER'
toast.appendChild(txt('Uploaded', 14, 'semibold', { r: 1, g: 1, b: 1 }, 260))
s4.appendChild(toast)
s4.appendChild(txt('On failure (preview)', 16, 'semibold', textDark, 300))
s4.appendChild(txt('Please upload a clear photo.', 14, 'semibold', red, 300))
const row = figma.createFrame()
row.name = 'Avatar upload · key screens'
row.layoutMode = 'HORIZONTAL'
row.primaryAxisAlignItems = 'CENTER'
row.counterAxisAlignItems = 'CENTER'
row.itemSpacing = 24
row.fills = []
row.appendChild(s1)
row.appendChild(arrow())
row.appendChild(s2)
row.appendChild(arrow())
row.appendChild(s3)
row.appendChild(arrow())
row.appendChild(s4)
page.appendChild(row)
row.x = startX
row.y = startY
createdNodeIds.push(row.id, s1.id, s2.id, s3.id, s4.id)
return {
  ok: true,
  createdNodeIds,
  rowId: row.id,
  position: { x: row.x, y: row.y },
  usedLocator: !!loc,
}
