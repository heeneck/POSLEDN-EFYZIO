// Veškerý obsah webu na jednom místě. Každý text je dvojice [česky, anglicky].
// Ceny, délky a adresy se mění jen tady a propíšou se na všechny stránky.

export const SITE = 'https://e-fyzioterapeut.cz'; // produkční doména pro canonical a sitemap

export const firm = {
  name: 'eFYZiOTERAPEUT s.r.o.', // právní název provozovatele, značka webu je Hybnost
  phone: '+420 732 860 551',
  tel: '+420732860551',
  email: 'info@e-fyzioterapeut.cz',
  hours: ['Po–Pá 10:00–20:00, dle objednání', 'Mon–Fri 10:00–20:00, by appointment'],
};

export const places = [
  {
    id: 'chmelova',
    name: ['Ordinace', 'Clinic'],
    what: ['Fyzioterapie, prevence a sport', 'Physiotherapy, prevention and sport'],
    street: 'Chmelová 2920/6',
    city: ['Praha 10 – Zahradní Město', 'Prague 10 – Zahradní Město'],
    zip: '106 00', locality: 'Praha 10', geo: [50.059112, 14.4971483],
  },
  {
    id: 'efklub',
    name: ['Klub Hybnost', 'Hybnost Club'],
    what: ['Fyzio jóga a cvičení', 'Physio yoga and exercise'],
    street: 'Čerpadlová 1034/2b',
    city: ['Praha 9 – Vysočany', 'Prague 9 – Vysočany'],
    note: ['Vchod ze zadního ochozu budovy, za zásilkovými boxy.', 'Entrance from the rear gallery, past the parcel lockers.'],
    zip: '190 00', locality: 'Praha 9', geo: [50.100917, 14.5075796],
  },
];

const m60 = ['60 minut', '60 minutes'];
const m45 = ['45 minut', '45 minutes'];
const course = ['Cena platí při předplacení kurzu na 6 lekcí. Lekce jde zaplatit i jednotlivě.', 'Price applies when you prepay a course of 6 classes. You can also pay for single classes.'];

export const groups = [
  {
    page: 'sluzby-fyzioterapie', pose: 'bolest',
    name: ['Fyzioterapie', 'Physiotherapy'],
    title: ['Fyzioterapie Praha 10', 'Physiotherapy in Prague 10'],
    lead: ['Smyslem je návrat k běžným činnostem i ke sportu bez omezení.', 'The point is getting back to daily life and sport without limits.'],
    desc: ['Terapie funkčních poruch, léčebná rehabilitace a kinezioterapie na Praze 10. 60 minut za 1 200 Kč, bez doporučení od lékaře.', 'Functional disorder therapy, rehabilitation and kinesiotherapy in Prague 10. 60 minutes, CZK 1,200, no referral needed.'],
    alt: ['Fyzioterapeut pracuje rukama se zády ležící pacientky', 'A physiotherapist working on the back of a patient lying on her side'],
    items: [
      { id: 'funkcni-poruchy', name: ['Terapie funkčních poruch', 'Functional disorder therapy'], price: 1200, time: m60,
        text: ['Zmírníme obtíže, pracujeme na odstranění bolesti a obnovení správné funkce pohybového aparátu. Používáme manuální techniky a specializované fyzioterapeutické metody. Doporučíme vám cvičení na doma, kterým předejdete vzniku nebo opakování obtíží.', 'We ease your symptoms, work on removing pain and restore the way your body should function, using manual techniques and specialised physiotherapy methods. You leave with exercises to do at home so the problem does not come back.'] },
      { id: 'rehabilitace', name: ['Léčebná rehabilitace', 'Rehabilitation'], price: 1200, time: m60,
        text: ['Odstraňujeme následky úrazu, nemoci nebo operace, abyste se mohli vrátit k denním činnostem nebo ke sportu. Terapie probíhá vždy po dohodě s vámi, s ohledem na váš zdravotní stav a doporučení ošetřujícího lékaře.', 'We work through the after-effects of injury, illness or surgery so you can return to daily life or sport. Therapy is always agreed with you, with regard to your health and your doctor’s recommendations.'] },
      { id: 'kinezioterapie', name: ['Kinezioterapie', 'Kinesiotherapy'], price: 1200, time: m60,
        text: ['Pohybová terapie, která obnovuje funkční pohybové stereotypy. Klade důraz na to, co pro sebe můžete udělat sami, a tím předcházet dalším zraněním nebo obtížím.', 'Movement therapy that restores functional movement patterns. The emphasis is on what you can do for yourself, and so prevent further injury or trouble.'] },
    ],
  },
  {
    page: 'sluzby-prevence', pose: 'prevence',
    name: ['Prevence', 'Prevention'],
    title: ['Prevence a fyzio masáž Praha', 'Prevention and physio massage in Prague'],
    lead: ['Vyšetříme tělo jako celek, abychom riziko obtíží našli včas.', 'We examine the body as a whole to spot the risk of trouble early.'],
    desc: ['Fyzio konzultace se screeningem pohybového aparátu, fyzio masáž a fyzio jóga v Praze. Předcházejte bolesti zad a zraněním.', 'Physio consultation with movement screening, physio massage and physio yoga in Prague.'],
    alt: ['Studio klubu Hybnost s žebřinami a míči', 'The Hybnost Club studio with wall bars and exercise balls'],
    items: [
      { id: 'konzultace', name: ['Fyzio konzultace', 'Physio consultation'], price: 2400, time: ['2× 60 minut', '2× 60 minutes'],
        text: ['Screening pohybového aparátu, který ukáže riziko úrazu nebo pohybových obtíží. Základem je cílené kineziologické vyšetření celého těla. Fyzioterapeut výsledek vyhodnotí a sestaví z něj váš pohybový plán.', 'A movement screening that shows your risk of injury or movement problems. It is based on a targeted examination of the whole body. The physiotherapist evaluates the results and builds your movement plan from them.'] },
      { id: 'masaz', name: ['Fyzio masáž', 'Physio massage'], price: 1600, time: m45,
        text: ['Práce s měkkými tkáněmi, kterou dělá fyzioterapeut se znalostí anatomie, fyziologie a patofyziologie. Cílem je zmírnit bolest z opakovaného zatížení nebo úrazu. Vhodná pro sportovce i pro lidi se zvýšeným svalovým napětím.', 'Soft-tissue work done by a physiotherapist who knows anatomy, physiology and pathophysiology. It aims to ease pain from repeated strain or injury. Suitable for athletes and for people with raised muscle tension.'] },
      { id: 'joga', name: ['Fyzio jóga', 'Physio yoga'], price: 300, per: true, time: m45, link: 'skupinove-lekce',
        text: ['Jóga s prvky fyzioterapie a kinezioterapie. Podporuje obnovu pohybových vzorců, správné dýchání a uvědomění si těla. Pro různé úrovně výkonnosti.', 'Yoga with elements of physiotherapy and kinesiotherapy. It supports movement patterns, proper breathing and body awareness. For all fitness levels.'], note: course },
    ],
  },
  {
    page: 'sluzby-sport', pose: 'sport',
    name: ['Sport', 'Sport'],
    title: ['Sportovní fyzioterapie Praha', 'Sports physiotherapy in Prague'],
    lead: ['Vyšetření, návrat po zranění a trénink sestavený přímo pro vás.', 'Assessment, return after injury and training built for you.'],
    desc: ['Sportovní fyzioterapie, vyšetření sportovních předpokladů a kondiční fyzio trénink v Praze. Pro amatéry i profesionály.', 'Sports physiotherapy, athletic assessment and physio conditioning in Prague. For amateurs and professionals.'],
    alt: ['Sprinterka vybíhá ze startovních bloků', 'A sprinter pushing off the starting blocks'],
    items: [
      { id: 'predpoklady', name: ['Sportovní předpoklady', 'Athletic assessment'], price: 1200, time: m60,
        text: ['Konzultace a fyzioterapeutické vyšetření podle doporučení České společnosti tělovýchovného lékařství. Je podkladem pro posouzení způsobilosti ke konkrétnímu sportu a může pomoct i s výběrem sportu pro dítě.', 'Consultation and physiotherapy examination following the guidelines of the Czech Society of Sports Medicine. It is a basis for judging fitness for a given sport and can help you choose a sport for your child.'] },
      { id: 'sportovni', name: ['Sportovní fyzioterapie', 'Sports physiotherapy'], price: 1200, time: m60,
        text: ['Řešíme, jak sportovní úraz vznikl, jak ho ošetřit a jak mu příště předejít. Vedeme vás k bezpečnému návratu do tréninku. Obnovujeme rozsah pohybu, aktivaci svalů, stabilitu a koordinaci.', 'We look at how the sports injury happened, how to treat it and how to prevent it next time, and guide you back to training safely. We restore range of motion, muscle activation, stability and coordination.'] },
      { id: 'kondicni', name: ['Kondiční fyzio trénink', 'Physio conditioning'], price: 1200, time: m60,
        text: ['Tréninkový plán přímo pro vás. Může se zaměřit na kardiovaskulární systém, sílu a výbušnost, rovnováhu a koordinaci. Dobře doplní trénink amatérů i profesionálů.', 'A training plan made for you. It can target cardiovascular fitness, strength and power, balance and coordination. A good complement to training for amateurs and professionals.'],
        note: ['Po dohodě přijedeme i na místo tréninku nebo do oddílu. Cena dle dohody.', 'By arrangement we can come to your training venue or club. Price on request.'] },
    ],
  },
];

export const classes = [
  { id: 'fyzio-joga', name: ['Fyzio jóga', 'Physio yoga'],
    text: ['Jóga s prvky fyzioterapie a kinezioterapie. Podporuje obnovu pohybových vzorců, správné dýchání a uvědomění si sebe a svého těla. Skvěle doplní jakýkoli sport.', 'Yoga with elements of physiotherapy and kinesiotherapy. It supports movement patterns, proper breathing and awareness of yourself and your body. A great complement to any sport.'] },
  { id: 'kinezioterapie', name: ['Kinezioterapie', 'Kinesiotherapy'],
    text: ['Pohybová terapie zaměřená na obnovu funkčních stereotypů. Cvičí se formou kurzu pod přímým dohledem fyzioterapeuta, individuálně nebo v malé skupince.', 'Movement therapy that restores functional patterns. It runs as a course under direct supervision of a physiotherapist, individually or in a small group.'] },
];
export const classNote = course;

// Rozcestník na úvodní stránce: situace návštěvníka → konkrétní služba
export const reasons = [
  { pose: 'bolest', label: ['Něco mě bolí', 'Something hurts'], group: 0, item: 0,
    text: ['Zjistíme příčinu, uvolníme, co je potřeba, a naučíme vás cviky na doma.', 'We find the cause, release what needs releasing and teach you exercises for home.'] },
  { pose: 'uraz', label: ['Jsem po úrazu nebo operaci', 'I had an injury or surgery'], group: 0, item: 1,
    text: ['Vrátíme vás k běžnému pohybu krok za krokem, s ohledem na doporučení vašeho lékaře.', 'We bring you back to normal movement step by step, respecting your doctor’s advice.'],
    alt: ['Fyzioterapeut kontroluje koleno v ortéze', 'A physiotherapist checking a knee in a brace'] },
  { pose: 'sport', label: ['Vracím se ke sportu', 'I’m getting back to sport'], group: 2, item: 1,
    text: ['Ošetříme zranění, vrátíme rozsah a stabilitu a pohlídáme návrat do tréninku.', 'We treat the injury, restore range and stability and watch over your return to training.'] },
  { pose: 'prevence', label: ['Nechci, aby to začalo bolet', 'I want to stay pain-free'], group: 1, item: 0,
    text: ['Dvě návštěvy: vyšetření celého těla a pohybový plán, který z něj vyjde.', 'Two visits: an examination of the whole body and the movement plan that comes out of it.'] },
  { pose: 'skupina', label: ['Chci cvičit ve skupině', 'I want to exercise in a group'], group: 1, item: 2, page: 'skupinove-lekce',
    text: ['Fyzio jóga v klubu Hybnost ve Vysočanech. Nejvýš šest lidí a fyzioterapeut, který na vás vidí.', 'Physio yoga at Hybnost Club in Vysočany. Six people at most and a physiotherapist who can see you.'],
    alt: ['Tři ženy v předklonu na podložkách', 'Three women in a forward bend on mats'] },
];

export const steps = [
  [['Ozvete se', 'You get in touch'], ['Zavoláte nebo napíšete. U akutních obtíží se snažíme najít termín během několika dnů.', 'Call or write. For acute problems we try to find a slot within a few days.']],
  [['Vyšetříme vás', 'We examine you'], ['Úvodní konzultace trvá 60 minut. Zjistíme příčinu obtíží a domluvíme se na plánu.', 'The first consultation takes 60 minutes. We find the cause and agree on a plan.']],
  [['Pracujeme na tom', 'We work on it'], ['Manuální techniky, pohyb a cvičení na doma. Průměrně to vychází na 4–8 sezení.', 'Manual techniques, movement and exercises for home. On average it takes 4–8 sessions.']],
  [['Hýbete se', 'You move'], ['Vracíte se k tomu, co vás baví.', 'Back to the things you enjoy.']],
];

export const hospitals = [['FN Motol', 'Motol University Hospital'], ['Fakultní Thomayerova nemocnice', 'Thomayer University Hospital'], ['Nemocnice Jablonec nad Nisou', 'Jablonec nad Nisou Hospital']];
export const clubs = [
  [['Sokol Kampa', 'Sokol Kampa'], ['skoky na trampolíně', 'trampolining']],
  [['FK Viktoria Žižkov', 'FK Viktoria Žižkov'], ['žáci', 'youth']],
  [['Bohemians Praha 1905', 'Bohemians Praha 1905'], ['žáci', 'youth']],
];

export const certs = [
  [['Metoda Mojžíšové', 'Mojžíšová method'], ['Kurz rehabilitační léčby, Univerzita Karlova', 'Rehabilitation course, Charles University']],
  [['DNS podle Koláře', 'DNS, Kolář method'], ['Dynamická neuromuskulární stabilizace, certifikovaný kurz', 'Dynamic Neuromuscular Stabilization, certified course']],
  [['Terapie skolióz podle Schrothové', 'Schroth scoliosis therapy'], ['Osvědčení o absolvování školení', 'Certificate of completed training']],
  [['Formthotics System, Gait Therapy', 'Formthotics System, Gait Therapy'], ['Foot Science International, dle Charlieho Baycrofta', 'Foot Science International, by Charlie Baycroft']],
  [['Fyzioterapeutické vyšetření sportovců', 'Physiotherapy assessment of athletes'], ['Česká společnost tělovýchovného lékařství', 'Czech Society of Sports Medicine']],
  [['Cvičitel trampolíny III. třídy', 'Trampoline trainer, class III'], ['Česká obec sokolská', 'Czech Sokol Community']],
  [['Emergency Aid in the Workplace', 'Emergency Aid in the Workplace'], ['První pomoc na pracovišti, St John Ambulance', 'Workplace first aid, St John Ambulance']],
];

export const values = [
  [['Nasloucháme', 'We listen'], ['Plán vzniká společně s vámi a podle toho, čeho chcete dosáhnout.', 'The plan is made together with you, around what you want to achieve.']],
  [['Najdeme si čas', 'We make time'], ['U akutních obtíží se snažíme nabídnout termín během několika dnů. Poradíme i před zahájením rehabilitace po úrazu nebo operaci.', 'For acute problems we aim to offer an appointment within days. We also advise before rehabilitation starts after an injury or surgery.']],
  [['Nejsme na to sami', 'We are not alone in this'], ['Spolupracujeme s fyzioterapeuty z jiných pracovišť a s lékaři specialisty, hlavně z neurologie a stomatologie.', 'We work with physiotherapists from other clinics and with specialist doctors, mainly in neurology and dentistry.']],
];

export const faq = [
  [['Co je fyzioterapie?', 'What is physiotherapy?'], ['Zdravotnický obor, který se zabývá diagnostikou, léčbou a prevencí pohybových poruch. Funkci pohybového aparátu obnovujeme pohybem, manuálními technikami a fyzikálními prostředky.', 'A healthcare field that deals with the diagnosis, treatment and prevention of movement disorders. We restore function through movement, manual techniques and physical means.']],
  [['Potřebuji doporučení od lékaře?', 'Do I need a referral?'], ['Ne. Nejsme smluvním poskytovatelem zdravotních pojišťoven, takže se můžete objednat přímo.', 'No. We are not contracted with any health insurance company, so you can book directly.']],
  [['Jak probíhá úvodní konzultace?', 'What happens at the first consultation?'], ['Trvá 60 minut. Podrobně vás vyšetříme, zjistíme příčinu obtíží a společně navrhneme individuální plán péče.', 'It takes 60 minutes. We examine you in detail, find the cause of the problem and design an individual care plan together.']],
  [['Kolik návštěv budu potřebovat?', 'How many sessions will I need?'], ['Záleží na charakteru a rozsahu obtíží. Orientační plán vám řekneme po úvodním vyšetření, průměrně jde o 4–8 sezení.', 'It depends on the nature and extent of the problem. We give you a rough plan after the first examination. The average is 4–8 sessions.']],
  [['Co si mám obléct?', 'What should I wear?'], ['Volné, pohodlné oblečení. Na terapii páteře a nohou se hodí šortky nebo legíny, na ruce a ramena tričko s krátkým rukávem.', 'Loose, comfortable clothes. Shorts or leggings for the spine and legs, a short-sleeved T-shirt for arms and shoulders.']],
  [['Co když nemůžu přijít?', 'What if I can’t make it?'], ['Zrušte prosím termín nejpozději 24 hodin předem, telefonicky nebo e-mailem. Pozdní zrušení může být zpoplatněné.', 'Please cancel at least 24 hours in advance, by phone or email. Late cancellations may be charged.']],
];
