/**
 * InnSider — Inhalt (Single Source of Truth).
 *
 * Der Text stammt 1:1 von der echten Website innsider-restaurant.at
 * (Story, „Kulinarische Vielfalt", „Top Drinks", „Gaumenfreuden",
 * „Erinnerungen, die bleiben", die echte Timeline und echte Google-Bewertungen).
 * Nichts hier ist erfunden — nur verifizierte Fakten und Originaltexte.
 * Wo noch echte Angaben fehlen (z. B. genaue Öffnungszeiten), steht ein
 * ehrlich gekennzeichneter Platzhalter statt einer Fantasieangabe.
 */

export const site = {
  name: 'InnSider',
  wordmark: 'Inn | Sider',
  city: 'Wien',
  established: 2024,
  tagline: 'Eine Vision wird Wirklichkeit.',
} as const

export const contact = {
  address: {
    street: 'Wurmbstraße 36',
    postal: '1120',
    city: 'Wien',
    country: 'Österreich',
    district: 'Meidling',
  },
  // tel:/mailto: werden mit target="_top" verlinkt. Steckt die Seite in einem
  // fremden Rahmen (WordPress-Einbettung), verweigern Browser den Sprung zu
  // einem externen Protokoll aus dem Unterrahmen heraus — der Klick tut dann
  // gar nichts. Mit _top greift der Wechsel auf oberster Ebene.
  phone: '+43 670 182 9565',
  phoneHref: 'tel:+436701829565',
  // Zwei Adressen mit zwei Aufgaben. `email` ist die allgemeine Anschrift des
  // Hauses — sie steht im Impressum, in der Datenschutzerklärung und im
  // Kontaktblock, und dort muss sie auch stehen bleiben. Alles, was eine
  // Reservierung oder Event-Anfrage ist, geht an `emailReserve`.
  email: 'office@innsider-restaurant.at',
  emailHref: 'mailto:office@innsider-restaurant.at',
  emailReserve: 'reservierung@innsider-restaurant.at',
  emailReserveHref:
    'mailto:reservierung@innsider-restaurant.at?subject=Reservierungsanfrage%20%E2%80%93%20Innsider&body=Guten%20Tag%2C%0A%0Aich%20m%C3%B6chte%20gerne%20reservieren.%0A%0AName%3A%0AWunschdatum%20%26%20Uhrzeit%3A%0APersonen%3A%0AAnlass%20(optional)%3A%0A%0AVielen%20Dank!',
  instagram: '@innsider.vienna',
  instagramHref: 'https://www.instagram.com/innsider.vienna/',
} as const

/**
 * Das hauseigene Reservierungstool. Es bringt sein eigenes Aussehen mit, deshalb
 * steht es nicht offen im Kapitel, sondern öffnet sich auf Klick in einem
 * eigenen, gestalteten Rahmen (BookingOverlay). Der Direktlink bleibt dort als
 * Rückfallebene sichtbar, falls ein Browser die Einbettung blockiert.
 */
export const booking = {
  url: 'https://innsider-reservierung.vercel.app',
  cta: 'Tisch reservieren',
  ctaShort: 'Reservieren',
  openLabel: 'In neuem Tab öffnen',
  fallbackNote: 'Formular lädt nicht?',
  // Die Einladung, die im Kapitel steht — das Werkzeug selbst bleibt dahinter.
  panelOverline: 'Tischreservierung',
  panelTitle: 'Online reservieren',
  panelNote: 'Datum, Uhrzeit und Personenzahl auswählen.',
  panelHint: 'Öffnet sich hier auf der Seite.',
  closeLabel: 'Schließen',
} as const

/**
 * Öffnungszeiten.
 *
 * Übernommen aus dem Google-Unternehmensprofil (Stand 1. Oktober 2026) — das
 * ist die einzige Quelle, die mir vorliegt. Ändern sich die Zeiten, ist das
 * hier die eine Stelle: Band unter dem Auftakt, Kapitel „Reservieren", die
 * strukturierten Daten in index.html und der Fallback ohne JavaScript lesen
 * alle von hier.
 *
 * `week` ist nach Date.getDay() indiziert — 0 ist Sonntag. Zeiten in Minuten
 * seit Mitternacht, damit der Vergleich ohne Datumsbibliothek auskommt.
 */
export const hours = {
  label: 'Öffnungszeiten',
  week: [
    { open: '07:30', close: '11:00' }, // Sonntag
    { open: '07:30', close: '20:00' }, // Montag
    { open: '07:30', close: '20:00' },
    { open: '07:30', close: '20:00' },
    { open: '07:30', close: '20:00' },
    { open: '07:30', close: '20:00' }, // Freitag
    { open: '07:30', close: '11:00' }, // Samstag
  ],
  // Wie es der Gast lesen soll — zusammengefasst statt sieben Zeilen.
  //
  // `kinds` hängt bewusst an der jeweiligen Gruppe und steht nicht pauschal
  // darüber: am Wochenende ist um 12:00 Schluss, da gibt es weder Mittagstisch
  // noch Abend. Eine Sammelzeile über allen Tagen wäre an zwei von sieben
  // Tagen schlicht falsch.
  groups: [
    { days: 'Montag – Freitag', time: '07:30 – 20:00', kinds: 'Frühstück · Mittagstisch · Abend' },
    { days: 'Samstag & Sonntag', time: '07:30 – 11:00', kinds: 'Frühstück' },
  ],
  openLabel: 'Jetzt geöffnet',
  closedLabel: 'Gerade geschlossen',
  // Das Haus hat werktags länger offen als die Küche — wer um halb acht noch
  // warm essen will, soll das vorher wissen und nicht an der Tür erfahren.
  // Die Tagesangabe muss mit: am Wochenende ist um 11:00 ohnehin Schluss,
  // „Küche bis 19:00" wäre dort schlicht falsch.
  kitchenNote: 'Küche Mo – Fr bis 19:00',
} as const

/* ─────────────────────────────────────────────────────────────────────────
   Die Schließzeit.
   ───────────────────────────────────────────────────────────────────────── */

/**
 * Eine Zeit, in der nicht aufgesperrt ist — so, wie der Gast sie erfährt.
 *
 * Steht hier eine Pause, übernimmt sie den Auftakt der Seite, ersetzt im Band
 * die Offen-Anzeige und tritt an der Wochenkarte an die Stelle des
 * Telefonhinweises. Eine einzige Stelle für alle drei, damit die Seite nicht an
 * einem Ort „Winterpause" und am nächsten „Jetzt geöffnet" behaupten kann.
 *
 * `null` heißt: ganz normaler Betrieb. Nach der Pause muss hier nichts
 * aufgeräumt werden — sie verschwindet am Stichtag von selbst (siehe
 * `lib/pause.ts`); das `null` ist nur für den Fall, dass eine angekündigte
 * Pause vorzeitig abgesagt wird.
 */
export interface Pause {
  /** Das große Wort. Steht im Auftakt aus Goldstaub und im Band. */
  title: string
  /** Die zweite Zeile: wann es weitergeht. Mit ausgeschriebenem Datum. */
  line: string
  /**
   * Erster Tag, an dem wieder offen ist — YYYY-MM-DD in Wiener Zeit.
   * Ab Mitternacht dieses Tages ist von der Pause nichts mehr zu sehen.
   *
   * ACHTUNG, zweite Stelle: Für Suchmaschinen steht dieselbe Schließzeit noch
   * einmal in index.html, als `specialOpeningHoursSpecification`. Sie kann
   * nicht von hier kommen, weil ein Teil der Crawler kein JavaScript
   * ausführt. Ändert sich das Datum, gehört es dort mitgeändert — `until`
   * minus einen Tag, denn dort steht der letzte geschlossene Tag.
   */
  until: string
  /** An der Wochenkarte, wo sonst der Hinweis aufs Telefon steht. */
  menuNote: string
  /**
   * Über dem Reservierungswerkzeug.
   *
   * Das Werkzeug ist eine eigene Anwendung in einem Rahmen; welche Tage ihr
   * Kalender freigibt, entscheidet sie selbst, und die Seite kann ihr da nicht
   * hineinreden. Gesagt werden kann es trotzdem.
   */
  bookingNote: string
  /** Der Knopf, der den Auftakt überspringt. */
  skip: string
}

export const pause: Pause | null = {
  title: 'Winterpause',
  // Geschütztes Leerzeichen zwischen Tag und Monat: „11." darf nie allein am
  // Zeilenende stehenbleiben.
  line: 'Wir freuen uns auf Sie ab Montag, 11.\u00A0Jänner.',
  until: '2027-01-11',
  menuNote:
    'Wir machen Winterpause. Ab Montag, 11.\u00A0Jänner, steht hier wieder der Mittagsteller der Woche.',
  bookingNote: 'Winterpause bis 10.\u00A0Jänner — reservieren Sie für die Zeit danach.',
  skip: 'Weiter zur Seite',
}

export const nav = [
  { id: 'hero', label: 'Willkommen', index: '01' },
  { id: 'dream', label: 'Die Vision', index: '02' },
  { id: 'kitchen', label: 'Die Küche', index: '03' },
  { id: 'menu', label: 'Gaumenfreuden', index: '04' },
  { id: 'bar', label: 'Bar', index: '05' },
  { id: 'evening', label: 'Timeline', index: '06' },
  { id: 'gallery', label: 'Location', index: '07' },
  { id: 'events', label: 'Events', index: '08' },
  { id: 'reservation', label: 'Reservieren', index: '09' },
] as const

// ── Kapitel 1 — Willkommen ──────────────────────────────────────────────────
export const hero = {
  chapter: 'Kapitel Eins',
  overline: 'Innsider — Wien',
  headline: ['Jeder unvergessliche', 'Abend', 'beginnt irgendwo.'],
  sub: 'Willkommen im InnSider — wo Atmosphäre, Gastfreundschaft und außergewöhnliche Küche zu bleibenden Erinnerungen werden.',
  primaryCta: 'Tisch reservieren',
  // Hieß „Entdecken" und führte zu Kapitel Zwei — genau dorthin, wo der
  // Scroll-Hinweis gleich darunter ohnehin hinführt. Zwei Knöpfe für denselben
  // Weg, und keiner für den, nach dem Gäste zuerst fragen.
  secondaryCta: 'Speisekarte',
  scrollHint: 'Der Abend beginnt',
} as const

/**
 * The bridge between Alice's chapter (Dream) and Stefan's chapter (Kitchen):
 * two worlds — the soul and the heart — that merge as the guest scrolls. The
 * closing lines were supplied verbatim; the notes stay true to the existing
 * content (vision/hospitality for Alice, craft/ingredients for Stefan).
 */
export const bridge = {
  overline: 'Zwei Welten',
  alice: {
    tag: 'Die Seele',
    name: 'Alice Kern',
    note: 'Ihre Vision, ihre Gastfreundschaft, das Ambiente – der Raum, in dem ein Abend zum Erlebnis wird.',
  },
  stefan: {
    tag: 'Das Herz',
    name: 'Chef Stefan',
    note: 'Seine Kreativität, sein Handwerk, die Zutaten – der Geschmack, der in Erinnerung bleibt.',
  },
  lines: [
    'Alice hat den Ort erträumt.',
    'Stefan gibt ihm Geschmack.',
    'Gemeinsam schaffen sie das Erlebnis,\nan das sich Gäste erinnern.',
  ],
} as const

// ── Kapitel 2 — Die Vision (Alice Kern) — Originaltext ───────────────────────
export const dream = {
  chapter: 'Kapitel Zwei',
  overline: 'Die Vision',
  kicker: 'Alice Kern',
  headline: 'Eine Vision\nwird Wirklichkeit.',
  paragraphs: [
    'Schon in jungen Jahren war Alice Kern nicht nur von erlesener Küche fasziniert, sondern auch von den Räumen, in denen Menschen zusammenkommen. Ihre Leidenschaft für Interior Design und ihr Auge fürs Detail entfachten einen Traum: einen Ort zu schaffen, an dem Atmosphäre und Ästhetik ebenso sorgfältig komponiert sind wie das Menü selbst.',
    'Im August 2024 wurde dieser Traum mit der Eröffnung des Innsider Restaurants Wirklichkeit. Jeder Winkel spiegelt Alices Hingabe zum Design wider – eine Verbindung aus Eleganz, Wärme und Individualität. Mehr als ein Restaurant ist das Innsider ein sorgfältig gestaltetes Ambiente, in dem Gäste nicht nur außergewöhnlich speisen, sondern ein sinnliches Gesamterlebnis genießen.',
  ],
  pullQuote: 'Mehr als ein Restaurant – ein Ort zum Erleben und Erinnern.',
  attribution: 'Innsider · Wien',
  buildLabels: ['Skizze', 'Stein', 'Nussholz', 'Licht', 'Der Raum'],
} as const

// ── Kapitel 3 — Die Küche (Chef Stefan) — „Kulinarische Vielfalt" ────────────
export const kitchen = {
  chapter: 'Kapitel Drei',
  overline: 'Die Küche',
  kicker: 'Chef Stefan',
  headline: 'Qualität beginnt\nan der Quelle.',
  paragraphs: [
    'Im Innsider beginnt Qualität an der Quelle. Jede Zutat wird sorgfältig von regionalen Höfen und vertrauenswürdigen Produzenten ausgewählt, um Frische und Authentizität in jedem Bissen zu garantieren.',
    'Von knackigem Gemüse bis zu zarten Fleischstücken – die Aromen sprechen für sich. Selbst unser Fladenbrot wird täglich im Haus gebacken und verleiht Ihrem Genusserlebnis den letzten Hauch hausgemachter Vollkommenheit.',
    'In der Küche steht Chef Stefan – von Gästen als „Super-Koch" gefeiert. Er kocht alles frisch, mit spürbarer Sorgfalt, und genau das schmeckt man auf jedem Teller.',
  ],
  philosophy: [
    { n: '01', title: 'Qualität an der Quelle', body: 'Jede Zutat von regionalen Höfen und vertrauenswürdigen Produzenten – Frische und Authentizität in jedem Bissen.' },
    { n: '02', title: 'Täglich hausgebacken', body: 'Selbst das Fladenbrot wird jeden Tag im Haus gebacken – der letzte Hauch hausgemachter Vollkommenheit.' },
    { n: '03', title: 'Alles frisch gekocht', body: 'Chef Stefan kocht alles frisch – von Gästen immer wieder für Qualität und Preis/Leistung gelobt.' },
  ],
  pullQuote: 'Geniales, neues Lokal mit Super-Koch Stefan! Er kocht alles frisch, die Getränke sind top. Klare Empfehlung.',
  attribution: 'Alexander B. · Google-Bewertung',
} as const

// ── Kapitel 4 — Gaumenfreuden (Menü) — nur verifizierte Gerichte ─────────────
const sections: readonly MenuSection[] = [
  {
    title: 'Vorspeisen und Suppen',
    column: 1,
    items: [
      { name: 'Vegetarische Tagessuppe', note: 'wechselt wöchentlich', price: '5,80', allergens: '', plus: '' },
      { name: 'Hausgemachte Rindsuppe', note: 'Kaspressknödel und Schnittlauch', price: '5,80', allergens: 'A C G L', plus: '' },
      { name: 'Beef Tatar', note: 'hausgemachtes Kurkumabrot, Eiercreme, Kapernbeeren, Babyspinat und Grana', price: '19,20', allergens: 'A C G H L', plus: '' },
      { name: 'Ziegenkäse', note: 'Schnittlauch, rote Zwiebel, Kernöl und hausgemachtes Kurkumabrot', price: '10,80', allergens: 'A C G', plus: '' },
    ],
  },
  {
    title: 'Hauptspeisen',
    column: 2,
    items: [
      { name: 'Original indisches Butternut Chicken', note: 'Biryanireis und Blattsalat', price: '17,20', allergens: 'A O', plus: '' },
      { name: 'Geschmorte Rindsrouladen', note: 'Serviettenknödel, Apfelrotkraut und Maroni', price: '20,80', allergens: 'A C G L M', plus: '' },
      { name: 'Kalbsbutterschnitzel', note: 'Erdäpfelpüree, Natursaft und Röstzwiebel', price: '18,20', allergens: 'A C G M L', plus: '' },
      { name: 'Innsider Burger', note: '200g österreichisches Rindfleisch im hausgemachten Bun, BBQ Sauce, Cheddar, Bacon, Coleslaw und Süßkartoffelpommes', price: '18,40', allergens: 'A C G O', plus: '' },
      { name: 'Im Erdäpfelteig frittierte Blunznknödel', note: 'Sauerkraut und Safterl', price: '15,20', allergens: 'A C G M', plus: '' },
      { name: 'Pikantes rotes Gemüsecurry (vegan)', note: 'Biryanireis und Kokosmilch', price: '12,80', allergens: 'A E F L O', plus: 'mit Hühnerbrust + 6,00 · mit gegrilltem Fisch + 7,00' },
      { name: 'Rote Rübenknödel', note: 'Krensauce, fermentierter Grünkohl und Salat', price: '13,80', allergens: 'A C G H', plus: '' },
      { name: 'Feuriges Chili con Carne', note: 'Sauerrahm und hausgemachtes Fladenbrot', price: '12,50', allergens: 'A E G', plus: '' },
      { name: 'Kürbisrisotto', note: 'Babyspinat, Feta und Walnuß', price: '15,80', allergens: 'A G', plus: '' },
    ],
  },
  {
    // Der Salat steht nicht auf den Seiten der Speisekarte, sondern auf dem
    // Wochenblatt — dort erscheint er Woche für Woche unverändert, zuletzt
    // auf dem von KW 47. Wer die Karte abgleicht, sucht ihn also im
    // falschen Dokument und darf ihn nicht für ausgelistet halten.
    title: 'Salat',
    column: 1,
    items: [
      { name: 'Caesar Salad', note: 'Römersalat, Kirschtomaten, original Caesar Dressing und Weißbrotcroutons', price: '9,80', allergens: 'A C G D O', plus: 'mit gegrillter Hühnerbrust + 6,00 · mit gegrilltem Fisch + 7,00' },
    ],
  },
  {
    title: 'Desserts',
    column: 1,
    items: [
      { name: 'Innsider Kaiserschmarrn', note: 'Zwetschkenröster und hausgemachte Zwetschkeneis', price: '12,50', allergens: 'A C G', plus: '' },
      { name: 'Hausgemachter Kuchen oder Desserts', note: 'aus unserer Vitrine', price: '', allergens: '', plus: '' },
    ],
  },
]

export const menu = {
  chapter: 'Kapitel Vier',
  overline: 'Gaumenfreuden',
  headline: 'Eine Reise\nfür alle Sinne.',
  intro: 'Jedes Gericht wird mit höchster Präzision zubereitet und vereint Geschmack, Textur und Präsentation zu vollkommener Harmonie. Von den Vorspeisen bis zu den Desserts erzählt jeder Teller eine Geschichte.',
  galleryNote: 'Aus unserer Küche',
  cardLabel: 'Die Karte',
  // Echte Speisekarte 1:1 von den beiden Kartenseiten. Schreibweisen,
  // Reihenfolge, Preise und Allergene wie gedruckt — nichts ergänzt.
  //
  // `column` verteilt die Abteilungen auf die zwei Spalten der Karte. Das
  // geschieht bewusst von Hand: „Hauptspeisen" ist für sich länger als alles
  // Übrige zusammen, ein automatischer Umbruch ließe eine Spalte halb leer.
  sections,
  // Auf der gedruckten Karte steht die Limonade mittig und für sich — hier
  // bekommt sie denselben eigenen Auftritt. Name wörtlich wie gedruckt:
  // „Hausgemacht" als Überschrift war meine Zutat, nicht ihre.
  //
  // Hier steht nur, was auf dem aktuellen Blatt steht. Der rote Traubensaft
  // aus dem eigenen Weingarten war darauf und ist es nicht mehr — also ist er
  // auch hier weg. Ein Getränk, das es nicht gibt, ist schlimmer als keins.
  features: [
    {
      name: 'Selbstgemachte Limonade',
      note: 'Minze, Limette und Ingwer',
      size: '0,5 l',
      price: '5,30',
    },
  ],
  priceNote: 'Preise beinhalten die gesetzlichen Abgaben.',
  allergenLabel: 'Allergene',
  allergens: [
    ['A', 'Glutenhaltiges Getreide'],
    ['B', 'Krebstiere'],
    ['C', 'Eier'],
    ['D', 'Fisch'],
    ['E', 'Erdnuss'],
    ['F', 'Soja'],
    ['G', 'Milch oder Laktose'],
    ['H', 'Schalenfrüchte'],
    ['L', 'Sellerie'],
    ['M', 'Senf'],
    ['N', 'Sesam'],
    ['O', 'Sulfite'],
    ['P', 'Lupinen'],
    ['R', 'Weichtiere'],
  ],
  foot: 'Die vollständige, wechselnde Karte liegt an Ihrem Tisch bereit.',
} as const

/**
 * Die Wochenkarte (Mittagsteller).
 *
 * ACHTUNG — das hier wechselt jede Woche. Zeitraum, Suppe und die drei
 * Hauptspeisen müssen wöchentlich nachgezogen werden, sonst steht auf der
 * Website eine Woche, die vorbei ist.
 */
/** Ein Gericht auf der Speisekarte. `price`, `allergens` und `plus` dürfen leer sein. */
export interface MenuItem {
  name: string
  note: string
  price: string
  allergens: string
  plus: string
}

/** Eine Abteilung der Karte. `column` ist Satz, nicht Inhalt. */
export interface MenuSection {
  title: string
  column: 1 | 2
  items: readonly MenuItem[]
}

/**
 * Ein Gericht auf dem Aushang.
 *
 * `note` ist die Beilagenzeile und darf leer sein — manche Blätter haben
 * keine, dann stehen die Allergene direkt hinter dem Namen. Die Form steht
 * hier bewusst ausgeschrieben statt aus den Daten abgeleitet: sonst hält
 * TypeScript den Fall für unmöglich, sobald zufällig in allen hinterlegten
 * Wochen eine Beilage steht, und streicht die Darstellung dafür weg.
 */
export interface WeeklyDish {
  name: string
  note: string
  allergens: string
}

/**
 * Ein Aushang, so wie er auf der Seite steht.
 *
 * Ohne Zeitfenster: das brauchen nur die eigenen, der Reihe nach hinterlegten
 * Blätter. Kommt der Aushang aus der App, ist die App dafür zuständig, die
 * laufende Woche zu schicken — die Seite rechnet ihr nicht hinein.
 */
export interface WeeklyCard {
  period: string
  starter: WeeklyDish
  mains: readonly WeeklyDish[]
  /**
   * Zeit und Preis, falls dieser Aushang eigene mitbringt.
   *
   * Auf den Blättern des Hauses stehen seit Monaten dieselben — „Von 11:30
   * bis 15:00", „13,50" —, darum liegen sie als Vorgabe auf `weekly`. Eine
   * fremde Quelle schickt sie aber pro Woche mit, und wenn sie dort einmal
   * anders lauten, muss das auf der Seite ankommen und nicht an einer
   * Vorgabe hängen bleiben.
   */
  hours?: string
  price?: string
}

/** Ein eigenes Blatt: wie oben, plus das Fenster, in dem es gilt. */
export interface WeeklySheet extends WeeklyCard {
  /** YYYY-MM-DDTHH:MM, Wiener Zeit — ab dann hängt es. */
  from: string
  /** YYYY-MM-DD, Wiener Zeit — letzter Tag, an dem es gilt. */
  until: string
}

/**
 * Die Aushänge, zeitlich gestaffelt.
 *
 * Jeder trägt sein eigenes Fenster: `from` ist der Moment, ab dem er hängt
 * (Datum und Uhrzeit), `until` der letzte Tag, an dem er gilt. Es gewinnt
 * immer der jüngste Aushang, dessen `from` schon vorbei ist — so löst die
 * neue Woche die alte punktgenau ab, statt sie zu überschreiben.
 *
 * Der Wechsel liegt bewusst auf 15:00: bis dahin läuft der Mittagstisch,
 * und wer um halb zwei auf die Karte schaut, will wissen, was es heute
 * gibt, nicht was es nächste Woche geben wird.
 *
 * Passt keiner — Wochenende, oder die nächste Karte ist noch nicht da —
 * zeigt das Kapitel den Hinweis darüber statt veralteter Teller.
 *
 * Beide Zeiten werden in Wiener Zeit gelesen (lib/vienna.ts).
 */
const plan: readonly WeeklySheet[] = [
  {
    period: 'Montag 16. November bis Freitag 20. November',
    from: '2026-11-13T15:00',
    until: '2026-11-20',
    starter: { name: 'Lauchcremesuppe mit Croutons', note: '', allergens: 'G' },
    mains: [
      { name: 'Gebratene Hühnerbrust', note: 'Ratatouille und Trüffelpolenta', allergens: 'A G' },
      { name: '„Innsider Paela“', note: 'Tomate, Paprika, Knoblauch und Salat', allergens: 'A D G' },
      { name: 'Tagliatelle', note: 'Tomaten-Estragonsauce, Babyspinat und Parmesan', allergens: 'A C G' },
    ],
  },
  {
    period: 'Montag 23. November bis Freitag 27. November',
    from: '2026-11-20T15:00',
    until: '2026-11-27',
    starter: { name: 'Mais-Chilisuppe', note: '', allergens: 'G' },
    mains: [
      { name: 'Gebratenes Jungschweinkaree', note: 'Speckfisolen und Braterdäpfel', allergens: 'L' },
      { name: 'Gegrilltes Rotbarschfilet', note: 'Kohlrabigemüse und Kräuterreis', allergens: 'A D G' },
      { name: 'Gegrillte Melanzani', note: 'Feta, Currybulgur und Salat', allergens: 'A G O' },
    ],
  },
]

export const weekly = {
  label: 'Wochenkarte',
  title: 'Unsere Mittagsteller',
  periodPrefix: 'Für die Woche von',
  hours: 'Von 11:30 bis 15:00',
  price: '13,50',
  staleNote: 'Die Teller dieser Woche geben wir Ihnen gerne am Telefon bekannt.',
  staleCardCta: 'Zur ganzen Speisekarte',
  staleDrinksCta: 'Zu den Getränken',
  joiner: 'und',
  orLabel: 'oder',

  plan,

} as const

// ── Kapitel 5 — Bar (Top Drinks) — Originaltext ──────────────────────────────
export const bar = {
  chapter: 'Kapitel Fünf',
  overline: 'Bar · Top Drinks',
  headline: 'Jedes Glas\nist Teil des Erlebnisses.',
  intro: 'Unsere Bar bietet eine sorgfältig kuratierte Auswahl an österreichischen Weinen, internationalen Etiketten und handwerklich gebrauten Bieren – mit Leidenschaft und Hingabe gewählt.',
  drinks: [
    { name: 'Österreichische Weine', base: 'u. a. Brückner Blaufränkisch', mood: 'Regional & charaktervoll' },
    { name: 'Internationale Etiketten', base: 'Sorgfältig kuratiert', mood: 'Weltweit gewählt' },
    { name: 'Handwerkliche Biere', base: 'Golser vom Fass', mood: 'Frisch gezapft' },
    { name: 'Aperol Spritz', base: 'Der Sommer im Glas', mood: 'Frisch & belebend' },
  ],
} as const

// ── Kapitel 6 — Timeline — Originaltext (echte Jahreszahlen) ─────────────────
export const evening = {
  chapter: 'Kapitel Sechs',
  overline: 'Timeline',
  headline: 'Vom Traum\nzum Innsider.',
  intro: 'Ein Weg, der über Jahrzehnte hierher geführt hat.',
  timeline: [
    { time: '1961', title: 'Erste Schritte', body: 'Die Geburt von Alice Kern – der Beginn einer Reise, die eines Tages Leidenschaft für Design, Gastlichkeit und kulinarische Exzellenz vereinen sollte.' },
    { time: '2023', title: 'Eine Vision nimmt Gestalt an', body: 'Das historische Haus wurde mit einem Traum erworben: ein Ort, an dem Architektur, Design und erlesene Küche in vollkommener Harmonie zusammenfinden.' },
    { time: 'Aug 2024', title: 'Grand Opening', body: 'Das Innsider Restaurant öffnete offiziell seine Türen – die ersten Gäste wurden in einem außergewöhnlichen Ambiente willkommen geheißen.' },
    { time: 'Dez 2024', title: 'Erste Events', body: 'Das Innsider richtete seine ersten erfolgreichen Firmenevents aus – der Grundstein für viele unvergessliche Momente, die noch folgen sollten.' },
  ],
} as const

// ── Kapitel 7 — Location — „Erinnerungen, die bleiben" ───────────────────────
export const gallery = {
  chapter: 'Kapitel Sieben',
  overline: 'Unsere Location',
  headline: 'Einer der fotogensten\nOrte Wiens.',
  intro: 'Unser Interieur verbindet Eleganz mit modernem Design – ein Ambiente, das zugleich raffiniert und einladend wirkt. Warmes Licht, einzigartige Details und markante Akzente machen jede Ecke besonders.',
  frames: [
    { title: 'Der Empfang', story: 'Warmes Licht, das erste Willkommen.' },
    { title: 'Die lange Tafel', story: 'Für Abende, die zu Anlässen werden.' },
    { title: 'Die Bar', story: 'Messing, Glas und warmes Licht.' },
    { title: 'Die Ecke', story: 'Der Tisch, den man beim Namen kennt.' },
    { title: 'Details', story: 'Stein, Holz, Stoff – nichts dem Zufall überlassen.' },
    { title: 'Warmes Licht', story: 'Der fotogenste Winkel des Hauses.' },
  ],
} as const

// ── Kapitel 8 — Events — echt (seit Dez 2024 Firmenevents) ───────────────────
export const events = {
  chapter: 'Kapitel Acht',
  overline: 'Events',
  headline: 'Räume für\nbesondere Abende.',
  intro: 'Seit Dezember 2024 richtet das Innsider Firmenevents und private Feiern aus – der Grundstein für viele unvergessliche Momente.',
  cards: [
    { title: 'Firmenevents', body: 'Die ersten erfolgreichen Firmenevents fanden bereits statt – diskret, durchdacht und unvergesslich.' },
    { title: 'Private Feiern', body: 'Geburtstage, Jubiläen und besondere Anlässe im passenden Ambiente.' },
    { title: 'Der ganze Raum', body: 'Für Abende, die den ganzen Raum verdienen – ganz nach Ihren Vorstellungen.' },
  ],
  cta: 'Event anfragen',
  form: {
    send: 'Anfrage senden',
    placeholder: 'Worum geht es? Uhrzeit, Ablauf, Wünsche — alles, was uns hilft.',
    toNote: 'Geht an reservierung@innsider-restaurant.at',
    doneTitle: 'Ihre Anfrage ist fertig.',
    doneNote:
      'Wir haben sie an Ihr E-Mail-Programm übergeben — bitte dort noch absenden. Lieber direkt sprechen?',
  },
} as const

// ── Kapitel 9 — Reservieren ──────────────────────────────────────────────────
export const reservation = {
  chapter: 'Kapitel Neun',
  overline: 'Reservieren',
  headline: 'Ihr Tisch\nwartet.',
  sub: 'Wir freuen uns auf Sie — reservieren Sie Ihren Abend, den Rest übernehmen wir.',
  cta: 'Jetzt reservieren',
  fields: {
    name: 'Ihr Name',
    email: 'E-Mail',
    date: 'Wunschdatum',
    guests: 'Personen',
    occasion: 'Anlass (optional)',
  },
  reassurance: 'Wir antworten persönlich auf jede Anfrage.',
  // Genaue Öffnungszeiten liegen uns nicht vor → ehrlicher Hinweis statt Fantasie.
  hoursNote: 'Reservierungen gerne telefonisch oder per E-Mail.',
  // Weitere Wege zu reservieren — direkt, ohne Formular.
  direct: {
    heading: 'Lieber direkt?',
    note: 'Rufen Sie uns an oder schreiben Sie uns – wir sind persönlich für Sie da.',
    callCta: 'Anrufen',
    mailCta: 'Per E-Mail reservieren',
  },
} as const

// Echte Google-Bewertungen (21 Rezensionen).
export const testimonials = {
  overline: 'Gästestimmen',
  count: '21 Google-Bewertungen',
  items: [
    { text: 'Ein hervorragender Koch und überaus zuvorkommende, freundliche Mitarbeiterinnen im Service. Zu den Mittagsmenüs gibt es auch immer ausgezeichnete Suppen. Eine absolute Empfehlung!', author: 'Karin S.' },
    { text: 'Ein Lob an die Küche und das Service! Ausgezeichnetes Essen ist schon super, aber dass dieses noch mit Freundlichkeit serviert wird – brave!', author: 'Lukas P.' },
    { text: 'It’s always a delight to enjoy the ambiance and delicious dishes from the lunch menu, cooked with love and care. Ildiko always makes us feel welcome.', author: 'Bru Eb' },
  ],
} as const

export const footer = {
  line: 'Mehr als ein Restaurant – ein Ort zum Erleben und Erinnern.',
  credit: 'Innsider · Wurmbstraße 36, 1120 Wien · Von Alice Kern.',
  by: {
    prefix: 'Made by',
    name: 'BANDITA',
    suffix: 'Creative Agency',
    href: 'https://www.bandita.agency/de',
  },
} as const
