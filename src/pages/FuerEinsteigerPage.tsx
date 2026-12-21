import { ArrowRight } from 'lucide-react';
import type { RoutePath } from '../data/clubData';
import { BeginnerFaq, ClassesOverview } from '../components/InfoSections';
import { BowQuiz } from '../components/BowQuiz';
import { PageHero, Reveal } from '../components/Primitives';

export function FuerEinsteigerPage({ onNavigate }: { onNavigate: (path: RoutePath) => void }) {
  return (
    <>
      <PageHero
        breadcrumb="Für Einsteiger"
        title="Für Einsteiger"
        onNavigate={onNavigate}
      />

      <section className="py-[72px] md:py-[96px]" id="faq">
        <div className="mx-auto max-w-[1180px] px-5 md:px-8">
          <BeginnerFaq onNavigate={onNavigate} />
        </div>
      </section>

      <section
        className="border-t border-ink/[0.08] bg-sand-2 py-[72px] md:py-[96px]"
        id="bogen-quiz"
      >
        <div className="mx-auto max-w-[1180px] px-5 md:px-8">
          <BowQuiz onNavigate={onNavigate} />
        </div>
      </section>

      <section
        className="border-t border-ink/[0.08] py-[72px] md:py-[96px]"
        id="bogenklassen"
      >
        <div className="mx-auto max-w-[1180px] px-5 md:px-8">
          <ClassesOverview />

          <Reveal className="mt-12">
            <div className="flex flex-wrap items-center justify-between gap-6 rounded-[3px] border border-teal/25 bg-white p-6 md:p-8">
              <div>
                <h3 className="font-display text-[22px] font-semibold text-ink">
                  Lust auf einen ersten Versuch?
                </h3>
                <p className="mt-1.5 max-w-[52ch] text-[15px] text-ink-soft">
                  Komm unverbindlich zum Probetraining vorbei – wir freuen uns auf dich.
                </p>
              </div>
              <a
                href="#/probetraining"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/probetraining');
                }}
                className="inline-flex items-center gap-2 rounded-[3px] bg-leather px-[24px] py-3 text-[14.5px] font-semibold tracking-[0.02em] text-white transition-all hover:-translate-y-0.5 hover:bg-leather-light"
              >
                Probetraining vereinbaren
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
