export const dynamic = 'force-static'

// This decorative surface is generated once at build time and shared by both languages.
function point(u: number, v: number) {
  const crest = (center: number, spread: number) => Math.exp(-(((u - center) / spread) ** 2))
  const height = 43 * crest(.22 + .15 * v, .11) + 72 * crest(.55 - .13 * v, .12)
    + 135 * crest(.79 + .13 * v, .085 + .045 * v)
  const x = 34 + 566 * u + 93 * (v - .5)
  const y = 181 - 58 * u + 96 * v - height * (.7 + .3 * Math.sin(Math.PI * v))
  return x.toFixed(1) + ',' + y.toFixed(1)
}

function path(count: number, sample: (t: number) => string) {
  const d = Array.from({ length: count + 1 }, (_, i) => (i ? 'L' : 'M') + sample(i / count)).join('')
  return '<path d="' + d + '" pathLength="1"/>'
}

export function GET() {
  const rows = Array.from({ length: 50 }, (_, i) => path(100, u => point(u, i / 49))).join('')
  const ribs = Array.from({ length: 76 }, (_, i) => path(24, v => point(i / 75, v))).join('')
  const ridge = path(100, u => point(u, .28))
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 650 290" preserveAspectRatio="none" fill="none">
    <defs><linearGradient id="line" x1="0%" y1="70%" x2="100%" y2="25%">
      <stop stop-color="#4b426f"/><stop offset=".26" stop-color="#8c7cda"/><stop offset=".62" stop-color="#af98ff"/><stop offset=".82" stop-color="#d0c4ff"/><stop offset="1" stop-color="#7258e0"/>
    </linearGradient></defs>
    <style>
      @media(prefers-reduced-motion:no-preference){
        .surface{animation:appear .9s ease-out both}
        .ridge path{stroke-dasharray:1;animation:draw .94s cubic-bezier(.18,.78,.24,1) .07s both}
      }
      @keyframes appear{from{opacity:.12;transform:translateY(7px)}}
      @keyframes draw{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}
    </style>
    <g class="surface"><g stroke="url(#line)" stroke-width=".9">${rows}</g><g stroke="#c6b4ff" stroke-width=".55" opacity=".36">${ribs}</g></g>
    <g class="ridge" stroke="#f3eaff" stroke-width="1.7">${ridge}</g>
  </svg>`
  return new Response(svg, { headers: { 'Content-Type': 'image/svg+xml' } })
}
