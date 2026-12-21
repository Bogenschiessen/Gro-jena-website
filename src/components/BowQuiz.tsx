import { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Info, RotateCcw, Target } from 'lucide-react';
import type { RoutePath } from '../data/clubData';
import { clearBowPreference, saveBowPreference } from '../lib/bowQuizState';
import { Eyebrow, Reveal } from './Primitives';

type BowKey = 'langbogen' | 'recurve-blank' | 'recurve-visier' | 'compound' | 'compound-blank';

interface Option {
  id: string;
  label: string;
  hint: string;
  weights: Partial<Record<BowKey, number>>;
}

interface Question {
  id: string;
  title: string;
  subtitle: string;
  options: Option[];
}

const QUESTIONS: Question[] = [
  {
    id: 'experience',
    title: 'Wie viel Erfahrung bringst du mit?',
    subtitle: 'So können wir einschätzen, welcher Einstieg wirklich sinnvoll und sicher ist.',
    options: [
      {
        id: 'beginner',
        label: 'Komplett neu',
        hint: 'Ich habe noch nie oder erst einmal geschossen.',
        weights: { 'recurve-blank': 3, langbogen: 2, 'recurve-visier': 1 },
      },
      {
        id: 'occasional',
        label: 'Erste Erfahrungen',
        hint: 'Ich habe schon mal geschnuppert oder gelegentlich geschossen.',
        weights: { 'recurve-blank': 2, 'recurve-visier': 2, langbogen: 2 },
      },
      {
        id: 'experienced',
        label: 'Erfahrener Schütze',
        hint: 'Ich schieße bereits regelmäßig und beherrsche die Grundlagen.',
        weights: { 'recurve-visier': 1, compound: 1, 'compound-blank': 1, langbogen: 1 },
      },
    ],
  },
  {
    id: 'focus',
    title: 'Was reizt dich am Bogenschießen am meisten?',
    subtitle: 'Wähle das Gefühl, das am ehesten zu dir passt.',
    options: [
      {
        id: 'nature',
        label: 'Ganz puristisch & naturverbunden',
        hint: 'Schlichter Bogen, Ruhe im Wald, ohne viel Technik.',
        weights: { langbogen: 4, 'recurve-blank': 1 },
      },
      {
        id: 'intuitive',
        label: 'Intuitiv & flexibel auf 3D-Parcours',
        hint: 'Vielseitig einsetzbar, leicht zu lernen und ideal zum Reinschnuppern.',
        weights: { 'recurve-blank': 4, langbogen: 1 },
      },
      {
        id: 'precision',
        label: 'Zielgenau mit klassischem Visier',
        hint: 'Strukturiertes Zielen auf Scheiben und 3D-Ziele.',
        weights: { 'recurve-visier': 4, 'recurve-blank': 1 },
      },
      {
        id: 'tech',
        label: 'Moderne Technik & Feinmechanik',
        hint: 'Umlenkrollen, hohe Pfeilgeschwindigkeit und maximale Präzision.',
        weights: { compound: 4, 'compound-blank': 2, 'recurve-visier': 2 },
      },
    ],
  },
  {
    id: 'sight',
    title: 'Wie stehst du zu Zielhilfen (z. B. einem Visier)?',
    subtitle: 'Nicht jeder Bogen braucht Technik – beides hat seinen Reiz.',
    options: [
      {
        id: 'none',
        label: 'Lieber ganz ohne Visier',
        hint: 'Ich möchte nach Gefühl und Blicklinie schießen.',
        weights: { langbogen: 3, 'recurve-blank': 3, 'compound-blank': 2 },
      },
      {
        id: 'simple',
        label: 'Ein einfaches Visier wäre gut',
        hint: 'Eine klare Orientierung beim Zielen hilft mir.',
        weights: { 'recurve-visier': 4, compound: 1 },
      },
      {
        id: 'open',
        label: 'Erst mal Grundlagen ausprobieren',
        hint: 'Ich bin offen und möchte einfach sauber starten.',
        weights: { 'recurve-blank': 4, langbogen: 2 },
      },
      {
        id: 'advanced',
        label: 'Gern moderne Ziel- und Auslösehilfen',
        hint: 'Mich interessieren Visier, Peep oder mechanisches Release.',
        weights: { compound: 4, 'recurve-visier': 2 },
      },
    ],
  },
  {
    id: 'who',
    title: 'Für wen suchst du den passenden Bogen?',
    subtitle: 'Gerade für den Nachwuchs spielt ein leichtes, anpassbares Material eine große Rolle.',
    options: [
      {
        id: 'youth',
        label: 'Kind oder Jugendlicher (U12 / U18)',
        hint: 'Wächst noch – der Bogen sollte leicht und anpassbar sein.',
        weights: { 'recurve-blank': 4, 'recurve-visier': 2, langbogen: 1 },
      },
      {
        id: 'adult',
        label: 'Für mich selbst (Erwachsene)',
        hint: 'Ich möchte regelmäßig trainieren und meinen Stil finden.',
        weights: { 'recurve-blank': 1, 'recurve-visier': 1, langbogen: 1 },
      },
      {
        id: 'family',
        label: 'Für uns als Familie',
        hint: 'Unkomplizierter Einstieg, der Groß und Klein Spaß macht.',
        weights: { 'recurve-blank': 3, langbogen: 2 },
      },
    ],
  },
];

const BOW_RESULTS: Record<
  BowKey,
  {
    name: string;
    badge: string;
    summary: string;
    reasons: string[];
  }
> = {
  'recurve-blank': {
    name: 'Recurve blank',
    badge: 'Empfehlung für den Einstieg',
    summary:
      'Der vielseitigste und beliebteste Bogen für einen sicheren Start: leicht zu handhaben, günstig im Einstieg und ideal, um Technik und Gefühl sauber aufzubauen.',
    reasons: [
      'Unkompliziert ohne komplizierte Einstellung oder Zubehör',
      'Perfekt zum Erlernen einer sauberen Haltung und Zugtechnik',
      'Später jederzeit erweiterbar – z. B. mit Visier oder anderen Wurfarmen',
    ],
  },
  langbogen: {
    name: 'Langbogen',
    badge: 'Traditionell & pur',
    summary:
      'Ideal, wenn dich der ursprüngliche Charakter des Bogenschießens fasziniert. Schlicht, leicht und perfekt für entspannte 3D-Runden durch Feld und Wald.',
    reasons: [
      'Keine Zielhilfen oder Mechanik – du konzentrierst dich voll auf das Gefühl',
      'Sehr angenehm und leicht auf längeren Waldparcours zu tragen',
      'Guter, bodenständiger Einstieg mit großem Spaßfaktor im 3D-Bereich',
    ],
  },
  'recurve-visier': {
    name: 'Recurve Visier',
    badge: 'Präzise & strukturiert',
    summary:
      'Der klassische Allrounder für alle, die gern konzentriert und mit klarer Orientierung zielen – sowohl in der Halle als auch draußen auf dem Parcours.',
    reasons: [
      'Klare Zielhilfe erleichtert reproduzierbare Trefferbilder',
      'Bekanntes und bewährtes Einstiegssystem auch für den Wettkampfbereich',
      'Wächst mit deinem Können mit (Zuggewicht und Zubehör anpassbar)',
    ],
  },
  compound: {
    name: 'Compound',
    badge: 'Für erfahrene Schützen',
    summary:
      'Dank Umlenkrollen und Release erreichst du sehr hohe Präzision – vorausgesetzt, die Technik sitzt und der Bogen ist exakt auf dich eingestellt.',
    reasons: [
      'Hohe Pfeilgeschwindigkeit und ruhiges Halten im Vollauszug',
      'Sehr präzise auf kurze wie auch weite Distanzen',
      'Sollte sorgfältig angepasst und am besten mit Vereinsbegleitung eingeschossen werden',
    ],
  },
  'compound-blank': {
    name: 'Compound blank',
    badge: 'Für erfahrene Schützen',
    summary:
      'Verbindet die Kraft moderner Umlenkrollen mit intuitivem Schießen ohne Visier – spannend für geübte Schützen, die gezielt etwas Besonderes suchen.',
    reasons: [
      'Moderne Bogentechnik kombiniert mit freiem Zielen ohne Visier',
      'Hohe Stabilität im Auszug bei gleichzeitig traditionellem Schießgefühl',
      'Empfehlenswert erst, wenn Grundlagen und Sicherheitsroutinen sitzen',
    ],
  },
};

function computeResult(answers: Record<string, string>) {
  const scores: Record<BowKey, number> = {
    langbogen: 0,
    'recurve-blank': 0,
    'recurve-visier': 0,
    compound: 0,
    'compound-blank': 0,
  };

  for (const q of QUESTIONS) {
    const selectedId = answers[q.id];
    const opt = q.options.find((o) => o.id === selectedId);
    if (!opt) continue;
    for (const [key, val] of Object.entries(opt.weights)) {
      scores[key as BowKey] += val ?? 0;
    }
  }

  const isExperienced = answers.experience === 'experienced';
  const isYouth = answers.who === 'youth';
  const showedCompoundInterest =
    answers.focus === 'tech' || answers.sight === 'advanced';

  // Safeguard: Never recommend Compound / Compound blank as primary bow for beginners,
  // occasional shooters, or youth starters.
  const eligibleKeys: BowKey[] =
    isExperienced && !isYouth
      ? ['recurve-blank', 'langbogen', 'recurve-visier', 'compound', 'compound-blank']
      : ['recurve-blank', 'langbogen', 'recurve-visier'];

  const ranked = [...eligibleKeys].sort((a, b) => scores[b] - scores[a]);
  const primary = ranked[0];
  const alternative = ranked[1];

  const showCompoundNote =
    (!isExperienced || isYouth) && showedCompoundInterest;

  return { primary, alternative, showCompoundNote, isExperienced };
}

export function BowQuiz({ onNavigate }: { onNavigate: (path: RoutePath) => void }) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [finished, setFinished] = useState(false);

  const currentQuestion = QUESTIONS[step];
  const selectedForStep = currentQuestion ? answers[currentQuestion.id] : undefined;

  const persistResult = (ans: Record<string, string>) => {
    const computed = computeResult(ans);
    const expOption = QUESTIONS[0].options.find((o) => o.id === ans.experience);
    saveBowPreference({
      primary: BOW_RESULTS[computed.primary].name,
      alternative: BOW_RESULTS[computed.alternative].name,
      experienceLabel: expOption?.label,
      trainingType: ans.who === 'youth' ? 'Kindertraining' : 'Erwachsenentraining',
      showCompoundNote: computed.showCompoundNote,
    });
  };

  const handleSelect = (optionId: string) => {
    const nextAnswers = { ...answers, [currentQuestion.id]: optionId };
    setAnswers(nextAnswers);
    if (step < QUESTIONS.length - 1) {
      setStep(step + 1);
    } else {
      persistResult(nextAnswers);
      setFinished(true);
    }
  };

  const handleRestart = () => {
    clearBowPreference();
    setAnswers({});
    setStep(0);
    setFinished(false);
  };

  const result = finished ? computeResult(answers) : null;
  const primaryInfo = result ? BOW_RESULTS[result.primary] : null;
  const alternativeInfo = result ? BOW_RESULTS[result.alternative] : null;

  return (
    <div className="max-w-[820px]">
      <Reveal>
        <div className="mb-8">
          <Eyebrow>Orientierung</Eyebrow>
          <h2 className="mt-4 font-display text-[clamp(28px,3.6vw,40px)] font-semibold text-ink">
            Welcher Bogen passt zu mir?
          </h2>
          <p className="mt-3 text-[15.5px] leading-relaxed text-ink-soft">
            Beantworte vier kurze Fragen – wir geben dir eine ehrliche Empfehlung für deinen
            Start. Ein Compoundbogen ist dabei bewusst nicht für den allerersten Einstieg gedacht:
            Mit dem richtigen Basisbogen lernst du Technik und Sicherheit entspannt von Grund auf.
          </p>
        </div>
      </Reveal>

      <Reveal>
        <div className="rounded-[3px] border border-ink/10 bg-white p-6 shadow-[0_18px_40px_-28px_rgba(30,30,30,0.22)] sm:p-8">
          {!finished ? (
            <>
              <div className="mb-6">
                <div className="mb-2 flex items-center justify-between text-[12.5px] font-semibold uppercase tracking-[0.08em] text-leather">
                  <span>
                    Frage {step + 1} von {QUESTIONS.length}
                  </span>
                  <span className="text-teal">
                    {Math.round(((step + 1) / QUESTIONS.length) * 100)} %
                  </span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-sand-2">
                  <div
                    className="h-full rounded-full bg-teal transition-all duration-300"
                    style={{ width: `${((step + 1) / QUESTIONS.length) * 100}%` }}
                  />
                </div>
              </div>

              <h3 className="font-display text-[22px] font-semibold leading-snug text-ink sm:text-[25px]">
                {currentQuestion.title}
              </h3>
              <p className="mt-1.5 text-[14.5px] text-ink-soft">{currentQuestion.subtitle}</p>

              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {currentQuestion.options.map((opt) => {
                  const active = selectedForStep === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => handleSelect(opt.id)}
                      className={`group flex cursor-pointer flex-col items-start rounded-[3px] border p-4 text-left transition-all hover:-translate-y-0.5 hover:border-teal hover:bg-teal/[0.04] ${
                        active
                          ? 'border-teal bg-teal/[0.07]'
                          : 'border-ink/[0.12] bg-sand/60'
                      }`}
                    >
                      <span className="font-display text-[17.5px] font-semibold text-ink transition-colors group-hover:text-teal">
                        {opt.label}
                      </span>
                      <span className="mt-1 text-[13.5px] leading-snug text-ink-soft">
                        {opt.hint}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-6 flex items-center justify-between gap-4 border-t border-ink/[0.08] pt-4">
                <button
                  type="button"
                  onClick={() => setStep((s) => Math.max(0, s - 1))}
                  disabled={step === 0}
                  className="inline-flex cursor-pointer items-center gap-1.5 text-[13.5px] font-semibold text-ink-soft transition-colors hover:text-teal disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Zurück
                </button>
                <span className="text-[12.5px] text-ink-soft">
                  Klick auf eine Antwort, um fortzufahren
                </span>
              </div>
            </>
          ) : (
            result &&
            primaryInfo &&
            alternativeInfo && (
              <div>
                <div className="mb-4 inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.12em] text-teal">
                  <Target className="h-4 w-4" />
                  {primaryInfo.badge}
                </div>

                <h3 className="font-display text-[clamp(26px,3.5vw,34px)] font-semibold text-ink">
                  {primaryInfo.name}
                </h3>
                <p className="mt-3 text-[15.5px] leading-relaxed text-ink-soft">
                  {primaryInfo.summary}
                </p>

                <ul className="mt-5 space-y-2.5">
                  {primaryInfo.reasons.map((reason) => (
                    <li
                      key={reason}
                      className="flex items-start gap-2.5 text-[14.5px] text-ink-soft"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal" />
                      <span>{reason}</span>
                    </li>
                  ))}
                </ul>

                {result.showCompoundNote && (
                  <div className="mt-6 flex items-start gap-3 border-l-[3px] border-leather bg-sand-2 px-5 py-4 text-[14px] leading-relaxed text-ink-soft">
                    <Info className="mt-0.5 h-4 w-4 shrink-0 text-leather" />
                    <div>
                      <strong className="font-semibold text-ink">
                        Warum wir für den Einstieg keinen Compoundbogen empfehlen:
                      </strong>{' '}
                      Auch wenn dich moderne Technik reizt, ist ein Compound für den allerersten
                      Start meist nicht ideal. Er ist schwerer, auf deine genaue Auszugslänge
                      abgestimmt und deutlich komplexer einzustellen. Mit einem{' '}
                      <strong className="font-semibold text-ink">{primaryInfo.name}</strong> baust
                      du zuerst sicher Haltung, Zugtechnik und Gefühl auf – später kannst du
                      jederzeit gut vorbereitet auf einen Compound umsteigen.
                    </div>
                  </div>
                )}

                <div className="mt-6 rounded-[3px] border border-ink/10 bg-sand/70 px-5 py-3.5 text-[14px] text-ink-soft">
                  <strong className="font-semibold text-ink">Auch gut geeignet:</strong>{' '}
                  {alternativeInfo.name} – schau dir beide gern direkt bei unserem Probetraining
                  an.
                </div>

                <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-ink/[0.08] pt-5">
                  <a
                    href="#/probetraining"
                    onClick={(e) => {
                      e.preventDefault();
                      persistResult(answers);
                      onNavigate('/probetraining');
                    }}
                    className="inline-flex items-center gap-2 rounded-[3px] bg-leather px-5 py-3 text-[14px] font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-leather-light"
                  >
                    Beim Probetraining testen
                    <ArrowRight className="h-4 w-4" />
                  </a>
                  <button
                    type="button"
                    onClick={handleRestart}
                    className="inline-flex cursor-pointer items-center gap-1.5 text-[14px] font-semibold text-teal underline underline-offset-4 transition-colors hover:text-leather"
                  >
                    <RotateCcw className="h-4 w-4" />
                    Quiz neu starten
                  </button>
                </div>
              </div>
            )
          )}
        </div>
      </Reveal>
    </div>
  );
}
