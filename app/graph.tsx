import Image from 'next/image'

export function Graph() {
  return <div className="graph" aria-hidden="true">
    <Image src="/signal.svg" alt="" width={650} height={290} unoptimized loading="eager" />
  </div>
}
