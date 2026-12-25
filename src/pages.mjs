import { readFileSync } from 'node:fs';
import * as c from './content.mjs';
import { privacy } from './privacy.mjs';
import { blob, windowPath, FRAME, RING, STAGE, EDGES, WINDOWS, POSES } from '../static/blob.js';

const logo = JSON.parse(readFileSync(new URL('./logo.json', import.meta.url)));
const T = lang => pair => (Array.isArray(pair) ? pair[lang === 'en' ? 1 : 0] : pair);
const kc = (n, lang) => { const s = String(n).replace(/(\d)(\d{3})$/, '$1 $2'); return lang === 'en' ? `CZK ${s.replace(' ', ',')}` : `${s} Kč`; };
const mapLink = p => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${p.street}, ${p.locality}`)}`;
const mapEmbed = p => `https://maps.google.com/maps?q=${encodeURIComponent(`${p.street}, ${p.locality}`)}&z=16&output=embed`;

const logoSvg = `<svg class="logo" viewBox="0 296 ${logo.w} 106" role="img" aria-label="eFYZiOTERAPEUT"><path class="logo-ink" d="${logo.ink}"/><path class="logo-mark" d="${logo.teal}"/></svg>`;

// Stékající spodní hrana hlavičky, stejné kapky jako mezi sekcemi
const drip = blob([[236, 13, 12], [276, 6, 12], [648, 12, 10], [684, 5, 9], [996, 19, 9], [1136, 7, 17], [1178, 4, 11]], 1440, 40, 1, 360, x => 5 + 3 * Math.sin(x / 130));

const nav = [
  ['sluzby-fyzioterapie', ['Fyzioterapie', 'Physiotherapy']],
  ['sluzby-prevence', ['Prevence', 'Prevention']],
  ['sluzby-sport', ['Sport', 'Sport']],
  ['skupinove-lekce', ['Cvičení', 'Classes']],
  ['o-nas', ['O nás', 'About']],
  ['kontakt', ['Kontakt', 'Contact']],
];

const ld = lang => JSON.stringify({
  '@context': 'https://schema.org', '@type': 'Physiotherapy', '@id': c.SITE + '/#firma', name: 'eFYZiOTERAPEUT', legalName: c.firm.name,
  url: c.SITE, telephone: c.firm.tel, email: c.firm.email, priceRange: '300–2 400 Kč', image: c.SITE + '/img/studio.webp',
  openingHours: 'Mo-Fr 10:00-20:00',
  address: { '@type': 'PostalAddress', streetAddress: c.places[0].street, postalCode: c.places[0].zip, addressLocality: c.places[0].locality, addressCountry: 'CZ' },
  geo: { '@type': 'GeoCoordinates', latitude: c.places[0].geo[0], longitude: c.places[0].geo[1] },
  department: { '@type': 'SportsActivityLocation', name: 'eF Klub', telephone: c.firm.tel, address: { '@type': 'PostalAddress', streetAddress: c.places[1].street, postalCode: c.places[1].zip, addressLocality: c.places[1].locality, addressCountry: 'CZ' } },
  hasOfferCatalog: { '@type': 'OfferCatalog', name: T(lang)(['Služby', 'Services']), itemListElement: c.groups.flatMap(g => g.items).map(i => ({ '@type': 'Offer', price: i.price, priceCurrency: 'CZK', itemOffered: { '@type': 'Service', name: T(lang)(i.name) } })) },
});

function shell({ slug, title, desc, body, lang, html, link, cls = '', extraLd = '' }) {
  const t = T(lang), base = lang === 'en' ? '../' : '', root = html ? base : '/';
  const other = html ? (lang === 'en' ? `../${slug || 'index'}.html` : `en/${slug || 'index'}.html`) : (lang === 'en' ? `/${slug}` : `/en${slug ? '/' + slug : ''}`);
  const abs = l => c.SITE + (l === 'en' ? '/en' : '') + (slug ? '/' + slug : l === 'en' ? '' : '/');
  const L = s => (html ? link(s) : s ? `${lang === 'en' ? '/en' : ''}/${s}` : link(''));
  return `<!DOCTYPE html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${t(title)}</title>
<meta name="description" content="${t(desc)}">
<link rel="canonical" href="${abs(lang)}">
<link rel="alternate" hreflang="cs" href="${abs('cs')}">
<link rel="alternate" hreflang="en" href="${abs('en')}">
<link rel="alternate" hreflang="x-default" href="${abs('cs')}">
<meta property="og:type" content="website">
<meta property="og:title" content="${t(title)}">
<meta property="og:description" content="${t(desc)}">
<meta property="og:image" content="${c.SITE}/img/og.jpg">
<meta property="og:locale" content="${lang === 'en' ? 'en_GB' : 'cs_CZ'}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#006E89">
<link rel="icon" href="${root}img/favicon.svg" type="image/svg+xml">
<link rel="preload" href="${root}fonts/unbounded-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${root}style.css">
<script type="application/ld+json">${ld(lang)}</script>${extraLd}
</head>
<body class="${cls}">
<a class="skip" href="#obsah">${t(['Přeskočit na obsah', 'Skip to content'])}</a>
<header class="head">
  <a class="head-logo" href="${L('')}">${logoSvg}</a>
  <div class="bar">
  <nav id="menu" aria-label="${t(['Hlavní menu', 'Main menu'])}">
    ${nav.map(([s, n]) => `<a href="${L(s)}"${s === slug ? ' aria-current="page"' : ''}>${t(n)}</a>`).join('\n    ')}
    <a class="lang" href="${other}" hreflang="${lang === 'en' ? 'cs' : 'en'}" lang="${lang === 'en' ? 'cs' : 'en'}"><span class="short" aria-hidden="true">${lang === 'en' ? 'CZ' : 'EN'}</span><span class="long">${lang === 'en' ? 'Česky' : 'English'}</span></a>
    <i class="drop" aria-hidden="true"></i><i class="drop" aria-hidden="true"></i>
  </nav>
  ${slug === 'kontakt' ? `<a class="btn head-cta" href="tel:${c.firm.tel}">${t(['Zavolat', 'Call'])}</a>` : `<a class="btn head-cta" href="${L('kontakt')}">${t(['Objednat se', 'Book a visit'])}</a>`}
  </div>
  <button class="burger" type="button" aria-expanded="false" aria-controls="menu"><span class="sr">Menu</span><i></i><i></i></button>
  <svg class="drip" viewBox="0 0 1440 40" aria-hidden="true"><path d="${drip}"/></svg>
</header>
<main id="obsah">
${body(L, root)}
</main>
${footer(t, L, lang)}
<div class="dock"><a href="tel:${c.firm.tel}">${t(['Zavolat', 'Call'])}</a>${slug === 'kontakt' ? `<a class="dock-main" href="mailto:${c.firm.email}">${t(['Napsat e-mail', 'Send an email'])}</a>` : `<a class="dock-main" href="${L('kontakt')}">${t(['Objednat se', 'Book a visit'])}</a>`}</div>
<script type="module" src="${root}site.js"></script>
</body>
</html>
`;
}

// Fotka v blobech: tvar je hotový už v HTML, JS ho jen rozhýbe. `ring` přidá kolem fotky vlnky eF Klubu.
const box = ([x, y, x2, y2]) => `x="${x}" y="${y}" width="${x2 - x}" height="${y2 - y}"`;
const frame = `${box(FRAME)} preserveAspectRatio="xMidYMid slice"`;
const photoWindow = (root, file, alt, shape, { ring, shade, id = 'okno' } = {}) => `<svg class="window" data-window="${shape}" viewBox="0 0 1000 860" role="img" aria-label="${alt}">
      ${ring ? `<clipPath id="${id}-v"><path data-level=".42" d="${windowPath(WINDOWS[shape], .42)}"/></clipPath>
      <image href="${root}img/vlnky.svg" ${box(RING)} preserveAspectRatio="xMidYMid slice" clip-path="url(#${id}-v)"/>` : ''}
      <clipPath id="${id}"><path data-level="1" d="${windowPath(WINDOWS[shape])}"/></clipPath>
      <image href="${root}img/${file}.webp" ${frame} clip-path="url(#${id})"/>
      ${shade ? `<linearGradient id="stin"><stop stop-color="#003b4a" stop-opacity=".9"/><stop offset=".5" stop-color="#003b4a" stop-opacity="0"/></linearGradient>
      <rect ${box(FRAME)} fill="url(#stin)" clip-path="url(#${id})"/>` : ''}
    </svg>`;
// Malé okno bez pohybu (ceník, odkazy na další služby)
const miniWindow = (root, file, shape, id) => `<svg class="mini" viewBox="0 0 1000 860" aria-hidden="true"><clipPath id="${id}"><path d="${windowPath(WINDOWS[shape])}"/></clipPath><image href="${root}img/${file}.webp" ${frame} clip-path="url(#${id})"/></svg>`;

// Stékající hrana sekce
const edges = EDGES.map(([level, drops]) => blob(drops, 1440, 170, 1, 240, level));
const edge = (n, cls = '') => `<svg class="edge ${cls}" viewBox="0 0 1440 170" aria-hidden="true"><path d="${edges[n]}"/></svg>`;

const phone = lang => (lang === 'cs' ? c.firm.phone.replace('+420 ', '') : c.firm.phone).replace(/ /g, '&nbsp;');
const telLink = lang => `<a class="tel${lang === 'cs' ? '' : ' tel-long'}" href="tel:${c.firm.tel}">${phone(lang)}</a>`;

const place = (p, t) => `<div class="place">
      <h3>${t(p.name)}</h3>
      <p>${p.street}<br>${t(p.city)}</p>
      <p>${t(p.what)}${p.note ? `. ${t(p.note)}` : ''}</p>
      <a href="${mapLink(p)}" target="_blank" rel="noopener">${t(['Otevřít v mapách', 'Open in maps'])}<span class="sr">: ${p.street}</span></a>
    </div>`;

const footer = (t, L, lang) => `<footer class="foot">
  ${edge(0, 'edge-up')}
  <div class="wrap foot-top">
    <h2>${t(['Pojďme začít společně', 'Let’s start together'])}</h2>
    ${telLink(lang)}
    <div class="foot-grid">
      <div class="place">
        <h3>${t(['Objednání', 'Booking'])}</h3>
        <p>${t(c.firm.hours)}</p>
        <p><a href="mailto:${c.firm.email}">${c.firm.email}</a></p>
      </div>
      ${c.places.map(p => place(p, t)).join('\n      ')}
    </div>
  </div>
  <div class="wrap foot-end">
    <p>© 2026 ${c.firm.name}</p>
    <p><a href="${L('ochrana-udaju')}">${t(['Ochrana osobních údajů', 'Privacy policy'])}</a></p>
    <p>Made by <a href="https://tukastudio.cz" target="_blank" rel="noopener">Tukast</a></p>
  </div>
</footer>`;

const reasonAlt = r => r.alt || c.groups.find(g => g.pose === r.pose).alt;

/* ---------- Úvod ---------- */
const home = o => shell({ ...o, slug: '', cls: 'p-home',
  title: ['eFYZiOTERAPEUT: fyzioterapie, prevence a sport v Praze', 'eFYZiOTERAPEUT: physiotherapy, prevention and sport in Prague'],
  desc: ['Fyzioterapie na Praze 10 a cvičení v malých skupinách na Praze 9. Více než 20 let praxe, bez doporučení od lékaře. Zavolejte +420 732 860 551.', 'Physiotherapy in Prague 10 and small-group exercise in Prague 9. Over 20 years of practice, no referral needed. Call +420 732 860 551.'],
  extraLd: `\n<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: c.faq.map(([q, a]) => ({ '@type': 'Question', name: T(o.lang)(q), acceptedAnswer: { '@type': 'Answer', text: T(o.lang)(a) } })) })}</script>`,
  body: (L, root) => {
    const t = T(o.lang);
    return `<section class="hero">
  <div class="hero-in">
    <h1>${t(['Zpátky<br>v&nbsp;pohybu', 'Back in<br>motion'])}</h1>
    <p>${t(['Fyzioterapie, prevence a sport na Praze 10. Cvičení v malých skupinách na Praze 9. Doporučení od lékaře nepotřebujete.', 'Physiotherapy, prevention and sport in Prague 10. Small-group exercise in Prague 9. No referral needed.'])}</p>
    <div class="acts"><a class="btn" href="${L('kontakt')}">${t(['Objednat se', 'Book a visit'])}</a><a class="more" href="#vyber">${t(['Vybrat službu', 'Choose a service'])}</a></div>
    ${photoWindow(root, 'uraz', t(c.reasons[1].alt || c.groups[0].alt), 'a', { shade: true })}
  </div>
  ${edge(0)}
</section>

<section class="pick" id="vyber" aria-labelledby="vyber-h">
  <div class="pick-list">
    <h2 id="vyber-h">${t(['Co vás k nám přivádí?', 'What brings you here?'])}</h2>
    ${c.reasons.map((r, n) => { const g = c.groups[r.group], it = g.items[r.item]; return `<div class="pick-item${n ? '' : ' is-on'}" data-pose="${r.pose}">
      <h3><button type="button" aria-expanded="${!n}" aria-controls="p-${r.pose}">${t(r.label)}</button></h3>
      <div class="pick-body" id="p-${r.pose}"><div>
        <p>${t(r.text)}</p>
        <p class="pick-meta"><strong>${t(it.name)}</strong><span>${t(it.time)}</span><span>${kc(it.price, o.lang)}${it.per ? t([' / lekce', ' / class']) : ''}</span></p>
        <a class="more" href="${L(r.page || g.page)}${r.page ? '' : '#' + it.id}">${t(['Co vás čeká', 'What to expect'])}<span class="sr">: ${t(it.name)}</span></a>
      </div></div>
    </div>`; }).join('\n    ')}
  </div>
  <svg class="sr" aria-hidden="true"><clipPath id="platno" clipPathUnits="objectBoundingBox"><path transform="scale(${1 / 1150} ${1 / 1000})" d="${blob(STAGE, 1150, 1000)}"/></clipPath></svg>
  <div class="stage">
    ${c.reasons.map((r, n) => `<img src="${root}img/${r.pose}.webp" width="1150" height="1000" alt="${t(reasonAlt(r))}"${n ? ' loading="lazy"' : ' class="is-on"'}>`).join('\n    ')}
    <svg viewBox="0 0 1150 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path d="${blob(POSES.bolest, 1150, 1000, 1, 90)}"/></svg>
  </div>
</section>

<section class="prices wrap" id="sluzby">
  <div class="split">
    <h2>${t(['Služby a ceny', 'Services and prices'])}</h2>
  </div>
  <div class="price-list" data-flowhover>
  ${c.groups.map((g, n) => `<div class="price-group">
    <h3><a href="${L(g.page)}">${t(g.name)}${miniWindow(root, g.pose, 'bca'[n], 'cena' + n)}</a></h3>
    <ul>
      ${g.items.map(i => `<li><a data-row href="${L(i.link || g.page)}${i.link ? '' : '#' + i.id}"><span>${t(i.name)}</span><span>${i.per ? t(['lekce ', 'class, ']) : ''}${t(i.time)}</span><span>${kc(i.price, o.lang)}</span></a></li>`).join('\n      ')}
    </ul>
  </div>`).join('\n  ')}
  </div>
</section>

<section class="steps">
  ${edge(1, 'edge-up')}
  <div class="wrap steps-in">
    <div class="steps-head">
      <h2>${t(['Od prvního telefonu k volnému pohybu', 'From the first call to free movement'])}</h2>
      <a class="btn btn-dark" href="${L('kontakt')}">${t(['Domluvit první návštěvu', 'Arrange a first visit'])}</a>
    </div>
    <svg data-flow viewBox="0 0 300 736" aria-hidden="true"><path d="${blob([[78, 92, 72], [216, 276, 90], [72, 460, 80], [198, 644, 100]], 300, 736)}"/></svg>
    <ol>
      ${c.steps.map(([h, p]) => `<li><h3>${t(h)}</h3><p>${t(p)}</p></li>`).join('\n      ')}
    </ol>
  </div>
  ${edge(2)}
</section>

<section class="club">
  <div class="club-text">
    <h2>${t(['eF Klub: cvičení pro šest lidí', 'eF Club: exercise for six'])}</h2>
    <p>${t(['Fyzio jóga a kinezioterapie ve studiu ve Vysočanech. Skupinky jsou malé, aby fyzioterapeut stihl každého opravit. Od začátečníků po pokročilé.', 'Physio yoga and kinesiotherapy in our studio in Vysočany. Groups are small so the physiotherapist has time to correct everyone. From beginners to advanced.'])}</p>
    <dl>
      <div><dt>${t(['Lekce', 'Class'])}</dt><dd>${t(['45 minut', '45 minutes'])}</dd></div>
      <div><dt>${t(['Kurz', 'Course'])}</dt><dd>${t(['6 lekcí', '6 classes'])}</dd></div>
      <div><dt>${t(['Cena', 'Price'])}</dt><dd>${kc(300, o.lang)}${t([' / lekce', ' / class'])}</dd></div>
    </dl>
    <a class="more" href="${L('skupinove-lekce')}">${t(['Prohlédnout lekce', 'See the classes'])}</a>
  </div>
  ${edge(0)}
  ${photoWindow(root, 'studio', t(['Studio eF Klubu: dřevěná podlaha, žebřiny, gymnastické míče', 'The eF Club studio: wooden floor, wall bars, exercise balls']), 'c', { ring: true, id: 'klub' })}
</section>

<section class="exp">
  <div class="wrap">
    <h2>${t(['Více než 20 let praxe v nemocnicích i na sportovištích', 'Over 20 years of practice in hospitals and sports halls'])}</h2>
    ${lists(t)}
    <a class="more" href="${L('o-nas')}">${t(['Vzdělání a certifikáty', 'Education and certificates'])}</a>
  </div>
</section>

<section class="faq wrap">
  <div>
    <h2>${t(['Než přijdete', 'Before you come'])}</h2>
    <p>${t(['Nenašli jste odpověď? Zavolejte na', 'Didn’t find your answer? Call'])} <a href="tel:${c.firm.tel}">${phone(o.lang)}</a>${t([', rádi poradíme.', ' and we will gladly help.'])}</p>
  </div>
  <div>
    ${c.faq.map(([q, a]) => `<details><summary>${t(q)}</summary><p>${t(a)}</p></details>`).join('\n    ')}
  </div>
</section>`;
  } });

const lists = t => `<div class="exp-lists">
      <div><h3>${t(['Nemocnice', 'Hospitals'])}</h3><ul class="liquid" data-liquid>${c.hospitals.map(h => `<li>${t(h)}</li>`).join('')}</ul></div>
      <div><h3>${t(['Sport', 'Sport'])}</h3><ul class="liquid" data-liquid>${c.clubs.map(([n, w]) => `<li>${t(n)} <span>${t(w)}</span></li>`).join('')}</ul></div>
    </div>`;

const photoHero = (root, file, alt, shape, h1, lead, extra = '') => `<section class="hero sub">
  <div class="hero-in">
    <h1>${h1}</h1>
    <p>${lead}</p>
    ${extra && `<div class="acts">${extra}</div>`}
    ${photoWindow(root, file, alt, shape)}
  </div>
  ${edge('abc'.indexOf(shape))}
</section>`;

/* ---------- Služby ---------- */
const service = g => o => shell({ ...o, slug: g.page, cls: 'p-service', title: g.title.map(x => `${x} | eFYZiOTERAPEUT`), desc: g.desc,
  body: (L, root) => {
    const t = T(o.lang), rest = c.groups.filter(x => x !== g);
    return `${photoHero(root, g.pose, t(g.alt), 'bca'[c.groups.indexOf(g)], t(g.name), t(g.lead), `<a class="btn" href="${L('kontakt')}">${t(['Objednat se', 'Book a visit'])}</a>`)}
<section class="offers wrap">
  ${g.items.map(i => `<article id="${i.id}">
    <h2>${t(i.name)}</h2>
    <p class="offer-meta"><strong>${kc(i.price, o.lang)}${i.per ? t([' / lekce', ' / class']) : ''}</strong><span>${t(i.time)}</span></p>
    <div class="offer-text"><p>${t(i.text)}</p>${i.note ? `<p class="fine">${t(i.note)}</p>` : ''}${i.link ? `<a class="more" href="${L(i.link)}">${t(['Prohlédnout lekce', 'See the classes'])}</a>` : ''}</div>
  </article>`).join('\n  ')}
  <p class="fine">${t(['Nejsme smluvním poskytovatelem zdravotních služeb žádné zdravotní pojišťovny. Terapii poskytujeme po dohodě s pacientem, s ohledem na zdravotní stav a doporučení ošetřujícího lékaře.', 'We are not contracted with any health insurance company. Therapy is agreed with the patient, with regard to their health and the recommendations of their doctor.'])}</p>
</section>
<nav class="next" aria-label="${t(['Další služby', 'Other services'])}">
  ${edge((g.page.length + 1) % 3, 'edge-up')}
  ${rest.map((x, n) => `<a href="${L(x.page)}">${miniWindow(root, x.pose, 'cb'[n], 'dalsi' + n)}<span>${t(x.name)}</span><small>${t(x.lead)}</small></a>`).join('\n  ')}
</nav>`;
  } });

/* ---------- Cvičení ---------- */
const club = o => shell({ ...o, slug: 'skupinove-lekce', cls: 'p-club',
  title: ['Fyzio jóga a skupinové cvičení Praha 9 | eF Klub', 'Physio yoga and group exercise in Prague 9 | eF Club'],
  desc: ['Fyzio jóga a kinezioterapie v eF Klubu ve Vysočanech. Nejvýš 6 lidí, 45 minut, 300 Kč za lekci při předplacení kurzu.', 'Physio yoga and kinesiotherapy at eF Club in Vysočany. Six people at most, 45 minutes, CZK 300 per class with a prepaid course.'],
  body: (L, root) => {
    const t = T(o.lang);
    return `${photoHero(root, 'skupina', t(c.reasons[4].alt), 'c', t(['Cvičení v eF Klubu', 'Exercise at eF Club']), t(['Pro ty, kdo mají podobný cíl. Skupinky jsou malé, aby bylo možné vyhovět potřebám každého.', 'For people with a similar goal. Groups are small so that everyone’s needs can be met.']), `<a class="btn" href="${L('kontakt')}">${t(['Přihlásit se', 'Sign up'])}</a>`)}
<section class="offers wrap">
  ${c.classes.map(i => `<article id="${i.id}">
    <h2>${t(i.name)}</h2>
    <p class="offer-meta"><strong>${kc(300, o.lang)}${t([' / lekce', ' / class'])}</strong><span>${t(['45 minut, nejvýš 6 osob', '45 minutes, 6 people at most'])}</span></p>
    <div class="offer-text"><p>${t(i.text)}</p><p>${t(['Pro různé úrovně výkonnosti, od začátečníků po pokročilé.', 'For all levels, from beginners to advanced.'])}</p></div>
  </article>`).join('\n  ')}
  <p class="fine">${t(c.classNote)}</p>
</section>
<section class="club">
  ${edge(1, 'edge-up')}
  <div class="club-text">
    <h2>${t(['Studio ve Vysočanech', 'The studio in Vysočany'])}</h2>
    <p>${c.places[1].street}<br>${t(c.places[1].city)}</p>
    <p>${t(c.places[1].note)}</p>
    <a class="more" href="${mapLink(c.places[1])}" target="_blank" rel="noopener">${t(['Otevřít v mapách', 'Open in maps'])}</a>
  </div>
  ${photoWindow(root, 'studio', t(['Studio eF Klubu: dřevěná podlaha, žebřiny, gymnastické míče', 'The eF Club studio: wooden floor, wall bars, exercise balls']), 'c', { ring: true, id: 'klub' })}
</section>`;
  } });

/* ---------- O nás ---------- */
const about = o => shell({ ...o, slug: 'o-nas', cls: 'p-about',
  title: ['O nás: více než 20 let fyzioterapie | eFYZiOTERAPEUT', 'About us: over 20 years of physiotherapy | eFYZiOTERAPEUT'],
  desc: ['Více než 20 let praxe: FN Motol, Fakultní Thomayerova nemocnice, sportovní kluby. DNS, metoda Mojžíšové, terapie skolióz podle Schrothové.', 'Over 20 years of practice in Prague hospitals and sports clubs. DNS, Mojžíšová method, Schroth scoliosis therapy.'],
  body: (L, root) => {
    const t = T(o.lang);
    return `${photoHero(root, 'studio', t(['Studio eF Klubu s dřevěnou podlahou a žebřinami', 'The eF Club studio with a wooden floor and wall bars']), 'b', t(['Pohyb nás baví', 'We enjoy moving']), t(['Využíváme dlouholetých zkušeností ve fyzioterapii, abyste se uzdravili a vrátili k pohybu nebo sportu, který máte rádi. Specializované metody používáme i ke zlepšení kondice a jako doplněk tréninku.', 'We use long experience in physiotherapy to help you recover and return to the movement or sport you like. We also use specialised methods to improve fitness and complement training.']))}
<section class="exp">
  <div class="wrap">
    <h2>${t(['Více než 20 let praxe v nemocnicích i na sportovištích', 'Over 20 years of practice in hospitals and sports halls'])}</h2>
    ${lists(t)}
    <p>${t(['K tomu ambulantní fyzioterapie a dlouholeté členství v České společnosti tělovýchovného lékařství.', 'Plus outpatient physiotherapy and long-standing membership of the Czech Society of Sports Medicine.'])}</p>
  </div>
</section>
<section class="certs wrap">
  <h2>${t(['Vzdělání a certifikáty', 'Education and certificates'])}</h2>
  <ul>
    ${c.certs.map(([n, w]) => `<li><strong>${t(n)}</strong><span>${t(w)}</span></li>`).join('\n    ')}
  </ul>
</section>
<section class="values">${edge(1, 'edge-up')}<div class="wrap">
  <h2>${t(['Jak pracujeme', 'How we work'])}</h2>
  <div class="values-in">${c.values.map(([n, w]) => `<div><h3>${t(n)}</h3><p>${t(w)}</p></div>`).join('')}</div>
</div></section>`;
  } });

/* ---------- Kontakt ---------- */
const contact = o => shell({ ...o, slug: 'kontakt', cls: 'p-contact',
  title: ['Kontakt a objednání | eFYZiOTERAPEUT Praha', 'Contact and booking | eFYZiOTERAPEUT Prague'],
  desc: ['Objednejte se na +420 732 860 551 nebo info@e-fyzioterapeut.cz. Ordinace Chmelová 2920/6, Praha 10. eF Klub Čerpadlová 1034/2b, Praha 9.', 'Book on +420 732 860 551 or info@e-fyzioterapeut.cz. Clinic at Chmelová 2920/6, Prague 10. eF Club at Čerpadlová 1034/2b, Prague 9.'],
  body: () => {
    const t = T(o.lang);
    return `<section class="hero plain"><div class="wrap">
  <h1>${t(['Zavolejte nebo napište', 'Call or write'])}</h1>
  ${telLink(o.lang)}
  <p class="contact-row"><a href="mailto:${c.firm.email}">${c.firm.email}</a><span>${t(c.firm.hours)}</span></p>
  <p>${t(['Stačí krátce popsat, co vás trápí, a kdy se vám to hodí. Domluvíme termín.', 'Just tell us briefly what the trouble is and when you are free. We will arrange a time.'])}</p>
</div>${edge(1)}</section>
<section class="maps wrap">
  ${c.places.map(p => `<div>
    ${place(p, t).replace(/h3/g, 'h2')}
    <button type="button" class="map" data-map="${mapEmbed(p).replace(/&/g, '&amp;')}" data-title="${t(['Mapa', 'Map'])}: ${p.street}"><span>${t(['Načíst mapu Google', 'Load Google map'])}</span></button>
  </div>`).join('\n  ')}
</section>`;
  } });

const gdpr = o => shell({ ...o, slug: 'ochrana-udaju', cls: 'p-doc',
  title: ['Ochrana osobních údajů | eFYZiOTERAPEUT', 'Privacy policy | eFYZiOTERAPEUT'],
  desc: ['Jaké osobní údaje eFYZiOTERAPEUT s.r.o. zpracovává, proč a jaká máte práva.', 'What personal data eFYZiOTERAPEUT s.r.o. processes, why, and what your rights are.'],
  body: L => `<section class="hero plain"><div class="wrap"><h1>${T(o.lang)(['Ochrana osobních údajů', 'Privacy policy'])}</h1></div>${edge(2)}</section>
<div class="doc wrap" lang="cs">${o.lang === 'en' ? '<p lang="en">This document is available in Czech only. Write to us and we will gladly explain anything in English.</p>' : ''}${privacy(L)}</div>` });

export const pages = [
  { slug: '', render: home },
  ...c.groups.map(g => ({ slug: g.page, render: service(g) })),
  { slug: 'skupinove-lekce', render: club },
  { slug: 'o-nas', render: about },
  { slug: 'kontakt', render: contact },
  { slug: 'ochrana-udaju', render: gdpr },
];

export const sitemap = () => `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.flatMap(p => ['', '/en'].map(l => `  <url><loc>${c.SITE}${l}${p.slug ? '/' + p.slug : l ? '' : '/'}</loc></url>`)).join('\n')}
</urlset>
`;
