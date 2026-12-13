// Illustrative revenue and ad spend in euros. These samples are independent
// of the reports, calculators and notifications. Both series use the same axis.
const samples = [
  [650, 100], [720, 110], [715, 110], [980, 150], [1050, 165], [850, 130],
  [895, 135], [1220, 190], [1310, 215], [1260, 210], [1460, 235],
  [1510, 225], [1340, 190], [1370, 200], [1600, 245], [1680, 260],
  [1510, 230], [1560, 235], [1710, 270], [2020, 340], [2080, 350],
  [2340, 365], [2240, 325], [2270, 330], [2700, 405], [2920, 450],
  [2880, 435], [3220, 475], [3950, 595], [4100, 665], [3870, 655],
  [3440, 565], [3520, 530], [3750, 545], [4470, 665], [4560, 710],
  [4950, 760], [5550, 825], [5680, 840], [5400, 840], [5450, 905],
  [6280, 1040], [6830, 1050], [6470, 930], [6070, 880], [6170, 945],
  [6620, 1045], [7570, 1165], [7760, 1160], [8140, 1245], [9620, 1480],
]

// Overall ROAS is weighted by spend: €176,280 of revenue on €27,120 of ads.
export const averageRoas = samples.reduce((sum, [sales]) => sum + sales, 0)
  / samples.reduce((sum, [, cost]) => sum + cost, 0)

export const last = samples.length - 1
export const percent = (euros: number) => 100 - euros / 100

// Monotone cubic interpolation keeps the line within each pair of samples.
// Use its exact control points for the pointer readout, too.
function series(index: number) {
  const values = samples.map(row => row[index])
  function slope(i: number) {
    const before = values[i] - values[i-1]
    const after = values[i+1] - values[i]
    if (i === 0) return after
    if (i === last) return before
    return before * after > 0 ? 2 * before * after / (before + after) : 0
  }

  const segments = values.slice(0, -1).map((a, i) => {
    const d = values[i+1]
    return [a, a + slope(i) / 3, d - slope(i+1) / 3, d]
  })
  const point = (i: number, value: number) => (i * 1000 / last).toFixed(2) + ',' + (percent(value) * 4).toFixed(2)
  const path = 'M' + point(0, values[0]) + segments.map(([, b, c, d], i) =>
    'C' + point(i + 1/3, b) + ' ' + point(i + 2/3, c) + ' ' + point(i+1, d)
  ).join('')

  function at(x: number) {
    const i = Math.min(Math.floor(x), last - 1)
    const t = x - i
    const [a, b, c, d] = segments[i]
    return Math.round(a * (1-t)**3 + 3*b*t*(1-t)**2 + 3*c*t*t*(1-t) + d*t**3)
  }
  return { path, at }
}

export const revenue = series(0)
export const spend = series(1)
