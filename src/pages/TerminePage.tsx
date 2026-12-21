import { CLUB_INFO, isEventPast, TERMINE_DATA, type RoutePath } from '../data/clubData';
import { CarpoolNote, PageHero, Reveal } from '../components/Primitives';

export function TerminePage({ onNavigate }: { onNavigate: (path: RoutePath) => void }) {
  const now = new Date();

  return (
    <main>
      <PageHero breadcrumb="Termine" title="Turnierkalender" onNavigate={onNavigate} />

      <section className="py-[72px] md:py-[108px]">
        <div className="mx-auto max-w-[1180px] px-5 md:px-8">
          <Reveal>
            <h3 className="mb-2.5 font-body text-[13px] font-bold uppercase tracking-[0.14em] text-leather">
              2027
            </h3>
            <p className="mb-10 text-[13.5px] italic text-leather">
              * Alle Termine unter Vorbehalt *
            </p>

            <ul className="border-t border-ink/[0.12]">
              {TERMINE_DATA.map((event) => {
                const past = isEventPast(event, now);
                const content = (
                  <>
                    <span className="font-display text-[17px] font-semibold text-teal">
                      {event.label}
                      {past && (
                        <span className="ml-2.5 font-body text-[11px] font-bold uppercase tracking-[0.06em] text-ink/40">
                          vorbei
                        </span>
                      )}
                    </span>
                    <span className="text-[16px] text-ink">
                      {event.name}
                      {event.place ? ` – ${event.place}` : ''}
                      {event.note && (
                        <span className="ml-1.5 text-[13.5px] italic text-leather">
                          ({event.note})
                        </span>
                      )}
                    </span>
                    {event.tag ? (
                      <span
                        className={`justify-self-start whitespace-nowrap rounded-full border border-leather/40 px-2.5 py-1 text-[11.5px] uppercase tracking-[0.08em] text-leather md:justify-self-end ${
                          event.highlight ? 'bg-leather/[0.14] font-extrabold' : 'font-bold'
                        }`}
                      >
                        {event.tag}
                      </span>
                    ) : (
                      <span className="hidden md:block" />
                    )}
                  </>
                );

                if (event.highlight && event.route) {
                  return (
                    <li key={`${event.start}-${event.name}`} className="border-b border-ink/[0.12]">
                      <a
                        href={`#${event.route}`}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(event.route!);
                        }}
                        className={`-mx-4 grid cursor-pointer grid-cols-1 items-center gap-3 rounded-[3px] bg-tan/[0.32] px-4 py-5 transition-all hover:translate-x-0.5 hover:bg-tan/[0.62] md:grid-cols-[180px_1fr_auto] md:gap-6 ${
                          past ? 'opacity-60' : ''
                        }`}
                      >
                        {content}
                      </a>
                    </li>
                  );
                }

                return (
                  <li
                    key={`${event.start}-${event.name}`}
                    className={`grid grid-cols-1 items-center gap-3 border-b border-ink/[0.12] py-5 transition-colors hover:bg-teal/[0.05] md:grid-cols-[180px_1fr_auto] md:gap-6 ${
                      past ? 'opacity-50' : ''
                    }`}
                  >
                    {content}
                  </li>
                );
              })}
            </ul>

            <CarpoolNote className="mt-9" />

            <p className="mt-7 text-[13.5px] text-leather">
              Weitere Termine und Ausschreibungen findest du im{' '}
              <a
                href={CLUB_INFO.bssaCalendarUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-2 transition-colors hover:text-teal"
              >
                Terminkalender des Bogensportbunds Sachsen-Anhalt
              </a>
              .
            </p>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
