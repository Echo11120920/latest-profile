await figma.loadFontAsync({ family: 'Inter', style: 'Regular' })
await figma.loadFontAsync({ family: 'Inter', style: 'Semi Bold' })
await figma.loadFontAsync({ family: 'Inter', style: 'Bold' })

const bg = { r: 247 / 255, g: 247 / 255, b: 247 / 255 }
const ink = { r: 0.12, g: 0.12, b: 0.12 }
const muted = { r: 0.45, g: 0.45, b: 0.45 }
const lime = { r: 193 / 255, g: 1, b: 114 / 255 }
const limeInk = { r: 0.14, g: 0.16, b: 0.1 }

function makeText(s, size, style, color, w) {
  const t = figma.createText()
  t.fontName = { family: 'Inter', style: style }
  t.fontSize = size
  t.fills = [{ type: 'SOLID', color }]
  t.textAutoResize = 'HEIGHT'
  t.resize(w, 800)
  t.characters = s
  return t
}

let page = figma.currentPage
const loc = figma.getNodeById('24:106')
let sx = 200
let sy = 80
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

const W = 390
const screen = figma.createFrame()
screen.name = 'Update Photo'
screen.layoutMode = 'VERTICAL'
screen.primaryAxisAlignItems = 'MIN'
screen.counterAxisAlignItems = 'CENTER'
screen.resize(W, 844)
screen.fills = [{ type: 'SOLID', color: bg }]
screen.itemSpacing = 0
screen.paddingLeft = 0
screen.paddingRight = 0
screen.paddingTop = 0
screen.paddingBottom = 0

const status = figma.createFrame()
status.layoutMode = 'HORIZONTAL'
status.primaryAxisAlignItems = 'SPACE_BETWEEN'
status.counterAxisAlignItems = 'CENTER'
status.resize(W, 54)
status.paddingLeft = 24
status.paddingRight = 24
status.fills = []
status.appendChild(makeText('8:00', 17, 'Semi Bold', ink, 80))
const right = figma.createFrame()
right.layoutMode = 'HORIZONTAL'
right.itemSpacing = 6
right.primaryAxisAlignItems = 'CENTER'
right.counterAxisAlignItems = 'CENTER'
right.fills = []
right.appendChild(makeText('5G', 13, 'Regular', ink, 36))
const wifi = makeText('WiFi', 13, 'Regular', ink, 44)
right.appendChild(wifi)
const bat = figma.createFrame()
bat.resize(27, 13)
bat.cornerRadius = 3
bat.strokes = [{ type: 'SOLID', color: ink }]
bat.strokeWeight = 1.2
bat.fills = []
const batIn = figma.createRectangle()
batIn.resize(21, 9)
batIn.cornerRadius = 1.5
batIn.fills = [{ type: 'SOLID', color: ink }]
batIn.x = 3
batIn.y = 2
bat.appendChild(batIn)
right.appendChild(bat)
status.appendChild(right)

const header = figma.createFrame()
header.resize(W, 96)
header.fills = []
header.layoutMode = 'NONE'
const back = makeText('<', 26, 'Bold', ink, 44)
back.textAlignHorizontal = 'CENTER'
back.x = 12
back.y = 8
const title = makeText('Update Photo', 22, 'Bold', ink, 360)
title.textAlignHorizontal = 'CENTER'
title.x = (W - title.width) / 2
title.y = 8
const sub = makeText(
  'Your new photo will guide how Alex appears in future images.',
  15,
  'Regular',
  muted,
  342
)
sub.textAlignHorizontal = 'CENTER'
sub.x = (W - sub.width) / 2
sub.y = 44
header.appendChild(back)
header.appendChild(title)
header.appendChild(sub)

const gap1 = figma.createFrame()
gap1.resize(W, 20)
gap1.fills = []

const card = figma.createFrame()
card.layoutMode = 'NONE'
card.resize(300, 300)
card.cornerRadius = 28
card.fills = [{ type: 'SOLID', color: { r: 1, g: 1, b: 1 } }]
card.effects = [
  {
    type: 'DROP_SHADOW',
    color: { r: 0, g: 0, b: 0, a: 0.1 },
    offset: { x: 0, y: 6 },
    radius: 20,
    spread: 0,
    visible: true,
    blendMode: 'NORMAL',
  },
]

const bolt = figma.createEllipse()
bolt.resize(168, 188)
bolt.fills = [
  {
    type: 'GRADIENT_LINEAR',
    gradientStops: [
      { position: 0, color: { r: 0.55, g: 0.36, b: 0.94, a: 1 } },
      { position: 1, color: { r: 0.22, g: 0.52, b: 0.98, a: 1 } },
    ],
    gradientTransform: [
      [0.75, 0.45, 0.12],
      [-0.42, 0.78, 0.1],
    ],
  },
]
bolt.x = (300 - 168) / 2
bolt.y = (300 - 188) / 2
card.appendChild(bolt)

const gap2 = figma.createFrame()
gap2.resize(W, 36)
gap2.fills = []

const btn = figma.createFrame()
btn.layoutMode = 'HORIZONTAL'
btn.primaryAxisAlignItems = 'CENTER'
btn.counterAxisAlignItems = 'CENTER'
btn.resize(342, 56)
btn.cornerRadius = 28
btn.fills = [{ type: 'SOLID', color: lime }]
btn.appendChild(makeText('Choose photo', 17, 'Bold', limeInk, 300))

const gap3 = figma.createFrame()
gap3.resize(W, 14)
gap3.fills = []

const cancel = makeText('Cancel', 16, 'Regular', muted, 200)
cancel.textAlignHorizontal = 'CENTER'

const flex = figma.createFrame()
flex.resize(W, 1)
flex.layoutGrow = 1
flex.fills = []

const home = figma.createFrame()
home.layoutMode = 'VERTICAL'
home.primaryAxisAlignItems = 'CENTER'
home.counterAxisAlignItems = 'CENTER'
home.resize(W, 36)
home.fills = []
const bar = figma.createRectangle()
bar.resize(134, 5)
bar.cornerRadius = 3
bar.fills = [{ type: 'SOLID', color: { r: 0.75, g: 0.75, b: 0.78 } }]
home.appendChild(bar)

screen.appendChild(status)
screen.appendChild(header)
screen.appendChild(gap1)
screen.appendChild(card)
screen.appendChild(gap2)
screen.appendChild(btn)
screen.appendChild(gap3)
screen.appendChild(cancel)
screen.appendChild(flex)
screen.appendChild(home)

page.appendChild(screen)
screen.x = sx
screen.y = sy

const createdNodeIds = [
  screen.id,
  status.id,
  header.id,
  card.id,
  bolt.id,
  btn.id,
  cancel.id,
  home.id,
]
return {
  ok: true,
  createdNodeIds,
  screenId: screen.id,
  x: screen.x,
  y: screen.y,
  usedLocator: !!loc,
}
