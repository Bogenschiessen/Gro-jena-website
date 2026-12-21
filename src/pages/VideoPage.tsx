import { ExternalLink } from 'lucide-react';
import { CLUB_INFO, type RoutePath } from '../data/clubData';
import { Eyebrow, FacebookIcon, PageHero, Reveal, RingMark } from '../components/Primitives';

export function VideoPage({ onNavigate }: { onNavigate: (path: RoutePath) => void }) {

  return (
    <main>
      <PageHero breadcrumb="Presse & Video" title="Presse & Video" onNavigate={onNavigate} />

      {/* Presse */}
      <section className="bg-sand-2 py-[72px]" id="presse">
        <div className="mx-auto max-w-[1180px] px-5 md:px-8">
          <Reveal className="mb-7 max-w-[640px]">
            <Eyebrow>Presse</Eyebrow>
            <h2 className="mt-4 font-display text-[clamp(30px,4vw,44px)] font-semibold text-ink">
              Über uns berichtet
            </h2>
          </Reveal>
          <Reveal>
            <a
              href={CLUB_INFO.mzArticleUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-start gap-5 rounded-[3px] border border-ink/10 bg-white px-[26px] py-6 transition-all hover:-translate-y-0.5 hover:border-teal sm:flex-row sm:items-center"
            >
              <RingMark className="text-leather" />
              <div>
                <span className="text-[11px] font-bold uppercase tracking-[0.08em] text-leather">
                  Mitteldeutsche Zeitung
                </span>
                <h3 className="my-1 font-display text-[17px] font-semibold text-ink">
                  170-köpfiger Wanderzirkus: Wie die Großjenaer eine Mammutveranstaltung im Wald
                  stemmen
                </h3>
                <p className="text-[13.5px] text-ink-soft">
                  Bericht der Mitteldeutschen Zeitung über unser 3D Bogenjagd-Turnier – zum
                  Weiterlesen auf mz.de.
                </p>
              </div>
            </a>
          </Reveal>
        </div>
      </section>

      {/* Video */}
      <section className="py-[72px] md:py-[108px]">
        <div className="mx-auto max-w-[1180px] px-5 md:px-8">
          <Reveal className="mb-9 max-w-[760px]">
            <Eyebrow>Einblick</Eyebrow>
            <h2 className="mt-4 mb-4 font-display text-[24px] font-semibold text-ink">
              3D-Tiere für die Trainingseinheit
            </h2>
            <p className="text-ink-soft">
              Unser Vorsitzender {CLUB_INFO.chairperson} wird dabei begleitet, wie er 3D-Tiere auf
              unseren Sportplatz bringt – damit sie in der Trainingseinheit gezielt getroffen werden
              können.
            </p>
          </Reveal>

          <Reveal>
            <div className="relative aspect-video overflow-hidden rounded-[3px] bg-ink shadow-[0_30px_60px_-20px_rgba(30,30,30,0.45)]">
              <iframe
                src={CLUB_INFO.facebookVideoEmbedUrl}
                title="3D-Tiere für die Trainingseinheit – SG Eintracht Großjena"
                className="absolute inset-0 h-full w-full border-0"
                allowFullScreen
                allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </div>
          </Reveal>

          <Reveal className="mt-6 flex flex-wrap items-start justify-between gap-5">
            <div className="max-w-[640px] border-l-[3px] border-leather bg-sand-2 px-6 py-5 text-[14.5px] text-ink-soft">
              Das Video wird direkt von Facebook eingebunden. Beim Laden und Abspielen werden Daten
              an Facebook (Meta Platforms) übertragen – Details dazu findest du in unserer{' '}
              <a
                href="#/datenschutz"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/datenschutz');
                }}
                className="text-teal underline underline-offset-2 hover:text-leather"
              >
                Datenschutzerklärung
              </a>
              .
            </div>
            <a
              href={CLUB_INFO.facebookVideoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-2 rounded-[3px] border border-ink/[0.16] bg-white px-4 py-2.5 text-[14px] font-semibold text-ink transition-colors hover:border-teal hover:text-teal"
            >
              <FacebookIcon className="h-4 w-4 text-teal" />
              Direkt auf Facebook öffnen
              <ExternalLink className="h-3.5 w-3.5 opacity-75" />
            </a>
          </Reveal>
        </div>
      </section>

      {/* Folgt uns */}
      <section className="pb-[72px]">
        <div className="mx-auto max-w-[1180px] px-5 md:px-8">
          <Reveal>
            <Eyebrow>Folgt uns</Eyebrow>
            <div className="mt-5">
              <a
                href={CLUB_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-[3px] border border-ink/[0.14] px-5 py-3 text-[14.5px] font-semibold text-ink transition-colors hover:border-teal hover:bg-teal/[0.06]"
              >
                <FacebookIcon className="h-[18px] w-[18px] text-teal" />
                SG Eintracht Großjena – Bogenschießen auf Facebook
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
