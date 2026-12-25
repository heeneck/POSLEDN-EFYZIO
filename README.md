# Hybnost

Web fyzioterapie Hybnost, provozuje eFYZiOTERAPEUT s.r.o.

Statický web, česky v kořeni a anglicky v `/en`. Bez závislostí, stačí Node 18+.

- `npm run build` sestaví web do `dist/` (čisté adresy, takhle ho staví Vercel).
- `npm run preview` sestaví verzi s odkazy na `.html` a spustí ji lokálně.

## Kde co je

- `src/content.mjs`: texty, ceny, adresy, telefon. Každý text je dvojice `[česky, anglicky]`.
- `src/pages.mjs`: šablony stránek.
- `src/privacy.mjs`: zásady ochrany osobních údajů.
- `static/blob.js`: tvar blobů. `WINDOWS` jsou okna do fotek v úvodu, `POSES` kapky na fotkách v rozcestníku.
- `static/site.js`: pohyb blobů, rozcestník, menu, mapy.
- `static/style.css`: barvy, písmo a rozměry jsou nahoře v `:root`.

Písma Unbounded a Instrument Sans jsou uložená v `static/fonts` (licence OFL).
