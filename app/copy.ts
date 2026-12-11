export type Language = 'sr' | 'en'

const sr = {
  nav: ['Rezultati', 'Kako radim', 'Kontakt'],
  navigation: 'Glavna navigacija', language: 'Jezik', home: 'Nazad na vrh', skip: 'Pređi na sadržaj',
  role: 'Facebook Ads specijalista',
  intro: 'Vodim Facebook kampanje za leadove i prodaju. Budžet povećavam kad brojke to opravdaju.',
  cta: 'Pogledaj rezultate', lifetime: 'leadova generisanih preko Facebook oglasa tokom karijere',
  metricLink: 'Pogledaj primere iz Meta Ads Managera',
  career: 'Moji rezultati kroz godine',
  stats: [
    ['1.000.000+', '€', 'Budžet za oglase kojim sam upravljao'],
    ['2.500.000+', '€', 'Prihod koji sam generisao za onlajn prodavnice'],
    ['5+', '', 'Godina iskustva u oglašavanju'],
  ],
  metaTitle: 'Šta se desi posle klika?',
  metaIntro: 'U Meta Ads Manageru gledam koliko me košta lead ili kupovina. Ovo su pojedinačni primeri iz kampanja koje sam vodio.',
  shopTitle: 'Koliko se stvarno proda?',
  shopIntro: 'U Shopify analitici proveravam koliko je porudžbina stiglo i koliko vrede. Ovde prikazujem prodaju prodavnice kroz sve kanale.',
  expand: 'Uvećaj izveštaj', close: 'Zatvori', original: 'Otvori original',
  process: 'Kako radim', processTitle: 'Kada povećavam budžet?',
  steps: [
    ['Analiziram', 'Pre prvog evra gledam ponudu i maržu. Računam koliko smem da platim kupovinu da bi prodavnici ostala zarada.'],
    ['Testiram', 'Za isti budžet isprobam različite poruke i oglase. Kod leadova proveravam i koje upite prodaja zaista može da iskoristi.'],
    ['Upoređujem', 'Cenu kupovine iz Mete poredim sa vrednošću porudžbine u Shopifyju. Ako se računica ne uklapa, menjam oglas, ponudu ili stranicu proizvoda.'],
    ['Skaliram', 'Kad cena po rezultatu ostane održiva kroz više dana, postepeno dodajem budžet. Ako cena poraste iznad granice koju sam postavio, usporim.'],
  ],
  contact: 'Kontakt', footerLine: 'Pričajmo o tvojoj sledećoj kampanji.',
  title: 'David Kostadinović | Facebook Ads za leadove i prodaju',
  description: 'Vodim Facebook kampanje za leadove i prodaju. 55.000+ leadova generisanih preko Facebook oglasa tokom karijere. Pogledaj moje Meta i Shopify izveštaje.',
}

const en: typeof sr = {
  nav: ['Results', 'My approach', 'Contact'],
  navigation: 'Main navigation', language: 'Language', home: 'Back to the top', skip: 'Skip to content',
  role: 'Facebook Ads specialist',
  intro: 'I run Facebook Ads for leads and sales. I scale spend when the numbers back it up.',
  cta: 'Explore my results', lifetime: 'lifetime leads generated through Facebook Ads',
  metricLink: 'View examples from Meta Ads Manager',
  career: 'My career in numbers',
  stats: [
    ['€1,000,000+', '', 'Ad spend I’ve managed'],
    ['€2,500,000+', '', 'Revenue I’ve generated for online stores'],
    ['5+', '', 'Years running ad campaigns'],
  ],
  metaTitle: 'What happens after the click?',
  metaIntro: 'In Meta Ads Manager, I look at what it costs to get a lead or a purchase. These are individual reports from campaigns I’ve run.',
  shopTitle: 'What did the store sell?',
  shopIntro: 'I open Shopify to see how many orders came in and what they were worth. These reports show store sales across all channels.',
  expand: 'Enlarge report', close: 'Close', original: 'Open original',
  process: 'My approach', processTitle: 'When do I scale spend?',
  steps: [
    ['Find the limit', 'Before I spend a euro, I look at the offer and the margin. I work out how much I can pay for a purchase and still leave the store a profit.'],
    ['Test the message', 'I give different ads and messages the same budget. For lead campaigns, I check which inquiries the sales team can actually use.'],
    ['Check the numbers', 'I compare the cost per purchase in Meta with the order value in Shopify. If the numbers fall short, I change the ad, the offer or the product page.'],
    ['Scale in stages', 'When the cost per result holds for several days, I raise spend in steps. If it crosses the limit I set, I ease off.'],
  ],
  contact: 'Contact', footerLine: 'Let’s talk about your next campaign.',
  title: 'David Kostadinović | Facebook Ads for leads and sales',
  description: 'I run Facebook Ads for leads and sales. 55,000+ lifetime leads generated through Facebook Ads. Explore my Meta Ads Manager and Shopify reports.',
}

export const copy = { sr, en }
