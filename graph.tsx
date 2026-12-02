const curve = 'M0 310 C105 310 122 285 182 293 S278 320 348 271 S444 275 499 246 S569 199 623 221 S705 218 768 158 S853 169 909 134 S984 145 1055 86 S1172 85 1280 16'
const echo = 'M0 335 C124 311 144 342 233 320 S366 288 425 303 S565 238 676 271 S820 196 927 215 S1117 153 1280 108'

export function Graph({tone}: {tone: 'hero' | 'meta' | 'shopify'}) {
  const fill = 'graph-fill-' + tone
  const stroke = 'graph-stroke-' + tone
  return <div className={'graph-scene graph-' + tone} aria-hidden="true" data-parallax={tone === 'hero' ? '' : undefined}>
    <svg viewBox="0 0 1280 360" preserveAspectRatio="none" focusable="false">
      <defs>
        <linearGradient id={fill} x1="0" x2="0" y1="0" y2="1" gradientUnits="objectBoundingBox">
          <stop stopColor="var(--graph-color)" stopOpacity=".37"/><stop offset="1" stopColor="var(--graph-color)" stopOpacity="0"/>
        </linearGradient>
        <linearGradient id={stroke}>
          <stop stopColor="var(--graph-color)" stopOpacity=".12"/><stop offset=".5" stopColor="var(--graph-color)"/><stop offset="1" stopColor="var(--graph-tip)"/>
        </linearGradient>
      </defs>
      <path className="graph-area" d={curve + ' V360 H0 Z'} fill={'url(#' + fill + ')'}/>
      <path className="graph-echo" d={echo} pathLength="1" />
      <path className="graph-glow" d={curve} pathLength="1" />
      <path className="graph-path" d={curve} pathLength="1" stroke={'url(#' + stroke + ')'}/>
      <circle className="graph-node" cx="768" cy="158" r="3.8"/>
      <circle className="graph-node graph-node-late" cx="1055" cy="86" r="3.8"/>
    </svg>
  </div>
}
