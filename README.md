# David Kostadinović · Portfolio

Next.js App Router, TypeScript, Tailwind CSS i Motion. Svi snimci ekrana, logotipi i fontovi učitavaju se sa sajta.

## Lokalno pokretanje

Potreban je Node.js 22 ili noviji. U direktorijumu projekta pokreni:

```bash
npm ci
npm run dev
```

Otvori http://localhost:3000. Produkcijska provera radi se komandama `npm run build` i `npm start`.

## Ažuriranje postojećeg GitHub repozitorijuma

Raspakuj ZIP. Na GitHubu izaberi **Add file → Upload files** i prenesi sadržaj raspakovanog foldera u koren repozitorijuma. Na istom nivou treba da vidiš `app/`, `public/` i `package.json`. Klikni **Commit changes** na produkcijskoj grani povezanoj sa Vercelom. Za ovu strukturu na Vercelu izaberi `.` kao **Root Directory**.

## GitHub Desktop i Vercel

1. Raspakuj ZIP u novi direktorijum. U GitHub Desktop-u izaberi **File → Add Local Repository** i odaberi direktorijum u kojem su direktno `package.json` i `app/`. Ako aplikacija ponudi kreiranje repozitorijuma, potvrdi i proveri da su oba u korenu repozitorijuma.
2. Napravi prvi commit i klikni **Publish repository**. Možeš zadržati repozitorijum privatnim.
3. Na Vercelu izaberi **Add New → Project**, uvezi repozitorijum, ostavi **Next.js** kao preset i `.` kao **Root Directory**. Ako je ceo projekat u podfolderu, odaberi podfolder u kojem su zajedno `package.json` i `app/`. Izaberi Node.js 22 ili 24.
4. Klikni **Deploy**. Ako koristiš sopstveni domen, možeš postaviti `NEXT_PUBLIC_SITE_URL` na kanonski HTTPS URL sajta, pa ponoviti deploy.
5. Otvori objavljeni URL i proveri prikaz izveštaja i Instagram link u podnožju.

Priloženi izveštaji su lokalno u `public/results`, a njihove istaknute vrednosti u `app/results.ts`.
