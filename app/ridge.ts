// Cubic Bézier control points sampled along the brightest strand of wave.webp.
// Equally spaced x coordinates let the same path turn into both simulated curves.
const heights = [
  566.7, 571.1, 577.0, 584.2, 591.4, 599.6, 606.0, 612.4, 616.7,
  617.0, 617.3, 613.6, 607.5, 601.4, 593.3, 584.7, 576.1, 567.3,
  552.9, 538.4, 516.1, 487.4, 458.7, 424.8, 410.4, 396.0, 404.6,
  426.4, 448.2, 478.3, 491.5, 504.7, 501.6, 482.3, 463.0, 427.8,
  387.2, 346.7, 301.2, 269.9, 238.6, 223.1, 231.3, 239.5, 271.5,
  310.2,
]

export function strand(height?: (x: number, y: number) => number) {
  return heights.map((y, i) => {
    const x = i * 32
    const command = i === 0 ? 'M' : i % 3 === 1 ? 'C' : ''
    return command + x + ' ' + (height ? height(x / 1440, y).toFixed(2) : y)
  }).join(' ')
}

export const ridge = strand()
