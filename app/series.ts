// Illustrative revenue and ad spend in euros. These samples are independent
// of the reports, calculators and notifications. Both series use the same axis.
const samples = [
  [630, 210], [720, 250], [710, 245], [980, 380], [1050, 370], [865, 342],
  [895, 415], [1220, 470], [1310, 550], [1260, 510], [1460, 595],
  [1510, 555], [1360, 525], [1370, 565], [1600, 670], [1680, 650],
  [1510, 590], [1560, 660], [1710, 735], [2020, 840], [2080, 805],
  [2340, 1020], [2240, 990], [2270, 920], [2700, 1100], [2920, 1170],
  [2880, 1160], [3220, 1300], [3950, 1460], [4100, 1580], [3870, 1480],
  [3440, 1290], [3520, 1330], [3750, 1460], [4470, 1770], [4560, 1830],
  [4950, 1760], [5550, 2150], [5680, 2310], [5400, 2230], [5450, 2100],
  [6280, 2380], [6830, 2660], [6470, 2540], [6070, 2410], [6170, 2450],
  [6620, 2630], [7570, 2890], [7760, 2870], [8140, 3110], [9620, 3550],
]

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
