import { CLUB_INFO, type RoutePath } from '../data/clubData';
import { Eyebrow, PageHero, Reveal, RingMark } from '../components/Primitives';
import { TournamentMapCard } from '../components/TournamentMapCard';

export function EinladungPage({ onNavigate }: { onNavigate: (path: RoutePath) => void }) {
  return (
    <main>
      <PageHero
        breadcrumb="Einladung/Ausschreibung"
        title="Einladung & Ausschreibung"
        onNavigate={onNavigate}
      />

      <section className="py-[72px] md:py-[108px]">
        <div className="mx-auto max-w-[1180px] px-5 md:px-8">
          <Reveal className="max-w-[760px]">
            <Eyebrow>3D Bogenjagd-Turnier 2027</Eyebrow>
            <h2 className="mt-4 mb-4 font-display text-[24px] font-semibold text-ink">
              Einladung zum Turnier in Großjena
            </h2>
            <p className="text-ink-soft">
              Die offizielle Einladung und Ausschreibung zu unserem 3D&nbsp;Bogenjagd-Turnier am
              06.11.2027 in Großjena (unter Vorbehalt) stellen wir hier als PDF zum Download bereit,
              sobald sie vorliegt. Sie enthält alle Angaben zu Startzeiten, Parcours, Startgeldern
              und Anmeldung.
            </p>
          </Reveal>

          <Reveal className="mt-8 space-y-4">
            <div className="flex max-w-[560px] flex-col items-start gap-5 rounded-[3px] border border-ink/10 bg-white px-[30px] py-7 sm:flex-row sm:items-center">
              <RingMark size="lg" className="text-leather" />
              <div className="flex-1">
                <h3 className="mb-1 font-display text-[18px] font-semibold text-ink">
                  Einladung 2027 (PDF)
                </h3>
                <p className="text-[13.5px] text-ink-soft">
                  Ausschreibung zum 3D Bogenjagd-Turnier in Großjena – folgt, sobald verfügbar.
                </p>
              </div>
              <span className="inline-flex cursor-not-allowed items-center rounded-[3px] bg-ink px-5 py-3 text-[14px] font-semibold text-sand">
                Folgt in Kürze
              </span>
            </div>

            <div className="flex max-w-[560px] flex-col items-start gap-5 rounded-[3px] border border-ink/10 bg-white px-[30px] py-7 opacity-75 sm:flex-row sm:items-center">
              <RingMark size="lg" className="text-teal" />
              <div className="flex-1">
                <h3 className="mb-1 font-display text-[18px] font-semibold text-ink">
                  Ergebnisse 2027 (PDF)
                </h3>
                <p className="text-[13.5px] text-ink-soft">
                  Steht nach dem Turnier am 06.11.2027 hier zum Download bereit.
                </p>
              </div>
              <span className="inline-flex cursor-not-allowed items-center rounded-[3px] bg-ink px-5 py-3 text-[14px] font-semibold text-sand sm:whitespace-nowrap">
                Nach dem Turnier verfügbar
              </span>
            </div>
          </Reveal>

          <Reveal className="mt-10">
            <div className="flex flex-wrap items-center justify-between gap-8 rounded-[3px] border border-tan/40 bg-gradient-to-br from-teal/[0.14] to-tan/[0.14] p-8 md:p-12">
              <div>
                <Eyebrow>Jetzt anmelden</Eyebrow>
                <h3 className="mt-3.5 font-display text-[26px] font-semibold text-ink">
                  Zur Turnier-Anmeldung
                </h3>
                <p className="mt-2 max-w-[46ch] text-ink-soft">
                  Name, Altersklasse und Bogenklasse angeben – in wenigen Minuten erledigt. Der
                  Anmeldeschluss wird noch bekanntgegeben.
                </p>
              </div>
              <a
                href="#/turnier-anmeldung"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/turnier-anmeldung');
                }}
                className="inline-flex items-center gap-2.5 rounded-[3px] bg-leather px-[26px] py-3.5 text-[14.5px] font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-leather-light"
              >
                Zum Turnier anmelden
              </a>
            </div>
          </Reveal>

          <Reveal className="mt-10">
            <TournamentMapCard onNavigate={onNavigate} />
          </Reveal>

          <Reveal className="mt-10 max-w-[640px]">
            <div className="border-l-[3px] border-leather bg-sand-2 px-6 py-5 text-[14.5px] text-ink-soft">
              Fragen zur Anmeldung oder zum Turnierablauf beantworten wir gerne telefonisch unter{' '}
              {CLUB_INFO.phone} oder per E-Mail an{' '}
              <a
                href={`mailto:${CLUB_INFO.email}`}
                className="text-teal underline underline-offset-2 hover:text-leather"
              >
                {CLUB_INFO.email}
              </a>
              .
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
