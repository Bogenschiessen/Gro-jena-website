export interface TournamentEvent {
  start: string;
  end: string;
  label: string;
  name: string;
  place?: string;
  desc: string;
  note?: string;
  tag?: string;
  highlight?: boolean;
  route?: RoutePath;
}

export type RoutePath =
  | '/'
  | '/einladung'
  | '/termine'
  | '/video'
  | '/links'
  | '/probetraining'
  | '/fuer-einsteiger'
  | '/turnier-anmeldung'
  | '/impressum'
  | '/datenschutz'
  | '/admin';

export const CLUB_INFO = {
  name: 'SG Eintracht Großjena e.V.',
  section: 'Sektion Bogensport',
  chairperson: 'Peter Cebulla',
  street: 'Dobichauer Straße 4',
  zipCity: '06618 Großjena',
  phone: '03445 203848',
  fax: '03445 201149',
  email: 'turnier-grossjena@gmx.de',
  privacyEmail: 'sgeintrachtgrossjena@kruemmling.com',
  registerCourt: 'Amtsgericht Stendal',
  registerNumber: 'VR45064',
  facebookUrl:
    'https://www.facebook.com/p/SG-Eintracht-Gro%C3%9FjenaBogenschie%C3%9Fen-100064533799287/?locale=de_DE',
  facebookVideoUrl: 'https://www.facebook.com/watch/?v=1789319067794214',
  facebookVideoEmbedUrl:
    'https://www.facebook.com/plugins/video.php?href=https%3A%2F%2Fwww.facebook.com%2Fwatch%2F%3Fv%3D1789319067794214&show_text=false&t=0',
  bssaCalendarUrl: 'https://www.bogensportbund-sachsenanhalt.de/terminkalender/',
  mzArticleUrl:
    'https://www.mz.de/lokal/naumburg/170-kopfiger-wanderzirkus-wie-grossjenaer-eine-mammutveranstaltung-im-wald-stemmen-4144031',
  tournamentVenue: {
    name: 'Armbanduhrgedenkstein',
    address: '5RM5+Q5, 06618 Naumburg (Saale)',
    query: 'Armbanduhrgedenkstein, 5RM5+Q5, 06618 Naumburg (Saale)',
    lat: 51.1846623,
    lng: 11.8104982,
    directionsUrl:
      'https://www.google.de/maps/dir//51.1846623,11.8104982/@51.184441,11.8091438,279m/data=!3m1!1e3',
  },
};

export interface TrainingLocation {
  id: 'winter' | 'summer';
  season: string;
  title: string;
  subtitle: string;
  time: string;
  lat: number;
  lng: number;
  mapsUrl: string;
}

export const TRAINING_LOCATIONS: TrainingLocation[] = [
  {
    id: 'winter',
    season: 'Kalte Jahreszeit (Winter)',
    title: 'Dobichauer Straße 4',
    subtitle: '06618 Großjena (unten im Ort)',
    time: '18:00 – 20:00 Uhr',
    lat: 51.191272,
    lng: 11.79513,
    mapsUrl: 'https://www.google.com/maps/dir/?api=1&destination=51.191272,11.795130',
  },
  {
    id: 'summer',
    season: 'Wärmere Jahreszeit (Sommer)',
    title: 'Sportplatz Großjena',
    subtitle: '06618 Großjena (oben am Sportplatz)',
    time: '18:00 – 20:00 Uhr',
    lat: 51.187641,
    lng: 11.796418,
    mapsUrl: 'https://www.google.com/maps/dir/?api=1&destination=51.187641,11.796418',
  },
];

export const ROUTE_TITLES: Record<RoutePath, string> = {
  '/': 'Großjenaer Bogenschützen – SG Eintracht Großjena e.V.',
  '/einladung': 'Einladung/Ausschreibung – Großjenaer Bogenschützen',
  '/termine': 'Termine – Großjenaer Bogenschützen',
  '/video': 'Presse & Video – Großjenaer Bogenschützen',
  '/links': 'Links – Großjenaer Bogenschützen',
  '/fuer-einsteiger': 'Für Einsteiger – Großjenaer Bogenschützen',
  '/probetraining': 'Probetraining – Großjenaer Bogenschützen',
  '/turnier-anmeldung': 'Turnier-Anmeldung – Großjenaer Bogenschützen',
  '/impressum': 'Impressum – Großjenaer Bogenschützen',
  '/datenschutz': 'Datenschutzerklärung – Großjenaer Bogenschützen',
  '/admin': 'Admin-Bereich – Großjenaer Bogenschützen',
};

export const NAV_ITEMS: { label: string; path: RoutePath; isCta?: boolean }[] = [
  { label: 'Startseite', path: '/' },
  { label: 'Einladung/Ausschreibung', path: '/einladung' },
  { label: 'Termine', path: '/termine' },
  { label: 'Presse & Video', path: '/video' },
  { label: 'Links', path: '/links' },
  { label: 'Für Einsteiger', path: '/fuer-einsteiger' },
  { label: 'Probetraining', path: '/probetraining', isCta: true },
];

export interface LinkCategory {
  id: 'bogensport' | 'vereine' | 'region';
  title: string;
  subtitle: string;
  links: { label: string; href: string; description: string }[];
}

export const LINK_CATEGORIES: LinkCategory[] = [
  {
    id: 'bogensport',
    title: 'Bogensport & Ausrüstung',
    subtitle: 'Fachhändler, Hersteller und Informationsseiten rund ums 3D-Bogenschießen.',
    links: [
      {
        label: 'www.bogencenter.de',
        href: 'http://www.bogencenter.de/',
        description: 'Fachhändler für Bögen, Pfeile und Bogensport-Zubehör.',
      },
      {
        label: 'Redneckpoint – bogenland-online.de',
        href: 'https://bogenland-online.de',
        description: 'Bogensport-Shop mit Schwerpunkt auf Compoundbögen und Zubehör.',
      },
      {
        label: 'www.german-kinetics.com',
        href: 'http://www.german-kinetics.com/',
        description: 'Hersteller von Jagdspitzen und präzisen Pfeilkomponenten.',
      },
      {
        label: 'www.3d-jagd.de',
        href: 'http://www.3d-jagd.de/',
        description: 'Portal und Informationen rund um 3D-Bogenschießen und Bogenjagd.',
      },
    ],
  },
  {
    id: 'vereine',
    title: 'Vereine & Region',
    subtitle: 'Nachbarvereine aus Großjena und befreundete Schützen.',
    links: [
      {
        label: 'www.GKV-im-web.de',
        href: 'http://www.gkv-im-web.de/',
        description: 'Karnevalsverein Großjena e.V. (GKV) aus unserer Heimatregion.',
      },
      {
        label: 'Grossjenaer Fanfarenzug',
        href: 'http://www.grossjenaerfanfarenzug.de.tl/',
        description: 'Traditioneller Fanfarenzug aus Großjena im Unstruttal.',
      },
      {
        label: 'www.armbrust-haselgrund.de',
        href: 'http://www.armbrust-haselgrund.de/',
        description: 'Befreundete Schützengilde Haselgrund – Armbrust- und Bogensport.',
      },
    ],
  },
  {
    id: 'region',
    title: 'Weitere Partner vor Ort',
    subtitle: 'Lokale Kontakte und Betriebe aus Großjena.',
    links: [
      {
        label: 'www.guenther-usohn.de',
        href: 'http://www.guenther-u-sohn.de',
        description: 'Autolackiererei und Kfz-Fachbetrieb in Großjena (Dobichauer Straße 4).',
      },
    ],
  },
];

export const SPONSORS = [
  {
    name: 'Weingut Deckert',
    fullName: 'Weingut Deckert',
    description: 'Regionaler Unterstützer aus dem Weinbaugebiet Saale-Unstrut.',
    href: 'https://www.weingut-deckert.de',
  },
  {
    name: 'Autolackiererei Günther und Co',
    fullName: 'Autolackiererei Günther und Co',
    description: 'Autolackiererei und Fachbetrieb direkt vor Ort in Großjena.',
    href: 'https://www.facebook.com/AutolackierereiWolfgangGuntherCoGmbh/?locale=de_DE',
  },
  {
    name: 'Redneckpoint Bogensport',
    fullName: 'Redneckpoint – Bogensport & Compound Spezialist',
    description: 'Spezialist für Bogensport-Ausrüstung, Pfeile und Compoundbögen.',
    href: 'https://bogenland-online.de',
  },
];

// Quelle: Terminkalender des Bogensportbunds Sachsen-Anhalt (bogensportbund-sachsenanhalt.de/terminkalender/)
export const TERMINE_DATA: TournamentEvent[] = [
  {
    start: '2027-02-06',
    end: '2027-02-07',
    label: '06.–07.02.2027',
    name: 'Landesmeisterschaft Hallenrunde des BSSA',
    place: 'Bördeland (OT Eggersdorf)',
    desc: 'Landesmeisterschaft Hallenrunde in Bördeland. Meldeschluss: 14.01.2027.',
  },
  {
    start: '2027-02-12',
    end: '2027-02-14',
    label: '12.–14.02.2027',
    name: '1. Offene Deutsche Hallenmeisterschaft des BSSA',
    place: 'Wernigerode',
    desc: 'Offene Deutsche Hallenmeisterschaft in Wernigerode. Meldeschluss: 22.01.2027.',
  },
  {
    start: '2027-02-20',
    end: '2027-02-20',
    label: '20.02.2027',
    name: '17. 3D-Winter-Bode-Pokal',
    place: '',
    desc: '17. 3D-Winter-Bode-Pokal, Ausrichter: Gröninger Schützenverein e.V. Meldeschluss: 01.02.2027.',
  },
  {
    start: '2027-02-27',
    end: '2027-02-27',
    label: '27.02.2027',
    name: '3. Traditionelles Winterturnier',
    place: 'Roda',
    desc: '3. Traditionelles Winterturnier in Roda.',
  },
  {
    start: '2027-04-03',
    end: '2027-04-03',
    label: '03.04.2027',
    name: '3. Pfeilschupserturnier',
    place: 'Schneidlingen',
    desc: '3. Pfeilschupserturnier in Schneidlingen.',
  },
  {
    start: '2027-04-10',
    end: '2027-04-11',
    label: '10.–11.04.2027',
    name: 'Landesmeisterschaft Feldbogen des BSSA',
    place: 'Großjena',
    desc: 'Landesmeisterschaft Feldbogen, ausgerichtet von uns in Großjena. Termin wurde verlegt, weitere Informationen folgen.',
    tag: 'Bei uns',
  },
  {
    start: '2027-04-17',
    end: '2027-04-17',
    label: '17.04.2027',
    name: '6. Bornstedter Burgturnier',
    place: '',
    desc: '6. Bornstedter Burgturnier, Ausrichter: Bornstedter Bogenschützen.',
  },
  {
    start: '2027-05-01',
    end: '2027-05-31',
    label: 'Mai 2027',
    name: 'Landesmeisterschaft 3D-Runde des BSSA',
    place: '',
    desc: 'Landesmeisterschaft 3D-Runde. Termin in Abstimmung, Ausschreibung folgt.',
    note: 'Termin in Abstimmung',
  },
  {
    start: '2027-05-29',
    end: '2027-05-29',
    label: '29.05.2027',
    name: '20. Hobusch-Wanderpokal',
    place: 'Dessau',
    desc: '20. Hobusch-Wanderpokal auf dem Sportgelände des BSC Dessau e.V. Ausschreibung folgt.',
  },
  {
    start: '2027-06-05',
    end: '2027-06-05',
    label: '05.06.2027',
    name: 'Jubiläumsturnier 30 Jahre BSV Merkwitz',
    place: 'Merkwitz',
    desc: 'Jubiläumsturnier 30 Jahre BSV Merkwitz 1997 e.V. auf dem Bogenplatz Merkwitz. Ausschreibung folgt.',
  },
  {
    start: '2027-06-26',
    end: '2027-06-27',
    label: '26.–27.06.2027',
    name: '1. Offene Deutsche Meisterschaft 3D des BSSA',
    place: 'Konradsburg / Falkenstein (Harz)',
    desc: '1. Offene Deutsche Meisterschaft 3D in Konradsburg / Falkenstein (Harz).',
  },
  {
    start: '2027-07-03',
    end: '2027-07-03',
    label: '03.07.2027',
    name: 'Landesmeisterschaft 144er-Runde des BSSA',
    place: 'Stötterlingen',
    desc: 'Landesmeisterschaft 144er-Runde in Stötterlingen. Weitere Informationen folgen.',
  },
  {
    start: '2027-07-10',
    end: '2027-07-13',
    label: '10.–13.07.2027',
    name: 'Archery Camp UHC Elster',
    place: 'Freizeitpark Elster',
    desc: 'Archery Camp im Freizeitpark Elster.',
  },
  {
    start: '2027-09-11',
    end: '2027-09-11',
    label: '11.09.2027',
    name: 'Landesmeisterschaft Short Metric des BSSA',
    place: 'Merkwitz',
    desc: 'Landesmeisterschaft Short Metric auf dem Bogenplatz Merkwitz. Weitere Informationen folgen.',
  },
  {
    start: '2027-09-25',
    end: '2027-09-25',
    label: '25.09.2027',
    name: 'FuFuLiTu LED-Turnier',
    place: 'Dessau',
    desc: 'FuFuLiTu LED-Turnier auf dem Sportgelände des BSC Dessau e.V. Ausschreibung folgt.',
  },
  {
    start: '2027-11-06',
    end: '2027-11-06',
    label: '06.11.2027',
    name: '3D Bogenjagd-Turnier',
    place: 'Großjena',
    desc: 'Unser eigenes 3D Bogenjagd-Turnier in Großjena (unter Vorbehalt).',
    note: 'unter Vorbehalt',
    tag: 'Bei uns',
    highlight: true,
    route: '/einladung',
  },
];

export function isEventPast(event: TournamentEvent, now = new Date()): boolean {
  const today = new Date(now);
  today.setHours(0, 0, 0, 0);
  return new Date(`${event.end}T23:59:59`) < today;
}

export function getUpcomingEvents(limit = 3): TournamentEvent[] {
  const now = new Date();
  return TERMINE_DATA.filter((event) => !isEventPast(event, now))
    .sort((a, b) => new Date(a.start).getTime() - new Date(b.start).getTime())
    .slice(0, limit);
}
