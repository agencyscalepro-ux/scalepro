const icons = {
  diagonal: 'M5 19 19 5 M5 5h14v14',
  downRight: 'M5 5l14 14M5 19h14V5',
  down: 'M12 3v18M4 13l8 8 8-8',
  up: 'M12 21V3M4 11l8-8 8 8',
  close: 'm5 5 14 14M5 19 19 5',
  sliders: 'M3 7h3m6 0h9M3 17h9m6 0h3M12 7a3 3 0 1 1-6 0 3 3 0 0 1 6 0ZM18 17a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
  coins: 'M15 6a6.5 3 0 1 1-13 0 6.5 3 0 1 1 13 0ZM2 6v9c0 1.65 2.8 3 6.5 3M2 10.5c0 1.65 2.8 3 6.5 3M15 6v3M22 13a5.5 2.6 0 1 1-11 0 5.5 2.6 0 1 1 11 0ZM11 13v5c0 1.5 2.5 2.6 5.5 2.6S22 19.5 22 18v-5',
  trend: 'M2 18 9.5 10.5l4.4 4.4L22 6M15 6h7v7',
  time: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM12 6v6l4 2.5',
  expand: 'M14 4h6v6m-6 0 6-6M4 14v6h6m-6 0 6-6',
  play: 'M6 4v16l13-8Z',
  mute: 'M3 9h4l5-4v14l-5-4H3ZM16 10l5 5m0-5-5 5',
  sound: 'M3 9h4l5-4v14l-5-4H3ZM16 9a4.5 4.5 0 0 1 0 6m3-9a8.5 8.5 0 0 1 0 12',
  reset: 'M3 11a9 9 0 1 1 2.5 7M3 5v6h6',
  double: 'm5 5 7 7-7 7m8-14 7 7-7 7',
}

export function Icon({ name, size = 20 }: { name: keyof typeof icons; size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill={name === 'play' ? 'currentColor' : 'none'}
    stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={icons[name]} />
  </svg>
}

export function Monogram() {
  return <svg width="64" height="36" viewBox="0 0 64 36" fill="currentColor" aria-hidden="true">
    <path fillRule="evenodd" d="M2 3h13a15 15 0 1 1 0 30H2zm7 6v18h5.5a9 9 0 1 0 0-18z"/>
    <path d="M29 3h7v13L47 3h8.5L43 17l12.5 16H47l-8.5-11-2.5 3v8h-7z"/>
    <circle cx="59.5" cy="29.5" r="3.7" fill="var(--lavender)"/>
  </svg>
}
