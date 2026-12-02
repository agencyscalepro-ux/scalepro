export const reports = {
  meta: [
    { src: 'meta-roas', width: 1600, height: 1136, value: '6,38×', label: 'Povrat na ulaganje u oglase', detail: '5.351,79 € potrošeno · 4,25 € po kupovini' },
    { src: 'meta-leads-1', width: 1564, height: 900, value: '7.756', label: 'Potencijalnih klijenata', detail: '2,39 € po potencijalnom klijentu' },
    { src: 'meta-leads-2', width: 1596, height: 953, value: '6.712', label: 'Potencijalnih klijenata', detail: '2,78 € po potencijalnom klijentu' },
    { src: 'meta-leads-3', width: 1052, height: 179, value: '18', label: 'Potencijalnih klijenata', detail: '1,52 € po potencijalnom klijentu' },
  ],
  shopify: [
    { src: 'shopify-rsd-main', width: 1115, height: 1144, value: '18.138.398 RSD', label: 'Ukupna prodaja · 3.453 porudžbine', detail: '1. maj – 2. decembar 2026.' },
    { src: 'shopify-eur', width: 1083, height: 1139, value: '54.761,96 €', label: 'Ukupna prodaja · 1.272 porudžbine', detail: '1. maj – 2. decembar 2026.' },
    { src: 'shopify-rsd-period', width: 1106, height: 1143, value: '4.977.006 RSD', label: 'Ukupna prodaja · 1.580 porudžbina', detail: '10. novembar – 2. decembar 2026.' },
    { src: 'shopify-rsd-day', width: 1128, height: 1156, value: '405.577 RSD', label: 'Dnevna prodaja · 126 porudžbina', detail: '2. decembar 2026.' },
  ],
}
export type Report = (typeof reports.meta)[number]
