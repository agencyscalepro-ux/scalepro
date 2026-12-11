import type { Language } from './copy'

export type Report = {
  src: string
  width: number
  height: number
  value: string
  label: string
  detail: string
}

export const campaign = { src: 'meta-leads-1', width: 1564, height: 900, leads: 7756, cost: 2.39, spend: 18568.64 }
export const daily = { src: 'shopify-rsd-day', width: 1128, height: 1156, sales: 405577, orders: 126, currency: 'RSD', start: '2026-12-02' }

const meta = [
  campaign,
  { src: 'meta-roas', width: 1600, height: 1136, roas: 6.38, cost: 4.25, spend: 5351.79 },
  { src: 'meta-leads-2', width: 1596, height: 953, leads: 6712, cost: 2.78, spend: 18669.95 },
  { src: 'meta-leads-3', width: 1052, height: 179, leads: 18, cost: 1.52, spend: 27.28 },
]

const shopify = [
  daily,
  { src: 'shopify-rsd-main', width: 1115, height: 1144, sales: 18138398, orders: 3453, currency: 'RSD', start: '2026-05-01' },
  { src: 'shopify-eur', width: 1083, height: 1139, sales: 54761.96, orders: 1272, currency: 'EUR', start: '2026-05-01' },
  { src: 'shopify-rsd-period', width: 1106, height: 1143, sales: 4977006, orders: 1580, currency: 'RSD', start: '2026-11-10' },
]

export function getReports(lang: Language): { meta: Report[]; shopify: Report[] } {
  const sr = lang === 'sr'
  const locale = sr ? 'sr-Latn-RS' : 'en-GB'
  const number = new Intl.NumberFormat(locale, { useGrouping: true })
  const euro = new Intl.NumberFormat(locale, { style: 'currency', currency: 'EUR' })
  const dates = new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })
  const end = new Date(daily.start)
  return {
    meta: meta.map(item => {
      const { src, width, height, cost, spend } = item
      const leads = 'leads' in item
      return {
        src, width, height,
        value: number.format(leads ? item.leads : item.roas) + (leads ? '' : '×'),
        label: leads ? (sr ? 'leadova' : 'leads') : (sr ? 'povrat na ulaganje u oglase' : 'return on ad spend'),
        detail: sr
          ? euro.format(cost) + (leads ? ' po leadu' : ' po kupovini') + ' · ' + euro.format(spend) + ' potrošeno'
          : euro.format(cost) + (leads ? ' per lead' : ' per purchase') + ' · ' + euro.format(spend) + ' spent',
      }
    }),
    shopify: shopify.map(({ src, width, height, sales, orders, currency, start }) => ({
      src, width, height,
      value: currency === 'EUR' ? euro.format(sales) : (sr ? number.format(sales) + ' RSD' : 'RSD ' + number.format(sales)),
      label: sr ? (start === daily.start ? 'dnevna prodaja' : 'ukupna prodaja') : (start === daily.start ? 'daily sales' : 'total sales'),
      detail: number.format(orders) + (sr ? (orders % 10 >= 2 && orders % 10 <= 4 && Math.floor(orders / 10) % 10 !== 1 ? ' porudžbine' : ' porudžbina') : ' orders') + ' · ' + dates.formatRange(new Date(start), end),
    })),
  }
}
