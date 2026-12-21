import { useState } from 'react';
import { ChevronDown, Crosshair, Users } from 'lucide-react';
import type { RoutePath } from '../data/clubData';
import { Eyebrow, Reveal } from './Primitives';

const BOW_CLASSES = [
  {
    name: 'Langbogen',
    tag: 'Traditionell',
    desc: 'Klassischer, langgestreckter Bogen ohne Visier und Stabilisatoren. Die Sehne liegt im aufgespannten Zustand nur an den Enden an – geschossen wird rein instinktiv.',
  },
  {
    name: 'Recurve blank',
    tag: 'Ohne Visier',
    desc: 'Bogen mit nach vorn gebogenen Wurfarmenden, geschossen ohne Visier, Peep oder Release. Ideal für instinktives Schießen und Einsteiger.',
  },
  {
    name: 'Recurve Visier',
    tag: 'Olympisch',
    desc: 'Klassischer Recurvebogen mit Visier und optionalen Stabilisatoren. Die bekannte Disziplin aus den Olympischen Spielen.',
  },
  {
    name: 'Compound',
    tag: 'Mit Visier & Rollen',
    desc: 'Moderner Bogen mit Umlenkrollen (Cams), Visier und meist mechanischem Release. Die Rollen erleichtern das Halten im Vollauszug und ermöglichen hohe Präzision.',
  },
  {
    name: 'Compound blank',
    tag: 'Rollen, ohne Visier',
    desc: 'Compoundbogen ohne Visier und ohne elektronische oder optische Zielhilfen – verbindet moderne Bogentechnik mit dem traditionellen Gefühl beim Zielen.',
  },
];

const AGE_CLASSES = [
  {
    code: 'U12',
    label: 'Kinder bis unter 12 Jahre',
    desc: 'Eigene Wertung für unsere jüngsten Schützen – getrennt in männlich und weiblich.',
  },
  {
    code: 'U18',
    label: 'Jugend bis unter 18 Jahre',
    desc: 'Nachwuchsklasse für Jugendliche bis unter 18 Jahren – getrennt in männlich und weiblich.',
  },
  {
    code: 'Erwachsene',
    label: 'Ab 18 Jahren',
    desc: 'Allgemeine Klasse für alle volljährigen Schützinnen und Schützen – getrennt in männlich und weiblich.',
  },
];

const FAQ_ITEMS: { q: string; a: string; cta?: { label: string; path: RoutePath } }[] = [
  {
    q: 'Brauche ich eine eigene Ausrüstung für das Probetraining?',
    a: 'Nein, für den ersten Einstieg musst du keinen eigenen Bogen mitbringen. Melde dich einfach unverbindlich über unser Formular an – alles Weitere zur Ausrüstung klären wir direkt mit dir vorab. Bitte trag bequeme, eher eng anliegende Kleidung und festes Schuhwerk.',
    cta: { label: 'Zum Probetraining', path: '/probetraining' },
  },
  {
    q: 'Ab welchem Alter kann man mitmachen?',
    a: 'Wir bieten sowohl Kinder- als auch Erwachsenentraining an. Bei unserem eigenen 3D Bogenjagd-Turnier starten die Klassen U12 (unter 12 Jahren), U18 (unter 18 Jahren) und Erwachsene.',
  },
  {
    q: 'Wo und wann findet das Training statt?',
    a: 'In der kalten Jahreszeit trainieren wir unten in Großjena (Dobichauer Straße 4), in der wärmeren Jahreszeit oben auf dem Sportplatz in Großjena – jeweils von 18:00 bis 20:00 Uhr. Die genauen Routenlinks findest du auf der Startseite und unter Probetraining.',
    cta: { label: 'Trainingsorte ansehen', path: '/probetraining' },
  },
  {
    q: 'Was ist der Unterschied zwischen Scheiben- und 3D-Bogenschießen?',
    a: 'Beim klassischen Scheibenschießen schießt man auf bekannte Entfernungen auf runde Zielauflagen. Beim 3D-Bogenschießen führt ein Parcours durch Feld und Wald, und es wird auf lebensgroße Tierattrappen aus Schaumstoff geschossen – die Entfernungen sind dabei meist unbekannt und werden selbst geschätzt.',
  },
  {
    q: 'Wie läuft der Einstieg ab und was kostet eine Mitgliedschaft?',
    a: 'Am besten startest du mit einem unverbindlichen Probetraining. Alle Infos zu Trainingsablauf, Mitgliedschaft und Vereinsbeiträgen besprechen wir anschließend persönlich vor Ort – schreib uns einfach über das Anfrageformular.',
  },
  {
    q: 'Wie komme ich ohne eigenes Auto zu Auswärtsturnieren?',
    a: 'Zu den meisten Turnieren bilden wir Fahrgemeinschaften, sodass jeder mitfahren kann – auch ohne eigenes Auto oder Führerschein. Sprich uns dazu einfach beim Training oder per E-Mail an.',
  },
];

export function ClassesOverview({ compact = false }: { compact?: boolean }) {
  return (
    <div className={compact ? '' : ''}>
      <Reveal>
        <div className="mb-8 max-w-[680px]">
          <Eyebrow>Übersicht</Eyebrow>
          <h2
            className={`mt-4 font-display font-semibold text-ink ${
              compact ? 'text-[clamp(24px,3vw,32px)]' : 'text-[clamp(30px,4vw,44px)]'
            }`}
          >
            Bogenklassen &amp; Altersklassen
          </h2>
          <p className="mt-3 text-[15.5px] leading-relaxed text-ink-soft">
            Bei unserem 3D Bogenjagd-Turnier in Großjena unterscheiden wir nach diesen fünf
            Bogenklassen und drei Altersklassen – jeweils getrennt gewertet nach männlich und
            weiblich.
          </p>
        </div>
      </Reveal>

      <Reveal>
        <h3 className="mb-4 flex items-center gap-2 font-body text-[13px] font-bold uppercase tracking-[0.12em] text-leather">
          <Crosshair className="h-4 w-4 shrink-0" />
          Bogenklassen
        </h3>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {BOW_CLASSES.map((item) => (
            <div
              key={item.name}
              className="flex flex-col rounded-[3px] border border-ink/10 bg-white p-5"
            >
              <div className="mb-2 flex items-baseline justify-between gap-3">
                <h4 className="font-display text-[19px] font-semibold text-ink">{item.name}</h4>
                <span className="shrink-0 text-[11px] font-semibold uppercase tracking-[0.08em] text-teal">
                  {item.tag}
                </span>
              </div>
              <p className="text-[14px] leading-relaxed text-ink-soft">{item.desc}</p>
            </div>
          ))}
        </div>
      </Reveal>

      <Reveal className="mt-9">
        <h3 className="mb-4 flex items-center gap-2 font-body text-[13px] font-bold uppercase tracking-[0.12em] text-leather">
          <Users className="h-4 w-4 shrink-0" />
          Altersklassen
        </h3>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {AGE_CLASSES.map((age) => (
            <div
              key={age.code}
              className="rounded-[3px] border-l-[3px] border-teal bg-white px-5 py-4 shadow-[0_1px_0_rgba(30,30,30,0.06)]"
            >
              <div className="flex items-baseline gap-2.5">
                <span className="font-display text-[20px] font-semibold text-ink">{age.code}</span>
                <span className="text-[12.5px] font-semibold text-leather">{age.label}</span>
              </div>
              <p className="mt-1.5 text-[14px] leading-relaxed text-ink-soft">{age.desc}</p>
            </div>
          ))}
        </div>
      </Reveal>
    </div>
  );
}

export function BeginnerFaq({
  onNavigate,
  compact = false,
}: {
  onNavigate: (path: RoutePath) => void;
  compact?: boolean;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="max-w-[820px]">
      <Reveal>
        <div className="mb-8">
          <Eyebrow>Einstieg</Eyebrow>
          <h2
            className={`mt-4 font-display font-semibold text-ink ${
              compact ? 'text-[clamp(24px,3vw,32px)]' : 'text-[clamp(30px,4vw,44px)]'
            }`}
          >
            Häufige Fragen für Einsteiger
          </h2>
          <p className="mt-3 text-[15.5px] leading-relaxed text-ink-soft">
            Die wichtigsten Antworten rund um das erste Probetraining, Ausrüstung und unsere
            Turniere.
          </p>
        </div>
      </Reveal>

      <Reveal>
        <div className="divide-y divide-ink/[0.12] border-y border-ink/[0.12]">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.q}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-left transition-colors hover:text-teal"
                >
                  <span className="font-display text-[18px] font-semibold leading-snug text-ink sm:text-[19px]">
                    {item.q}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-teal transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="pb-5 pr-6 text-[15px] leading-relaxed text-ink-soft">
                    <p>{item.a}</p>
                    {item.cta && (
                      <a
                        href={`#${item.cta.path}`}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(item.cta!.path);
                        }}
                        className="mt-3 inline-block text-[14px] font-semibold text-teal underline underline-offset-4 transition-colors hover:text-leather"
                      >
                        {item.cta.label}
                      </a>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </Reveal>
    </div>
  );
}
