import { Building2, ExternalLink, Target, Users } from 'lucide-react';
import { LINK_CATEGORIES, SPONSORS, type LinkCategory, type RoutePath } from '../data/clubData';
import { Eyebrow, PageHero, Reveal } from '../components/Primitives';

const CATEGORY_ICONS: Record<LinkCategory['id'], typeof Target> = {
  bogensport: Target,
  vereine: Users,
  region: Building2,
};

export function LinksPage({ onNavigate }: { onNavigate: (path: RoutePath) => void }) {
  return (
    <main>
      <PageHero breadcrumb="Links" title="Links & Sponsoren" onNavigate={onNavigate} />

      <section className="py-[72px] md:py-[96px]">
        <div className="mx-auto max-w-[1180px] px-5 md:px-8">
          <Reveal>
            <Eyebrow>Nach Themen sortiert</Eyebrow>
            <h2 className="mt-4 font-display text-[clamp(28px,3.6vw,40px)] font-semibold text-ink">
              Unsere Empfehlungen &amp; Partner
            </h2>
            <p className="mt-3 max-w-[62ch] text-[15.5px] leading-relaxed text-ink-soft">
              Ausgewählte Seiten aus dem Bogensport, befreundete Vereine und regionale Kontakte –
              übersichtlich nach Themen geordnet.
            </p>
          </Reveal>

          <div className="mt-12 space-y-12">
            {LINK_CATEGORIES.map((category) => {
              const Icon = CATEGORY_ICONS[category.id];
              return (
                <Reveal key={category.id}>
                  <div className="mb-5 flex items-start gap-3 border-b border-ink/[0.12] pb-3.5">
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-[3px] bg-teal/10 text-teal">
                      <Icon className="h-[18px] w-[18px]" />
                    </span>
                    <div>
                      <h3 className="font-display text-[22px] font-semibold leading-tight text-ink">
                        {category.title}
                      </h3>
                      <p className="mt-0.5 text-[14px] text-ink-soft">{category.subtitle}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    {category.links.map((link) => (
                      <a
                        key={link.label}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex flex-col justify-between rounded-[3px] border border-ink/10 bg-white p-5 transition-all hover:-translate-y-0.5 hover:border-teal/40 hover:shadow-[0_14px_28px_-18px_rgba(30,30,30,0.22)]"
                      >
                        <div>
                          <div className="flex items-start justify-between gap-3">
                            <span className="font-display text-[18px] font-semibold text-ink transition-colors group-hover:text-teal">
                              {link.label}
                            </span>
                            <ExternalLink className="mt-1 h-4 w-4 shrink-0 text-leather/70 transition-colors group-hover:text-teal" />
                          </div>
                          <p className="mt-2 text-[14px] leading-relaxed text-ink-soft">
                            {link.description}
                          </p>
                        </div>
                      </a>
                    ))}
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-t border-ink/[0.08] bg-sand-2 py-[72px]">
        <div className="mx-auto max-w-[1180px] px-5 md:px-8">
          <Reveal>
            <Eyebrow>Unterstützer</Eyebrow>
            <h2 className="mt-4 font-display text-[clamp(26px,3.2vw,36px)] font-semibold text-ink">
              Unsere Sponsoren
            </h2>
            <p className="mt-2.5 max-w-[60ch] text-[15px] text-ink-soft">
              Vielen Dank an die Betriebe und Partner, die unsere Vereinsarbeit und unsere Turniere
              unterstützen.
            </p>
            <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
              {SPONSORS.map((sponsor) => (
                <a
                  key={sponsor.fullName}
                  href={sponsor.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col justify-between rounded-[3px] border border-ink/[0.12] bg-white p-6 transition-all hover:-translate-y-0.5 hover:border-teal/40 hover:shadow-[0_14px_28px_-18px_rgba(30,30,30,0.22)]"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <span className="font-display text-[18px] font-semibold leading-snug text-ink transition-colors group-hover:text-teal">
                        {sponsor.fullName}
                      </span>
                      <ExternalLink className="mt-1 h-4 w-4 shrink-0 text-leather/70 transition-colors group-hover:text-teal" />
                    </div>
                    <p className="mt-2 text-[14px] leading-relaxed text-ink-soft">
                      {sponsor.description}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
