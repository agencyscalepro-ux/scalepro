import Image from 'next/image'
import { ridge } from './ridge'

export function Graph() {
  return <div className="wave" aria-hidden="true">
    <div className="plot-grid"/>
    <div className="wave-depth">
      <Image src="/wave.webp" alt="" width={2880} height={1320} preload unoptimized />
      <svg viewBox="0 0 1440 660" preserveAspectRatio="none" fill="none">
        <defs>
          <linearGradient id="beam"><stop stopColor="#a3d4ff"/><stop offset=".5" stopColor="white"/><stop offset="1" stopColor="#daffb8"/></linearGradient>
          <linearGradient id="guide" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#cbacff" stopOpacity=".67"/><stop offset="1" stopColor="#bb90ff" stopOpacity="0"/></linearGradient>
        </defs>
        <path className="ordinates" d="M633 520v140M808 403v257M1010 499v161M1298 235v425" stroke="url(#guide)" strokeDasharray="3 6"/>
        <g className="light-path" strokeLinecap="round">
          <path d={ridge} className="rail one" stroke="url(#beam)" pathLength="1"/>
          <path d={ridge} className="rail two" stroke="url(#beam)" pathLength="1"/>
          <path d={ridge} className="pulse" stroke="#fff" pathLength="1"/>
        </g>
        <path className="event-pulse" d={ridge} pathLength="1" strokeLinecap="round"/>
      </svg>
    </div>
  </div>
}
