import type { Language } from './copy'
import { copy } from './copy'
import { simulationCopy } from './simulation-copy'

export const initialAmounts = { value: '80', cost: '30', extras: '10', profit: '15', spend: '2500' }
type Amounts = typeof initialAmounts
const fields = Object.keys(initialAmounts) as (keyof Amounts)[]

// Keep the editable text intact, including a trailing decimal separator.
export function cents(input: string, lang: Language) {
  let text = input.trim()
  const grouped = lang === 'sr' ? /^\d{1,3}(\.\d{3})+(,\d{0,2})?$/ : /^\d{1,3}(,\d{3})+(\.\d{0,2})?$/
  if (grouped.test(text)) text = text.replaceAll(lang === 'sr' ? '.' : ',', '')
  if (!/^(?:\d{1,8}([.,]\d{0,2})?|[.,]\d{1,2})$/.test(text)) return NaN
  return Math.round(Number(text.replace(',', '.')) * 100)
}

export function euro(lang: Language, value: number, digits = 2) {
  return value.toLocaleString(lang === 'sr' ? 'sr-Latn-RS' : 'en-GB', {
    style: 'currency', currency: 'EUR', minimumFractionDigits: digits, maximumFractionDigits: digits,
  })
}

export function Commerce({ lang, amounts, change }: {
  lang: Language; amounts: Amounts; change: (field: keyof Amounts, text: string) => void
}) {
  const t = simulationCopy[lang]
  const locale = lang === 'sr' ? 'sr-Latn-RS' : 'en-GB'
  const value = cents(amounts.value, lang)
  const margin = value - cents(amounts.cost, lang) - cents(amounts.extras, lang)
  const target = margin - cents(amounts.profit, lang)
  const budget = cents(amounts.spend, lang)
  const invalid = !Number.isFinite(target) || !Number.isFinite(budget)
  const warning = invalid ? t.invalid : margin <= 0 ? t.noMargin : target <= 0 ? t.noProfit : ''
  const ratio = (limit: number) => (value / limit).toLocaleString(locale, { maximumFractionDigits: 2 }) + '×'
  const orders = warning ? '—' : Math.round(budget / target).toLocaleString(locale)
  const ranges = [
    { title: t.breakEven, limit: margin, cost: t.costLimit, multiple: t.returnLimit },
    { title: t.target, limit: target, cost: t.maxCost, multiple: t.targetReturn },
  ]

  return <>
    <div className="commerce-fields">
      <p>{t.perOrder}</p>
      {fields.map(field => <label key={field}>{t.fields[field]}
        <span className="amount">
          <input inputMode="decimal" type="text" autoComplete="off" value={amounts[field]} maxLength={13}
            aria-invalid={!Number.isFinite(cents(amounts[field], lang))} aria-describedby="calculation-note"
            onChange={e => change(field, e.target.value)}/>
          <span>€</span>
        </span>
      </label>)}
    </div>
    <div className="comparison commerce-results" aria-live="polite" aria-atomic="true">
      <h3>{t.estimates}</h3>
      {ranges.map(({ title, limit, cost, multiple }) => <section className="estimate" key={title}>
        <h4>{title}</h4>
        <div><p>{cost}</p><strong key={limit}>{limit > 0 ? euro(lang, limit / 100) : '—'}</strong></div>
        <div><p>{multiple}</p><strong key={value + '/' + limit}>{limit > 0 ? ratio(limit) : '—'}</strong></div>
      </section>)}
      <div className="difference"><span>{t.expectedOrders}</span><strong key={orders}>{orders}</strong></div>
      <p id="calculation-note" className={warning ? 'warning' : ''}>{warning || t.explanation}</p>
    </div>
  </>
}

export function BudgetContact({ lang, budget, commerce }: { lang: Language; budget: number; commerce: boolean }) {
  const t = simulationCopy[lang]
  const amount = euro(lang, budget, Number.isInteger(budget) ? 0 : 2)
  const goal = commerce ? t.salesGoal : t.leadGoal
  const subject = t.subject + ' · ' + goal + ' · ' + amount
  const body = [t.greeting, '', t.goal + ': ' + goal, copy[lang].budget + ': ' + amount, t.website + ': ', ''].join('\r\n')
  const href = 'mailto:scaleproagency@gmail.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body)
  return <div className="budget-contact">
    <div><h3>{t.contactTitle(amount)}</h3><p>{t.contactDetail}</p></div>
    <a className="cta" href={href}>{t.talk} <span aria-hidden="true">↗</span></a>
  </div>
}
