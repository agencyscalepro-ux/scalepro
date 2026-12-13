# David Kostadinović · Facebook Ads portfolio

Dvojezični portfolio u Next.js App Routeru, TypeScriptu, Motionu i CSS-u. Srpska verzija je na `/`, engleska na `/en`. Obe se generišu prilikom builda. Fontovi i slike su lokalni.

## Pokretanje

Koristi Node.js 22 ili 24. Iz korena repozitorijuma pokreni

```bash
npm ci
npm run dev
```

Za produkcijsku proveru pokreni `npm run build`, pa `npm start`. Na Vercelu izaberi Next.js i koren projekta `.`. Za sopstveni domen postavi `NEXT_PUBLIC_SITE_URL` na kanonski HTTPS URL. Podrazumevani kanonski domen je `https://www.scaleyourshit.online`.

## Podaci i scene

- `app/copy.ts` sadrži tekst i karijerne metrike na oba jezika. Rute imaju zasebne korenske layoute zbog jezika dokumenta i lokalizovanih metapodataka.
- `app/results.ts` povezuje metrike sa originalima u `public/results/`. Uvod, simulator i izveštaji dele podatke o kampanji (`campaign`) i danu prodaje (`daily`). Prodaja u Shopifyju obuhvata sve kanale.
- `app/intro.tsx` prikazuje uvod jednom po sesiji taba. Direktan link do sekcije i uključena opcija smanjenog kretanja vode odmah do sadržaja. Bez skripti, stilovi ostavljaju sadržaj vidljiv, a izveštaje otvaraju obični linkovi.
- `app/series.ts` sadrži ilustrativne parove prihoda i potrošnje u evrima. Ista interpolacija određuje SVG putanju i vrednosti za izabranu tačku. ROAS se računa iz prikazanih iznosa. Grafikonom se upravlja mišem, dodirom ili strelicama, a Escape zatvara prikaz vrednosti.
- `app/notice-clock.ts` pokreće impuls na odgovarajućoj krivoj za vidljiv grafikon. Redovne i probne notifikacije dele isti tajmer i audio sistem. Ne upisuju podatke u grafikon, kalkulatore ili izveštaje.
- [Prikazi početne sekcije na desktopu i telefonu](docs/hero/) pokrivaju oba jezika i četiri veličine mobilnog ekrana.
- Simulator računa u centima. Drugi CPL dobija se uvećanjem prvog za 30% i zaokruživanjem na cent. Svaku procenu zaokružujem na ceo lead, pa prikazujem razliku između prikazanih procena. Kada dupliranje prelazi 10.000 €, dugme vraća početnih 2.500 €.
- Režim E-commerce u `app/commerce.tsx` procenjuje CPA i ROAS iz troškova po porudžbini. Probne notifikacije imaju odvojene nasumične iznose.
- Repriza i probne porudžbine koriste `public/shopify-cha-ching.mp3`. Prvi klik na Cha-Ching! ili test porudžbine ili upita omogućava zvuk za sesiju kada browser to dozvoli.

## Provera u browseru

1. U čistom tabu proveri oba brojača, zatim povratak i promenu jezika. U drugoj čistoj sesiji preskoči uvod.
2. Pomeri klizač dodirom ili strelicama. Za 2.500 € očekuj 1.046 i 804 leada. Za 5.000 € očekuj 2.092 i 1.608 leadova. Otvori Meta izveštaj i proveri da je original `meta-leads-1.png`.
3. Pokreni Shopify reprizu dvaput. Proveri 126 porudžbina, 405.577 RSD i po jedan zvuk uz konačni iznos.
4. Sa `prefers-reduced-motion: reduce` proveri direktan prikaz konačnih vrednosti, rad klizača i otvaranje originalnog dnevnog izveštaja.
