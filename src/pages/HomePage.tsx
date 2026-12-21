import { ArrowRight, Clock, MapPin, Snowflake, Sun } from 'lucide-react';
import {
  CLUB_INFO,
  getUpcomingEvents,
  SPONSORS,
  TRAINING_LOCATIONS,
  type RoutePath,
} from '../data/clubData';
import { CarpoolNote, Eyebrow, Reveal, RingMark } from '../components/Primitives';

export function HomePage({ onNavigate }: { onNavigate: (path: RoutePath) => void }) {
  const upcoming = getUpcomingEvents(3);

  return (
    <main>
      {/* Hero */}
      <section className="relative bg-ink pt-[84px]">
        <div className="relative w-full aspect-[5.2/1] overflow-hidden bg-[#172821]">
          <img
            src="/hero-bogenschuetzen.jpg"
            alt="SG Eintracht Großjena e.V. Bogenschützen Banner"
            className="h-full w-full object-contain object-center"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-ink/90" />
        </div>

        <div className="mx-auto w-full max-w-[1180px] px-5 pb-[72px] pt-10 text-sand md:px-8 md:pt-14">
          <Eyebrow light>
            {CLUB_INFO.name} &middot; {CLUB_INFO.section}
          </Eyebrow>
          <h1 className="mt-4 max-w-[16ch] font-display text-[clamp(36px,5.6vw,68px)] font-semibold leading-[1.08] text-white">
            Großjenaer
            <br />
            <em className="italic text-tan">Bogenschützen</em>
          </h1>
          <p className="mt-5 max-w-[52ch] text-[17.5px] leading-relaxed text-sand-2">
            Turniere, Training und Gemeinschaft rund ums Bogenschießen – mitten im Unstruttal. Ob
            Blank-, Lang-, Jagd-, Recurve- oder Compoundbogen: Bei uns ist jeder Schütze willkommen.
          </p>
          <div className="mt-8 flex flex-wrap gap-3.5">
            <a
              href="#/probetraining"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/probetraining');
              }}
              className="inline-flex items-center gap-2.5 rounded-[3px] bg-leather px-[26px] py-3.5 text-[14.5px] font-semibold tracking-[0.02em] text-white transition-all hover:-translate-y-0.5 hover:bg-leather-light"
            >
              Probetraining vereinbaren
            </a>
          </div>
        </div>
      </section>

      {/* Der Sport */}
      <section className="py-[72px] md:py-[108px]" id="sport">
        <div className="mx-auto max-w-[1180px] px-5 md:px-8">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
            <Reveal>
              <Eyebrow>Der Sport</Eyebrow>
              <h2 className="mt-4 font-display text-[clamp(30px,4vw,44px)] font-semibold text-ink">
                Was ist Bogensport?
              </h2>
              <p className="mt-5 max-w-[60ch] text-[19px] leading-relaxed text-ink-soft">
                Bogenschießen zählt zu den ältesten Sportarten der Welt und ist seit den
                1970er-Jahren fester Bestandteil der Olympischen Spiele. Neben der klassischen
                Scheibendisziplin hat sich besonders das 3D-Bogenschießen zu einer der beliebtesten
                Turnierformen entwickelt: Auf naturnahen Parcours durch Feld und Wald wird auf
                lebensgroße Tierattrappen geschossen – die Entfernungen sind dabei meist unbekannt
                und müssen selbst geschätzt werden.
              </p>
              <p className="mt-3.5 max-w-[60ch] text-[19px] leading-relaxed text-ink-soft">
                Genau das lieben wir: Viele unserer Turnierfahrten führen uns zu Wettbewerben, bei
                denen ein ganzer Waldparcours eine Jagdsituation nachstellt und ausschließlich auf
                3D-Tiere geschossen wird – konzentriert, naturnah und mit jeder Menge
                Gemeinschaftsgefühl.
              </p>
              <a
                href="#/fuer-einsteiger"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/fuer-einsteiger');
                }}
                className="mt-5 inline-flex items-center gap-2 text-[14.5px] font-semibold text-teal underline underline-offset-4 transition-colors hover:text-leather"
              >
                Neu beim Bogenschießen? Häufige Fragen &amp; Bogenklassen
                <ArrowRight className="h-4 w-4" />
              </a>
            </Reveal>

            <Reveal>
              <div className="border-t border-ink/[0.12]">
                <div className="flex gap-5 border-b border-ink/[0.12] py-[22px]">
                  <RingMark className="mt-1 text-teal" />
                  <div>
                    <h4 className="mb-1 text-[16px] font-semibold text-ink">
                      3D-Bogenschießen im Feld &amp; Wald
                    </h4>
                    <p className="text-[14.5px] text-ink-soft">
                      Turniere auf naturnahen Parcours mit Tierattrappen in unterschiedlichen, meist
                      unbekannten Entfernungen.
                    </p>
                  </div>
                </div>
                <div className="flex gap-5 border-b border-ink/[0.12] py-[22px]">
                  <RingMark className="mt-1 text-teal" />
                  <div>
                    <h4 className="mb-1 text-[16px] font-semibold text-ink">
                      Eigenes Turnier in Großjena
                    </h4>
                    <p className="text-[14.5px] text-ink-soft">
                      Jährliches 3D Bogenjagd-Turnier – ausgerichtet von unserer Sektion, mitten im
                      Unstruttal.
                    </p>
                  </div>
                </div>
                <div className="flex gap-5 border-b border-ink/[0.12] py-[22px]">
                  <RingMark className="mt-1 text-teal" />
                  <div>
                    <h4 className="mb-1 text-[16px] font-semibold text-ink">
                      Überregional vernetzt
                    </h4>
                    <p className="text-[14.5px] text-ink-soft">
                      Wir nehmen an Landesmeisterschaften und Turnieren im gesamten mitteldeutschen
                      Raum teil.
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Trainingszeiten & Orte */}
      <section className="border-y border-ink/[0.08] bg-sand-2 py-[72px] md:py-[88px]" id="trainingszeiten">
        <div className="mx-auto max-w-[1180px] px-5 md:px-8">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div className="max-w-[620px]">
                <Eyebrow>Training</Eyebrow>
                <h2 className="mt-4 font-display text-[clamp(30px,4vw,44px)] font-semibold text-ink">
                  Trainingszeiten &amp; Orte
                </h2>
                <p className="mt-3 text-[16.5px] leading-relaxed text-ink-soft">
                  Erwachsenen- und Kindertraining finden je nach Jahreszeit an zwei Standorten in
                  Großjena statt – beide jeweils von 18:00 bis 20:00 Uhr.
                </p>
              </div>
              <a
                href="#/probetraining"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/probetraining');
                }}
                className="inline-flex items-center gap-2 rounded-[3px] border border-teal px-5 py-3 text-[14px] font-semibold text-teal transition-colors hover:bg-teal hover:text-white"
              >
                Probetraining anfragen
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </Reveal>

          <Reveal className="mt-9">
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {TRAINING_LOCATIONS.map((loc) => {
                const Icon = loc.id === 'winter' ? Snowflake : Sun;
                const accentClass = loc.id === 'winter' ? 'text-teal' : 'text-leather';
                return (
                  <div
                    key={loc.id}
                    className="rounded-[3px] border border-ink/10 bg-white p-6 md:p-7"
                  >
                    <div className={`mb-3 flex items-center gap-2.5 ${accentClass}`}>
                      <Icon className="h-5 w-5 shrink-0" />
                      <span className="text-[12.5px] font-bold uppercase tracking-[0.12em]">
                        {loc.season}
                      </span>
                    </div>
                    <h3 className="font-display text-[21px] font-semibold text-ink">
                      {loc.title}
                    </h3>
                    <p className="mt-1 text-[14.5px] text-ink-soft">{loc.subtitle}</p>
                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-ink/[0.08] pt-4 text-[14px]">
                      <span className="inline-flex items-center gap-1.5 font-semibold text-ink">
                        <Clock className="h-4 w-4 text-leather" />
                        {loc.time}
                      </span>
                      <a
                        href={loc.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-semibold text-teal underline underline-offset-4 transition-colors hover:text-leather"
                      >
                        <MapPin className="h-4 w-4" />
                        Route planen
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Anmeldung 2027 */}
      <section className="bg-teal py-[72px] text-sand md:py-[108px]" id="turnier-anmeldung">
        <div className="mx-auto max-w-[1180px] px-5 md:px-8">
          <Reveal>
            <div className="flex flex-wrap items-center justify-between gap-8 rounded-[3px] border border-tan/35 bg-gradient-to-br from-tan/[0.14] to-teal/[0.14] p-8 backdrop-blur-sm md:p-12">
              <div>
                <Eyebrow light>Anmeldung 2027</Eyebrow>
                <h3 className="mt-3.5 font-display text-[26px] font-semibold text-white">
                  3D Bogenjagd-Turnier in Großjena
                </h3>
                <p className="mt-2.5 max-w-[46ch] text-sand-2">
                  Melde dich mit Name, Altersklasse und Bogenklasse für unser Turnier am 06.11.2027
                  (unter Vorbehalt) an – ganz einfach über unser Anmeldeformular. Der
                  Anmeldeschluss wird noch bekanntgegeben.
                </p>
              </div>
              <a
                href="#/turnier-anmeldung"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/turnier-anmeldung');
                }}
                className="inline-flex items-center gap-2.5 rounded-[3px] bg-leather px-[26px] py-3.5 text-[14.5px] font-semibold tracking-[0.02em] text-white transition-all hover:-translate-y-0.5 hover:bg-leather-light"
              >
                Zum Turnier anmelden
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Die nächsten Termine */}
      <section className="py-[72px] md:py-[108px]" id="termine-teaser">
        <div className="mx-auto max-w-[1180px] px-5 md:px-8">
          <Reveal>
            <div className="mb-6 max-w-[640px]">
              <Eyebrow>Turnierkalender</Eyebrow>
              <h2 className="mt-4 font-display text-[clamp(30px,4vw,44px)] font-semibold text-ink">
                Die nächsten Termine
              </h2>
            </div>
          </Reveal>

          <Reveal>
            <CarpoolNote />
          </Reveal>

          <Reveal className="mt-8">
            {upcoming.length === 0 ? (
              <p className="max-w-[58ch] text-ink-soft">
                Hier erfahrt ihr, zu welchen Turnieren wir fahren. Diese werden bald hier
                eingetragen.
              </p>
            ) : (
              <div className="grid grid-cols-1 gap-[22px] md:grid-cols-2 lg:grid-cols-3">
                {upcoming.map((event) => {
                  const cardClass = `block rounded-[3px] border p-[26px_24px] transition-all hover:-translate-y-1 hover:shadow-[0_24px_40px_-22px_rgba(30,30,30,0.28)] ${
                    event.highlight
                      ? 'border-leather/30 bg-tan/[0.28] hover:bg-tan/50'
                      : 'border-ink/[0.08] bg-white hover:border-teal/30'
                  }`;

                  const inner = (
                    <>
                      <div className="mb-4 flex flex-wrap items-center gap-2">
                        <span className="inline-block rounded-full bg-teal/[0.09] px-3 py-1.5 font-body text-[13px] font-bold tracking-[0.06em] text-teal">
                          {event.label}
                        </span>
                        {event.tag && (
                          <span className="whitespace-nowrap rounded-full border border-leather/40 px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.08em] text-leather">
                            {event.tag}
                          </span>
                        )}
                      </div>
                      <h3 className="mb-2 font-display text-[19px] font-semibold text-ink">
                        {event.name}
                      </h3>
                      <p className="text-[14.5px] text-ink-soft">{event.desc}</p>
                    </>
                  );

                  if (event.route) {
                    return (
                      <a
                        key={`${event.start}-${event.name}`}
                        href={`#${event.route}`}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(event.route!);
                        }}
                        className={cardClass}
                      >
                        {inner}
                      </a>
                    );
                  }
                  return (
                    <div key={`${event.start}-${event.name}`} className={cardClass}>
                      {inner}
                    </div>
                  );
                })}
              </div>
            )}
          </Reveal>

          <Reveal className="mt-8">
            <a
              href="#/termine"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/termine');
              }}
              className="inline-flex items-center gap-2 text-[14.5px] font-semibold text-teal underline underline-offset-4 transition-colors hover:text-leather"
            >
              Alle Termine 2027 ansehen
            </a>
          </Reveal>
        </div>
      </section>

      {/* Partner & Sponsoren */}
      <section className="bg-sand-2 py-[72px]" id="links-teaser">
        <div className="mx-auto max-w-[1180px] px-5 md:px-8">
          <Reveal>
            <div className="mb-8 max-w-[640px]">
              <Eyebrow>Netzwerk</Eyebrow>
              <h2 className="mt-4 font-display text-[clamp(30px,4vw,44px)] font-semibold text-ink">
                Partner &amp; Sponsoren
              </h2>
            </div>
          </Reveal>
          <Reveal>
            <div className="flex flex-wrap items-center gap-5 md:gap-10">
              {SPONSORS.map((sponsor) => (
                <a
                  key={sponsor.name}
                  href={sponsor.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-[3px] border border-ink/[0.14] px-[22px] py-3.5 font-display text-[17px] text-ink-soft transition-all hover:border-teal hover:bg-teal/[0.06] hover:text-teal"
                >
                  {sponsor.name}
                </a>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
