# eFYZiOTERAPEUT — web v3

Výsledná verze webu po zapracování klientských připomínek (červen 2026).

## Co bylo změněno oproti v2

- Nadpisy karet na stránkách Služeb → modré (`var(--teal)`)
- Skupinové lekce — intro sekce → tmavé pozadí (`var(--teal-bg)`)
- O nás — odstraněn duplicitní nadpis, přidáno logo, větší zobrazení
- O nás — oprava ořezu fotografie (`object-position: center`)
- CTA band „Pojďme začít společně" — text a tlačítko blíž u sebe
- Všechny mapové linky → Google Maps (Chmelová + Čerpadlová)
- Footer: TukaStudio → Tukast

## TODO

- [ ] Google Analytics — přidat GA4 Measurement ID (`G-XXXXXXXXXX`) do všech stránek

## Struktura

```
index.html              — homepage
o-nas.html              — o nás
kontakt.html            — kontakt + mapy
ochrana-udaju.html      — GDPR / ochrana osobních údajů
sluzby-fyzioterapie.html
sluzby-prevence.html
sluzby-sport.html
skupinove-lekce.html
assets/
  photos/               — fotografie
  icons/                — ikony hodnot
  efyziologo.png        — logo (nav + hero)
  efyziologo.svg        — logo (vektorové)
vercel.json             — Vercel konfigurace
```

## Deploy

Live na: https://efyziof.vercel.app

Příkaz pro nový deploy:
```bash
cd "finalinal efyziiiik"
npx vercel deploy --prod --yes
```

## Vytvořeno

Tukast — tukastudio.cz
