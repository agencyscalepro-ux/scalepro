# David Kostadinović · Facebook Ads portfolio

Dvojezični portfolio u Next.js App Routeru, TypeScriptu, Motionu i CSS-u. Srpska verzija je na `/`, engleska na `/en`. Obe se generišu prilikom builda. Fontovi i slike su lokalni.

## Pokretanje

Koristi Node.js 22 ili 24. Iz korena repozitorijuma pokreni:

```bash
npm ci
npm run dev
```

Za produkcijsku proveru pokreni `npm run build`, pa `npm start`. Na Vercelu izaberi Next.js i koren projekta `.`. Za sopstveni domen postavi `NEXT_PUBLIC_SITE_URL` na kanonski HTTPS URL. Na Vercelu se podrazumevano koristi produkcijski domen projekta.

## Sadržaj

- `app/copy.ts` sadrži tekst za oba jezika i karijerne metrike.
- `app/results.ts` povezuje brojke pojedinačnih izveštaja sa originalima u `public/results/`.
- `app/portfolio.tsx`, `app/interactive.tsx`, `app/graph.tsx` i `app/style.css` definišu kompoziciju i interakcije.
- Jezičke rute imaju zaseban korenski layout zbog ispravnog atributa `lang` i lokalizovanih metapodataka.
