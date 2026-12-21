# Vollständiger Website-Code – SG Eintracht Großjena e.V. (Bogenschützen)

Alle aktuellen Quellcode-Dateien (ohne Firebase) zum Kopieren in ein neues Projekt.
Wichtig: Bilder und Logos aus `public/` können nicht als Text kopiert werden – lade
diese Dateien bei Bedarf separat aus deiner heruntergeladenen ZIP hoch:
- `public/vereinslogo.png`
- `public/vereinslogo-mark.png`
- `public/hero-bogenschuetzen.jpg`
- `public/favicon.png`
- `public/favicon-256.png`
- `public/apple-touch-icon.png`
- `public/cursor-arrow.svg`
- `public/cursor-arrow-pointer.svg`

## `index.html`

```html
<!doctype html>
<html lang="de">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <link rel="icon" type="image/png" sizes="64x64" href="/favicon.png" />
    <link rel="icon" type="image/png" sizes="256x256" href="/favicon-256.png" />
    <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
    <title>Großjenaer Bogenschützen – SG Eintracht Großjena e.V.</title>
    <meta name="description" content="Sektion Bogensport der SG Eintracht Großjena e.V. – Bogenschießen, 3D-Turniere, Termine und Probetraining im Unstruttal." />
    <meta property="og:title" content="Großjenaer Bogenschützen – SG Eintracht Großjena e.V." />
    <meta property="og:description" content="Sektion Bogensport der SG Eintracht Großjena e.V. – Bogenschießen, 3D-Turniere, Termine und Probetraining im Unstruttal." />
    <meta property="og:image" content="/vereinslogo.png" />
    <meta property="og:type" content="website" />
    <meta name="twitter:card" content="summary_large_image" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600;9..144,700&family=Work+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>


```

## `metadata.json`

```json
{
  "name": "Großjenaer Bogenschützen – SG Eintracht Großjena e.V.",
  "description": "Offizielle Website der Sektion Bogensport der SG Eintracht Großjena e.V. – Turniere, Termine, Probetraining, Presse & Video.",
  "requestFramePermissions": [],
  "majorCapabilities": ["MAJOR_CAPABILITY_SERVER_SIDE_GEMINI_API"]
}

```

## `package.json`

```json
{
  "name": "react-example",
  "private": true,
  "version": "0.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite --port=3000 --host=0.0.0.0",
    "build": "vite build",
    "preview": "vite preview",
    "clean": "rm -rf dist server.js",
    "lint": "tsc --noEmit"
  },
  "dependencies": {
    "@google/genai": "^2.4.0",
    "@tailwindcss/vite": "^4.3.3",
    "@vis.gl/react-google-maps": "^1.10.2",
    "@vitejs/plugin-react": "^6.1.1",
    "dotenv": "^17.2.3",
    "express": "^4.21.2",
    "jspdf": "^4.2.1",
    "jspdf-autotable": "^5.0.9",
    "lucide-react": "^0.546.0",
    "react": "^19.0.1",
    "react-dom": "^19.0.1",
    "vite": "^8.3.0"
  },
  "devDependencies": {
    "@types/node": "^22.14.0",
    "@types/react": "^19.3.0",
    "@types/react-dom": "^19.3.0",
    "autoprefixer": "^10.4.21",
    "esbuild": "^0.25.0",
    "tailwindcss": "^4.3.3",
    "tsx": "^4.21.0",
    "typescript": "^7.0.2",
    "@types/express": "^4.17.21"
  }
}

```

## `src/App.tsx`

```tsx
import { useEffect, useState } from 'react';
import { useHashRouter } from './lib/router';
import { SiteFooter, SiteHeader } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { EinladungPage } from './pages/EinladungPage';
import { TerminePage } from './pages/TerminePage';
import { VideoPage } from './pages/VideoPage';
import { LinksPage } from './pages/LinksPage';
import { FuerEinsteigerPage } from './pages/FuerEinsteigerPage';
import { ProbetrainingPage } from './pages/ProbetrainingPage';
import { TurnierAnmeldungPage } from './pages/TurnierAnmeldungPage';
import { ImpressumPage } from './pages/ImpressumPage';
import { DatenschutzPage } from './pages/DatenschutzPage';
import { AdminPage } from './pages/AdminPage';

export default function App() {
  const { route, navigate } = useHashRouter();
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  useEffect(() => {
    const onQuotaExceeded = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', onQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', onQuotaExceeded);
  }, []);

  const renderPage = () => {
    switch (route) {
      case '/einladung':
        return <EinladungPage onNavigate={navigate} />;
      case '/termine':
        return <TerminePage onNavigate={navigate} />;
      case '/video':
        return <VideoPage onNavigate={navigate} />;
      case '/links':
        return <LinksPage onNavigate={navigate} />;
      case '/fuer-einsteiger':
        return <FuerEinsteigerPage onNavigate={navigate} />;
      case '/probetraining':
        return <ProbetrainingPage onNavigate={navigate} />;
      case '/turnier-anmeldung':
        return <TurnierAnmeldungPage onNavigate={navigate} />;
      case '/impressum':
        return <ImpressumPage onNavigate={navigate} />;
      case '/datenschutz':
        return <DatenschutzPage onNavigate={navigate} />;
      case '/admin':
        return <AdminPage onNavigate={navigate} />;
      case '/':
      default:
        return <HomePage onNavigate={navigate} />;
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-sand text-ink">
      {mapsQuotaExceeded && (
        <div className="sticky top-0 z-[250] border-b border-amber-200 bg-amber-50 px-4 py-2.5 text-center text-xs text-amber-900 shadow-sm md:text-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-amber-950 underline hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}
      <SiteHeader currentRoute={route} onNavigate={navigate} />
      <main className="flex-1">{renderPage()}</main>
      <SiteFooter onNavigate={navigate} />
    </div>
  );
}

```

## `src/components/BowQuiz.tsx`

```tsx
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

```

## `src/components/FormResultPanel.tsx`

```tsx
import { useState } from 'react';
import { Check, Copy, Mail, AlertCircle } from 'lucide-react';
import type { FormSubmitResult } from '../lib/formSubmit';

export function FormResultPanel({ result }: { result: FormSubmitResult | null }) {
  const [copied, setCopied] = useState(false);

  if (!result) {
    return null;
  }

  const handleCopy = async () => {
    if (!result.summaryText) return;
    try {
      await navigator.clipboard.writeText(result.summaryText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = result.summaryText;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      try {
        document.execCommand('copy');
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2500);
      } finally {
        document.body.removeChild(textarea);
      }
    }
  };

  if (result.mode === 'sent') {
    return (
      <div
        role="status"
        className="mt-5 flex items-start gap-3 rounded-[3px] border border-teal bg-teal/10 px-5 py-4 text-[14.5px] text-teal-dark"
      >
        <Check className="mt-0.5 h-5 w-5 shrink-0 text-teal" />
        <p className="m-0">{result.message}</p>
      </div>
    );
  }

  if (result.mode === 'error') {
    return (
      <div
        role="alert"
        className="mt-5 space-y-4 rounded-[3px] border border-[#b43c3c] bg-[#b43c3c]/[0.08] px-5 py-4 text-[14.5px] text-[#8a2c2c]"
      >
        <div className="flex items-start gap-3">
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#b43c3c]" />
          <p className="m-0">{result.message}</p>
        </div>
        {(result.mailtoHref || result.summaryText) && (
          <div className="flex flex-wrap gap-3">
            {result.mailtoHref && (
              <a
                href={result.mailtoHref}
                className="inline-flex items-center gap-2 rounded-[3px] bg-ink px-4 py-2.5 text-[14px] font-semibold text-sand transition-colors hover:bg-ink-soft"
              >
                <Mail className="h-4 w-4" />
                Per E-Mail absenden
              </a>
            )}
            {result.summaryText && (
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex cursor-pointer items-center gap-2 rounded-[3px] border border-[#8a2c2c]/40 bg-white/70 px-4 py-2.5 text-[14px] font-semibold text-[#8a2c2c] transition-colors hover:bg-white"
              >
                {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                {copied ? 'Kopiert!' : 'Zusammenfassung kopieren'}
              </button>
            )}
          </div>
        )}
      </div>
    );
  }

  return (
    <div
      role="status"
      className="mt-5 space-y-4 rounded-[3px] border border-teal bg-sand-2 px-5 py-5 text-[14.5px] text-ink-soft"
    >
      <div className="flex items-start gap-3">
        <Mail className="mt-0.5 h-5 w-5 shrink-0 text-teal" />
        <p className="m-0">{result.message}</p>
      </div>
      {result.summaryText && (
        <pre className="m-0 whitespace-pre-wrap rounded-[3px] border border-ink/10 bg-white px-4 py-3 font-body text-[13.5px] leading-relaxed text-ink">
          {result.summaryText}
        </pre>
      )}
      <div className="flex flex-wrap gap-3">
        {result.mailtoHref && (
          <a
            href={result.mailtoHref}
            className="inline-flex items-center gap-2 rounded-[3px] bg-leather px-5 py-2.5 text-[14px] font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-leather-light"
          >
            <Mail className="h-4 w-4" />
            Per E-Mail absenden
          </a>
        )}
        {result.summaryText && (
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex cursor-pointer items-center gap-2 rounded-[3px] border border-teal px-4 py-2.5 text-[14px] font-semibold text-teal transition-colors hover:bg-teal/[0.08]"
          >
            {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            {copied ? 'Kopiert!' : 'Zusammenfassung kopieren'}
          </button>
        )}
      </div>
    </div>
  );
}

```

## `src/components/InfoSections.tsx`

```tsx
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

```

## `src/components/Layout.tsx`

```tsx
import React, { useEffect, useState } from 'react';
import { ArrowUp, Menu, X } from 'lucide-react';
import { CLUB_INFO, NAV_ITEMS, type RoutePath } from '../data/clubData';
import { ClubLogo, FacebookIcon } from './Primitives';

export function SiteHeader({
  currentRoute,
  onNavigate,
}: {
  currentRoute: RoutePath;
  onNavigate: (path: RoutePath) => void;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const handleLink = (e: React.MouseEvent, path: RoutePath) => {
    e.preventDefault();
    setMenuOpen(false);
    onNavigate(path);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-[200] flex h-[84px] items-center border-b border-tan/[0.18] backdrop-blur-md transition-colors duration-300 ${
        scrolled ? 'bg-ink/[0.98]' : 'bg-ink/[0.92]'
      }`}
    >
      <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between gap-6 px-4 md:px-6 lg:px-8">
        <a
          href="#/"
          onClick={(e) => handleLink(e, '/')}
          className="flex shrink-0 items-center"
          aria-label={`${CLUB_INFO.name} Startseite`}
        >
          <ClubLogo />
        </a>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? 'Menü schließen' : 'Menü öffnen'}
          aria-expanded={menuOpen}
          className="flex h-10 w-10 items-center justify-center rounded-[3px] text-sand transition-colors hover:bg-tan/15 lg:hidden"
        >
          {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>

        <nav className="hidden items-center gap-0.5 xl:gap-1 lg:flex" aria-label="Hauptnavigation">
          {NAV_ITEMS.map((item) => {
            const active = currentRoute === item.path;
            if (item.isCta) {
              return (
                <a
                  key={item.path}
                  href={`#${item.path}`}
                  onClick={(e) => handleLink(e, item.path)}
                  className="ml-2 whitespace-nowrap rounded-[3px] bg-leather px-5 py-2.5 text-[14.5px] font-medium text-white transition-colors hover:bg-leather-light"
                >
                  {item.label}
                </a>
              );
            }
            return (
              <a
                key={item.path}
                href={`#${item.path}`}
                onClick={(e) => handleLink(e, item.path)}
                className={`whitespace-nowrap rounded-[3px] px-2 py-2.5 text-[13.5px] font-medium transition-colors hover:bg-tan/15 hover:text-white xl:px-3 xl:text-[14px] ${
                  active ? 'text-tan' : 'text-sand-2'
                }`}
              >
                {item.label}
              </a>
            );
          })}
          <a
            href={CLUB_INFO.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
            className="ml-2.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-[1.5px] border-tan bg-tan/[0.14] text-tan transition-all hover:-translate-y-0.5 hover:bg-tan hover:text-ink"
          >
            <FacebookIcon />
          </a>
        </nav>
      </div>

      {menuOpen && (
        <div className="fixed inset-x-0 bottom-0 top-[84px] overflow-y-auto bg-ink px-5 py-5 lg:hidden">
          <nav className="flex flex-col" aria-label="Mobile Navigation">
            {NAV_ITEMS.map((item) => {
              const active = currentRoute === item.path;
              if (item.isCta) {
                return (
                  <a
                    key={item.path}
                    href={`#${item.path}`}
                    onClick={(e) => handleLink(e, item.path)}
                    className="mt-4 rounded-[3px] bg-leather px-5 py-4 text-center text-[17px] font-medium text-white transition-colors hover:bg-leather-light"
                  >
                    {item.label}
                  </a>
                );
              }
              return (
                <a
                  key={item.path}
                  href={`#${item.path}`}
                  onClick={(e) => handleLink(e, item.path)}
                  className={`border-b border-sand/[0.08] px-2 py-4 text-[17px] font-medium transition-colors ${
                    active ? 'text-tan' : 'text-sand-2 hover:text-white'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <a
              href={CLUB_INFO.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="mt-5 inline-flex h-10 w-10 items-center justify-center rounded-full border-[1.5px] border-tan bg-tan/[0.14] text-tan transition-colors hover:bg-tan hover:text-ink"
            >
              <FacebookIcon />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}

export function SiteFooter({ onNavigate }: { onNavigate: (path: RoutePath) => void }) {
  const handleLink = (e: React.MouseEvent, path: RoutePath) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <footer className="bg-ink pt-[72px] text-sand-2">
      <div className="mx-auto max-w-[1180px] px-5 md:px-8">
        <div className="grid grid-cols-1 gap-8 border-b border-sand/[0.12] pb-14 sm:grid-cols-2 lg:grid-cols-[1.3fr_0.9fr_0.9fr_1fr] lg:gap-10">
          <div>
            <a
              href="#/"
              onClick={(e) => handleLink(e, '/')}
              className="inline-block"
              aria-label={CLUB_INFO.name}
            >
              <ClubLogo compact />
            </a>
            <p className="mt-4 max-w-[32ch] text-[14px] text-sand-2">
              {CLUB_INFO.section} – Bogenschießen im Feld, Wald und auf dem Turnierplatz. Seit
              vielen Jahren Ausrichter des jährlichen 3D&nbsp;Bogenjagd-Turniers in Großjena.
            </p>
            <div className="mt-5 flex gap-2.5">
              <a
                href={CLUB_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-full border-[1.5px] border-tan bg-tan/[0.14] text-tan transition-all hover:-translate-y-0.5 hover:bg-tan hover:text-ink"
              >
                <FacebookIcon />
              </a>
            </div>
          </div>

          <div>
            <h4 className="mb-4 font-body text-[12.5px] font-bold uppercase tracking-[0.1em] text-tan">
              Navigation
            </h4>
            <ul className="space-y-3 text-[14.5px]">
              {NAV_ITEMS.map((item) => (
                <li key={item.path}>
                  <a
                    href={`#${item.path}`}
                    onClick={(e) => handleLink(e, item.path)}
                    className="transition-colors hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-body text-[12.5px] font-bold uppercase tracking-[0.1em] text-tan">
              Rechtliches
            </h4>
            <ul className="space-y-3 text-[14.5px]">
              <li>
                <a
                  href="#/impressum"
                  onClick={(e) => handleLink(e, '/impressum')}
                  className="transition-colors hover:text-white"
                >
                  Impressum
                </a>
              </li>
              <li>
                <a
                  href="#/datenschutz"
                  onClick={(e) => handleLink(e, '/datenschutz')}
                  className="transition-colors hover:text-white"
                >
                  Datenschutzerklärung
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-body text-[12.5px] font-bold uppercase tracking-[0.1em] text-tan">
              Kontakt
            </h4>
            <address className="not-italic text-[14.5px] leading-[1.8] text-sand-2">
              {CLUB_INFO.street}
              <br />
              {CLUB_INFO.zipCity}
              <br />
              <br />
              Tel: {CLUB_INFO.phone}
              <br />
              Fax: {CLUB_INFO.fax}
              <br />
              <a
                href={`mailto:${CLUB_INFO.email}`}
                className="transition-colors hover:text-white"
              >
                {CLUB_INFO.email}
              </a>
            </address>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 py-6 text-[13px] text-sand/50">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span>
              &copy; {new Date().getFullYear()} {CLUB_INFO.name} – {CLUB_INFO.section}
            </span>
            <span aria-hidden="true" className="text-sand/25">
              &middot;
            </span>
            <a
              href="#/admin"
              onClick={(e) => handleLink(e, '/admin')}
              className="text-sand/45 underline-offset-4 transition-colors hover:text-tan hover:underline"
            >
              Admin-Bereich
            </a>
          </div>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Nach oben scrollen"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-sand/25 text-sand-2 transition-all hover:-translate-y-0.5 hover:border-tan hover:text-tan"
          >
            <ArrowUp className="h-4 w-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}

```

## `src/components/Primitives.tsx`

```tsx
import React, { useEffect, useRef, useState } from 'react';
import type { RoutePath } from '../data/clubData';

export function ClubLogo({ compact = false }: { compact?: boolean }) {
  return (
    <span className="inline-flex shrink-0 items-center gap-2.5 md:gap-3">
      <img
        src="/vereinslogo-mark.png"
        alt="Vereinslogo SG Eintracht Großjena e.V. – Bogenschützen"
        className={`${
          compact ? 'h-12' : 'h-12 sm:h-[52px] md:h-[56px]'
        } w-auto shrink-0 object-contain block`}
      />
      <span className="flex flex-col leading-tight">
        <span
          className={`whitespace-nowrap font-display font-semibold tracking-[0.01em] text-tan ${
            compact ? 'text-[15.5px]' : 'text-[15px] sm:text-[16.5px] xl:text-[18px]'
          }`}
        >
          SG Eintracht Großjena e.V.
        </span>
        <span className="whitespace-nowrap font-body text-[9.5px] font-medium uppercase tracking-[0.22em] text-tan/85 sm:text-[10px]">
          Bogenschützen
        </span>
      </span>
    </span>
  );
}

export function FacebookIcon({ className = 'h-[17px] w-[17px]' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`${className} fill-current block`} aria-hidden="true">
      <path d="M22 12a10 10 0 1 0-11.5 9.9v-7H7.9V12h2.6V9.8c0-2.6 1.6-4 3.9-4 1.1 0 2.3.2 2.3.2v2.5h-1.3c-1.3 0-1.7.8-1.7 1.6V12h2.9l-.5 2.9h-2.4v7A10 10 0 0 0 22 12Z" />
    </svg>
  );
}

export function RingMark({
  size = 'md',
  className = '',
}: {
  size?: 'xs' | 'sm' | 'md' | 'lg';
  className?: string;
}) {
  const sizeClass =
    size === 'xs'
      ? 'h-4 w-4'
      : size === 'sm'
        ? 'h-[22px] w-[22px]'
        : size === 'lg'
          ? 'h-11 w-11'
          : 'h-[34px] w-[34px]';

  return (
    <span
      aria-hidden="true"
      className={`relative inline-block shrink-0 rounded-full border-[1.5px] border-current ${sizeClass} ${className}`}
    >
      <span className="absolute inset-[22%] rounded-full border-[1.5px] border-current" />
      <span className="absolute inset-[44%] rounded-full bg-current" />
    </span>
  );
}

export function Eyebrow({
  children,
  light = false,
  className = '',
}: {
  children: React.ReactNode;
  light?: boolean;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-2.5 font-body text-[12.5px] font-semibold uppercase tracking-[0.16em] ${
        light ? 'text-tan' : 'text-leather'
      } ${className}`}
    >
      <span
        aria-hidden="true"
        className={`h-px w-[22px] ${light ? 'bg-tan' : 'bg-leather'}`}
      />
      {children}
    </span>
  );
}

export function Reveal({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${
        visible ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'
      } ${className}`}
    >
      {children}
    </div>
  );
}

export function PageHero({
  breadcrumb,
  title,
  onNavigate,
}: {
  breadcrumb: string;
  title: string;
  onNavigate: (path: RoutePath) => void;
}) {
  return (
    <section className="bg-ink pb-16 pt-[152px] text-sand md:pt-[160px]">
      <div className="mx-auto max-w-[1180px] px-5 md:px-8">
        <div className="mb-4 text-[13px] text-tan">
          <a
            href="#/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className="transition-colors hover:text-white"
          >
            Startseite
          </a>
          <span className="mx-2 text-tan/70">/</span>
          <span>{breadcrumb}</span>
        </div>
        <h1 className="font-display text-[clamp(32px,5vw,52px)] font-semibold leading-[1.12] text-white">
          {title}
        </h1>
      </div>
    </section>
  );
}

export function CarpoolNote({ className = '' }: { className?: string }) {
  return (
    <div
      className={`flex max-w-[58ch] items-start gap-3 border-l-[3px] border-teal bg-teal/[0.07] px-5 py-4 text-[14px] text-ink-soft ${className}`}
    >
      <RingMark size="sm" className="mt-0.5 text-teal" />
      <span>
        Zu den meisten Turnieren bilden wir Fahrgemeinschaften – so kommt jeder mit, der möchte,
        auch ohne eigenes Auto oder Führerschein. Einfach bei uns melden.
      </span>
    </div>
  );
}

```

## `src/components/TournamentMapCard.tsx`

```tsx
import { useState } from 'react';
import {
  APILoadingStatus,
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
} from '@vis.gl/react-google-maps';
import { Check, Copy, ExternalLink, Loader2, MapPin, Navigation } from 'lucide-react';
import { CLUB_INFO, type RoutePath } from '../data/clubData';
import { Eyebrow } from './Primitives';

function VenueMapContent({
  position,
  venueName,
  venueAddress,
  directionsUrl,
}: {
  position: { lat: number; lng: number };
  venueName: string;
  venueAddress: string;
  directionsUrl: string;
}) {
  const loadingStatus = useApiLoadingStatus();
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [infoOpen, setInfoOpen] = useState(false);

  if (
    loadingStatus === APILoadingStatus.FAILED ||
    loadingStatus === APILoadingStatus.AUTH_FAILURE
  ) {
    return (
      <div className="flex h-[240px] w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-teal/[0.08] to-tan/[0.18] px-6 text-center">
        <MapPin className="h-9 w-9 text-leather" />
        <p className="max-w-[44ch] text-[14.5px] text-ink-soft">
          Die interaktive Karte konnte gerade nicht geladen werden. Du kannst die Navigation aber
          direkt über den Button unten starten.
        </p>
      </div>
    );
  }

  if (
    loadingStatus === APILoadingStatus.LOADING ||
    loadingStatus === APILoadingStatus.NOT_LOADED
  ) {
    return (
      <div className="flex h-[320px] w-full flex-col items-center justify-center gap-3 bg-sand-2 text-ink-soft sm:h-[340px]">
        <Loader2 className="h-6 w-6 animate-spin text-teal" />
        <span className="text-[14px]">Karte wird geladen …</span>
      </div>
    );
  }

  return (
    <div className="h-[320px] w-full bg-sand-2 sm:h-[340px]">
      <GoogleMap
        mapId="DEMO_MAP_ID"
        defaultCenter={position}
        defaultZoom={17}
        defaultMapTypeId="hybrid"
        gestureHandling="cooperative"
        mapTypeControl
        streetViewControl={false}
        fullscreenControl
        internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
        className="h-full w-full"
      >
        <AdvancedMarker
          ref={markerRef}
          position={position}
          title={venueName}
          onClick={() => setInfoOpen(true)}
        >
          <Pin background="#846349" borderColor="#2c3a37" glyphColor="#f2f0ec" />
        </AdvancedMarker>

        {infoOpen && marker && (
          <InfoWindow
            anchor={marker}
            maxWidth={260}
            onCloseClick={() => setInfoOpen(false)}
          >
            <div className="font-body text-ink">
              <div className="font-display text-[15px] font-semibold leading-snug">
                {venueName}
              </div>
              <div className="mt-1 text-[12.5px] text-ink-soft">{venueAddress}</div>
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-teal underline underline-offset-2 hover:text-leather"
              >
                <Navigation className="h-3.5 w-3.5" />
                Route planen
              </a>
            </div>
          </InfoWindow>
        )}
      </GoogleMap>
    </div>
  );
}

export function TournamentMapCard({ onNavigate }: { onNavigate: (path: RoutePath) => void }) {
  const [copied, setCopied] = useState(false);
  const { name, address, query, lat, lng, directionsUrl } = CLUB_INFO.tournamentVenue;
  const apiKey = (import.meta.env.VITE_GOOGLE_MAPS_API_KEY ?? '').trim();
  const position = { lat, lng };

  const openInMapsUrl = `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;

  const handleCopyAddress = async () => {
    const copyText = `${name}, ${address} (${lat}, ${lng})`;
    try {
      await navigator.clipboard.writeText(copyText || query);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = copyText || query;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      try {
        document.execCommand('copy');
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2500);
      } finally {
        document.body.removeChild(textarea);
      }
    }
  };

  return (
    <div className="max-w-[760px] overflow-hidden rounded-[3px] border border-ink/10 bg-white">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-ink/10 px-6 py-5 sm:px-7">
        <div>
          <Eyebrow>Turnierort · 06.11.2027</Eyebrow>
          <h3 className="mt-2.5 flex items-center gap-2 font-display text-[22px] font-semibold text-ink">
            <MapPin className="h-5 w-5 shrink-0 text-leather" />
            {name}
          </h3>
          <p className="mt-1 text-[14.5px] text-ink-soft">{address}</p>
        </div>

        <button
          type="button"
          onClick={handleCopyAddress}
          className="inline-flex cursor-pointer items-center gap-2 rounded-[3px] border border-ink/15 bg-sand px-3.5 py-2 text-[13px] font-semibold text-ink-soft transition-colors hover:border-teal hover:text-teal"
        >
          {copied ? <Check className="h-4 w-4 text-teal" /> : <Copy className="h-4 w-4" />}
          {copied ? 'Kopiert!' : 'Adresse kopieren'}
        </button>
      </div>

      {apiKey ? (
        <APIProvider apiKey={apiKey} language="de" region="DE" libraries={['marker']}>
          <VenueMapContent
            position={position}
            venueName={name}
            venueAddress={address}
            directionsUrl={directionsUrl}
          />
        </APIProvider>
      ) : (
        <div className="flex h-[240px] flex-col items-center justify-center gap-3 bg-gradient-to-br from-teal/[0.08] to-tan/[0.18] px-6 text-center">
          <MapPin className="h-10 w-10 text-leather" />
          <p className="max-w-[42ch] text-[14.5px] text-ink-soft">
            Die interaktive Kartenvorschau ist verfügbar, sobald der Google-Maps-Schlüssel
            eingerichtet ist. Du kannst dich aber direkt über den Button navigieren lassen.
          </p>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-ink/10 bg-sand/50 px-6 py-4 sm:px-7">
        <div className="flex flex-wrap items-center gap-3">
          <a
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-[3px] bg-leather px-5 py-2.5 text-[14px] font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-leather-light"
          >
            <Navigation className="h-4 w-4" />
            Route planen (Google Maps)
          </a>
          <a
            href={openInMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-[3px] border border-teal px-4 py-2.5 text-[14px] font-semibold text-teal transition-colors hover:bg-teal/[0.08]"
          >
            <ExternalLink className="h-4 w-4" />
            In Google Maps öffnen
          </a>
        </div>

        <p className="m-0 text-[12px] text-ink-soft/75">
          Kartenbereitstellung über Google Maps ·{' '}
          <a
            href="#/datenschutz"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/datenschutz');
            }}
            className="text-teal underline underline-offset-2 hover:text-leather"
          >
            Datenschutz
          </a>
        </p>
      </div>
    </div>
  );
}

```

## `src/data/clubData.ts`

```ts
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

```

## `src/index.css`

```css
@import "tailwindcss";

@theme {
  --color-ink: #1e1e1e;
  --color-ink-soft: #2a2b28;
  --color-sand: #f2f0ec;
  --color-sand-2: #e9e5dd;
  --color-teal: #3f524f;
  --color-teal-dark: #2c3a37;
  --color-teal-light: #5d7772;
  --color-leather: #846349;
  --color-leather-light: #a5825f;
  --color-tan: #c6b29a;

  --font-display: 'Fraunces', Georgia, serif;
  --font-body: 'Work Sans', -apple-system, BlinkMacSystemFont, sans-serif;

  --radius-card: 3px;
}

@layer base {
  html {
    scroll-behavior: smooth;
    scroll-padding-top: 84px;
  }

  @media (prefers-reduced-motion: reduce) {
    html {
      scroll-behavior: auto;
    }
    *, *::before, *::after {
      animation-duration: 0.001ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.001ms !important;
    }
  }

  body {
    margin: 0;
    background-color: var(--color-sand);
    color: var(--color-ink);
    font-family: var(--font-body);
    font-size: 16px;
    line-height: 1.6;
    -webkit-font-smoothing: antialiased;
  }

  h1, h2, h3, h4 {
    font-family: var(--font-display);
    font-weight: 600;
    line-height: 1.12;
    letter-spacing: -0.01em;
  }

  @media (pointer: fine) {
    html,
    body {
      cursor: url('/cursor-arrow.svg') 3 3, auto;
    }

    a,
    button,
    select,
    summary,
    [role='button'],
    label[for] {
      cursor: url('/cursor-arrow-pointer.svg') 3 3, pointer !important;
    }

    input[type='text'],
    input[type='email'],
    input[type='search'],
    input[type='tel'],
    input[type='url'],
    input[type='number'],
    textarea {
      cursor: text;
    }

    button:disabled,
    input:disabled,
    select:disabled,
    textarea:disabled {
      cursor: not-allowed !important;
    }
  }
}

```

## `src/lib/bowQuizState.ts`

```ts
export interface QuizBowPreference {
  primary: string;
  alternative?: string;
  experienceLabel?: string;
  trainingType?: 'Erwachsenentraining' | 'Kindertraining';
  showCompoundNote?: boolean;
}

const STORAGE_KEY = 'grossjena_bow_quiz_preference';

export function saveBowPreference(pref: QuizBowPreference): void {
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(pref));
  } catch {
    // Ignore storage errors (e.g. private browsing restrictions)
  }
}

export function loadBowPreference(): QuizBowPreference | null {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as QuizBowPreference;
    if (!parsed || typeof parsed.primary !== 'string') return null;
    return parsed;
  } catch {
    return null;
  }
}

export function clearBowPreference(): void {
  try {
    sessionStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
}

```

## `src/lib/formSubmit.ts`

```ts
import { CLUB_INFO } from '../data/clubData';

export interface FormSubmitResult {
  mode: 'sent' | 'mailto' | 'error';
  message: string;
  mailtoHref?: string;
  summaryText?: string;
}

// Public Web3Forms Form Access Key (designed for client-side form submission)
const DEFAULT_WEB3FORMS_ACCESS_KEY = '884ce653-a4db-4aeb-aed8-85b362aebabf';

export async function submitClubForm(
  subject: string,
  summaryText: string,
  replyToEmail?: string,
): Promise<FormSubmitResult> {
  const accessKey = (
    import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || DEFAULT_WEB3FORMS_ACCESS_KEY
  ).trim();
  const mailtoHref = `mailto:${CLUB_INFO.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(summaryText)}`;

  if (!accessKey) {
    return {
      mode: 'mailto',
      message:
        'Deine Angaben wurden vorbereitet. Klicke auf „Per E-Mail absenden“, um die Nachricht direkt in deinem E-Mail-Programm an den Verein zu schicken, oder kopiere die Zusammenfassung.',
      mailtoHref,
      summaryText,
    };
  }

  try {
    const formData = new FormData();
    formData.append('access_key', accessKey);
    formData.append('subject', subject);
    formData.append('from_name', 'Website-Formular SG Eintracht Großjena');
    if (replyToEmail) {
      formData.append('email', replyToEmail);
      formData.append('replyto', replyToEmail);
    }
    formData.append('message', summaryText);

    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body: formData,
    });
    const data = await response.json();

    if (data.success) {
      return {
        mode: 'sent',
        message: 'Vielen Dank! Deine Angaben wurden erfolgreich an uns übermittelt.',
      };
    }

    return {
      mode: 'error',
      message:
        'Der direkte Versand hat leider nicht geklappt. Du kannst deine Angaben aber direkt per E-Mail-Programm senden oder uns anrufen.',
      mailtoHref,
      summaryText,
    };
  } catch {
    return {
      mode: 'error',
      message:
        'Der direkte Versand hat leider nicht geklappt. Du kannst deine Angaben aber direkt per E-Mail-Programm senden oder uns anrufen.',
      mailtoHref,
      summaryText,
    };
  }
}

```

## `src/lib/router.ts`

```ts
import { useCallback, useEffect, useState } from 'react';
import { ROUTE_TITLES, type RoutePath } from '../data/clubData';

const VALID_ROUTES = new Set<RoutePath>([
  '/',
  '/einladung',
  '/termine',
  '/video',
  '/links',
  '/fuer-einsteiger',
  '/probetraining',
  '/turnier-anmeldung',
  '/impressum',
  '/datenschutz',
  '/admin',
]);

function normalizePath(raw: string): RoutePath {
  const cleaned = raw.replace(/^#/, '').split('?')[0].replace(/\.html$/, '');
  const withSlash = cleaned.startsWith('/') ? cleaned : `/${cleaned}`;
  if (withSlash === '/index' || withSlash === '/') {
    return '/';
  }
  return VALID_ROUTES.has(withSlash as RoutePath) ? (withSlash as RoutePath) : '/';
}

function getCurrentRoute(): RoutePath {
  if (window.location.hash) {
    return normalizePath(window.location.hash);
  }
  return normalizePath(window.location.pathname);
}

export function useHashRouter() {
  const [route, setRoute] = useState<RoutePath>(() => getCurrentRoute());

  useEffect(() => {
    const onHashChange = () => {
      const next = getCurrentRoute();
      setRoute(next);
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    document.title = ROUTE_TITLES[route];
  }, [route]);

  const navigate = useCallback((path: RoutePath) => {
    const targetHash = path === '/' ? '#/' : `#${path}`;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    setRoute(path);
  }, []);

  return { route, navigate };
}

```

## `src/lib/tournaments.ts`

```ts
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

export type HomeTournamentId = 'april-2027' | 'november-2027';
export type AgeClass = 'U12' | 'U18' | 'Erwachsene';
export type Gender = 'männlich' | 'weiblich';
export type BowClass =
  | 'Langbogen'
  | 'Recurve blank'
  | 'Recurve Visier'
  | 'Compound'
  | 'Compound blank';

export interface HomeTournamentInfo {
  id: HomeTournamentId;
  shortLabel: string;
  title: string;
  dateLabel: string;
  subtitle: string;
  pdfSlug: string;
  /** Optional static switch if registrations should be paused site-wide */
  registrationClosed?: boolean;
}

export const HOME_TOURNAMENTS: HomeTournamentInfo[] = [
  {
    id: 'april-2027',
    shortLabel: 'April 2027',
    title: 'Landesmeisterschaft Feldbogen',
    dateLabel: '10.–11.04.2027',
    subtitle: 'Landesmeisterschaft Feldbogen des BSSA in Großjena',
    pdfSlug: 'landesmeisterschaft-feldbogen-april-2027',
  },
  {
    id: 'november-2027',
    shortLabel: 'November 2027',
    title: '3D Bogenjagd-Turnier',
    dateLabel: '06.11.2027',
    subtitle: 'Unser eigenes 3D Bogenjagd-Turnier in Großjena (unter Vorbehalt)',
    pdfSlug: '3d-bogenjagd-turnier-november-2027',
  },
];

export const AGE_CLASSES: AgeClass[] = ['U12', 'U18', 'Erwachsene'];
export const GENDERS: Gender[] = ['männlich', 'weiblich'];
export const BOW_CLASSES: BowClass[] = [
  'Langbogen',
  'Recurve blank',
  'Recurve Visier',
  'Compound',
  'Compound blank',
];

export const MAX_NAME_LENGTH = 120;
export const MAX_POINTS = 5000;
export const MAX_X_COUNT = 500;
export const MAX_PARTICIPANTS_LIMIT = 2000;

export interface TournamentConfig {
  tournamentId: HomeTournamentId;
  registrationClosed: boolean;
  /** 0 = unbegrenzt */
  maxParticipants: number;
}

export interface RegistrationRecord {
  id: string;
  tournamentId: HomeTournamentId;
  name: string;
  email?: string;
  ageClass: AgeClass;
  gender: Gender;
  bowClass: BowClass;
  points: number;
  xCount: number;
  source: 'email' | 'local';
}

export interface RankedRegistration extends RegistrationRecord {
  rank: number;
}

export interface ParsedEmailParticipant {
  name: string;
  ageClass: AgeClass;
  gender: Gender;
  bowClass: BowClass;
}

export function getTournamentInfo(id: HomeTournamentId): HomeTournamentInfo {
  return HOME_TOURNAMENTS.find((t) => t.id === id) ?? HOME_TOURNAMENTS[1];
}

export function defaultTournamentConfig(tournamentId: HomeTournamentId): TournamentConfig {
  return {
    tournamentId,
    registrationClosed: false,
    maxParticipants: 0,
  };
}

export function clampMaxParticipants(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.max(0, Math.min(MAX_PARTICIPANTS_LIMIT, Math.round(value)));
}

export function clampScore(value: number, max: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.max(0, Math.min(max, Math.round(value)));
}

export function makeSafeId(prefix: string): string {
  const rand =
    typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID().replace(/[^a-zA-Z0-9-]/g, '')
      : `${Date.now()}-${Math.floor(Math.random() * 1e9)}`;
  return `${prefix}-${rand}`.slice(0, 120);
}

const OFFLINE_CONFIG_PREFIX = 'grossjena_admin_config_';
const OFFLINE_KEY_PREFIX = 'grossjena_admin_offline_';

export function loadOfflineConfig(tournamentId: HomeTournamentId): TournamentConfig {
  try {
    const raw = localStorage.getItem(`${OFFLINE_CONFIG_PREFIX}${tournamentId}`);
    if (!raw) return defaultTournamentConfig(tournamentId);
    const parsed = JSON.parse(raw) as Partial<TournamentConfig>;
    return {
      tournamentId,
      registrationClosed: parsed.registrationClosed === true,
      maxParticipants: clampMaxParticipants(Number(parsed.maxParticipants ?? 0)),
    };
  } catch {
    return defaultTournamentConfig(tournamentId);
  }
}

export function saveOfflineConfig(config: TournamentConfig): void {
  try {
    localStorage.setItem(
      `${OFFLINE_CONFIG_PREFIX}${config.tournamentId}`,
      JSON.stringify({
        tournamentId: config.tournamentId,
        registrationClosed: config.registrationClosed === true,
        maxParticipants: clampMaxParticipants(config.maxParticipants),
      }),
    );
  } catch {
    // Ignore storage quota errors
  }
}

export function loadOfflineMirror(tournamentId: HomeTournamentId): RegistrationRecord[] {
  try {
    const raw = localStorage.getItem(`${OFFLINE_KEY_PREFIX}${tournamentId}`);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((item): item is Record<string, unknown> => !!item && typeof item === 'object')
      .filter((item) => typeof item.name === 'string' && item.name.trim().length > 0)
      .map((item) => ({
        id:
          typeof item.id === 'string' && /^[a-zA-Z0-9_-]+$/.test(item.id)
            ? item.id.slice(0, 120)
            : makeSafeId('loc'),
        tournamentId,
        name: String(item.name).trim().slice(0, MAX_NAME_LENGTH),
        ...(typeof item.email === 'string' ? { email: item.email.slice(0, 200) } : {}),
        ageClass: AGE_CLASSES.includes(item.ageClass as AgeClass)
          ? (item.ageClass as AgeClass)
          : 'Erwachsene',
        gender: GENDERS.includes(item.gender as Gender)
          ? (item.gender as Gender)
          : 'männlich',
        bowClass: BOW_CLASSES.includes(item.bowClass as BowClass)
          ? (item.bowClass as BowClass)
          : 'Langbogen',
        points: clampScore(Number(item.points), MAX_POINTS),
        xCount: clampScore(Number(item.xCount), MAX_X_COUNT),
        source: item.source === 'email' || item.source === 'public' ? 'email' : 'local',
      }));
  } catch {
    return [];
  }
}

export function saveOfflineMirror(
  tournamentId: HomeTournamentId,
  entries: RegistrationRecord[],
): void {
  try {
    localStorage.setItem(`${OFFLINE_KEY_PREFIX}${tournamentId}`, JSON.stringify(entries));
  } catch {
    // Ignore storage quota errors
  }
}

function normalizeAgeClass(raw: string): AgeClass {
  const v = raw.trim().toLowerCase();
  if (v.includes('u12')) return 'U12';
  if (v.includes('u18')) return 'U18';
  return 'Erwachsene';
}

function normalizeGender(raw: string): Gender {
  const v = raw.trim().toLowerCase();
  if (v.startsWith('w') || v.includes('weib') || v.includes('frau')) return 'weiblich';
  return 'männlich';
}

function normalizeBowClass(raw: string): BowClass {
  const v = raw.trim().toLowerCase();
  if (v.includes('compound') && v.includes('blank')) return 'Compound blank';
  if (v.includes('compound')) return 'Compound';
  if (v.includes('recurve') && v.includes('visier')) return 'Recurve Visier';
  if (v.includes('recurve')) return 'Recurve blank';
  return 'Langbogen';
}

/**
 * Parses participant lines copied from Web3Forms registration emails:
 * e.g. "1. Name: Max Mustermann, Altersklasse: Erwachsene, Geschlecht: männlich, Bogenklasse: Langbogen"
 */
export function parseEmailParticipants(rawText: string): ParsedEmailParticipant[] {
  const results: ParsedEmailParticipant[] = [];
  const lines = rawText.split(/\r?\n/);
  const pattern =
    /Name\s*:\s*([^,;]+)[,;]\s*Altersklasse\s*:\s*([^,;]+)[,;]\s*Geschlecht\s*:\s*([^,;]+)[,;]\s*Bogenklasse\s*:\s*([^,;\r\n]+)/i;

  for (const line of lines) {
    const match = line.match(pattern);
    if (!match) continue;
    const name = match[1].trim().slice(0, MAX_NAME_LENGTH);
    if (!name) continue;
    results.push({
      name,
      ageClass: normalizeAgeClass(match[2]),
      gender: normalizeGender(match[3]),
      bowClass: normalizeBowClass(match[4]),
    });
  }
  return results;
}

export function getGroupKey(p: Pick<RegistrationRecord, 'ageClass' | 'gender' | 'bowClass'>): string {
  return `${p.ageClass} · ${p.gender} · ${p.bowClass}`;
}

export function compareGroups(
  a: Pick<RegistrationRecord, 'ageClass' | 'gender' | 'bowClass'>,
  b: Pick<RegistrationRecord, 'ageClass' | 'gender' | 'bowClass'>,
): number {
  const ageDiff = AGE_CLASSES.indexOf(a.ageClass) - AGE_CLASSES.indexOf(b.ageClass);
  if (ageDiff !== 0) return ageDiff;
  const genderDiff = GENDERS.indexOf(a.gender) - GENDERS.indexOf(b.gender);
  if (genderDiff !== 0) return genderDiff;
  return BOW_CLASSES.indexOf(a.bowClass) - BOW_CLASSES.indexOf(b.bowClass);
}

export function rankGroup(list: RegistrationRecord[]): RankedRegistration[] {
  const sorted = [...list].sort(
    (a, b) => b.points - a.points || b.xCount - a.xCount || a.name.localeCompare(b.name, 'de'),
  );
  let rank = 0;
  let prev: RegistrationRecord | null = null;
  return sorted.map((p, idx) => {
    if (prev === null || p.points !== prev.points || p.xCount !== prev.xCount) {
      rank = idx + 1;
    }
    prev = p;
    return { ...p, rank };
  });
}

export interface GroupedResults {
  key: string;
  ageClass: AgeClass;
  gender: Gender;
  bowClass: BowClass;
  entries: RankedRegistration[];
}

export function buildGroupedResults(entries: RegistrationRecord[]): GroupedResults[] {
  const map = new Map<string, RegistrationRecord[]>();
  for (const entry of entries) {
    const key = getGroupKey(entry);
    const list = map.get(key) ?? [];
    list.push(entry);
    map.set(key, list);
  }
  const groups: GroupedResults[] = [];
  for (const [key, list] of map.entries()) {
    const sample = list[0];
    groups.push({
      key,
      ageClass: sample.ageClass,
      gender: sample.gender,
      bowClass: sample.bowClass,
      entries: rankGroup(list),
    });
  }
  groups.sort(compareGroups);
  return groups;
}

export function exportTournamentPdf(
  tournament: HomeTournamentInfo,
  entries: RegistrationRecord[],
): void {
  const docPdf = new jsPDF();
  docPdf.setFontSize(15);
  docPdf.text(`Ergebnisse ${tournament.title} – SG Eintracht Großjena e.V.`, 14, 18);
  docPdf.setFontSize(10);
  docPdf.text(
    `Termin: ${tournament.dateLabel}  ·  Stand: ${new Date().toLocaleDateString('de-DE')}  ·  ${entries.length} Teilnehmer`,
    14,
    25,
  );

  const groups = buildGroupedResults(entries);
  let y = 34;

  for (const group of groups) {
    if (y > 255) {
      docPdf.addPage();
      y = 20;
    }
    docPdf.setFontSize(11.5);
    docPdf.setTextColor(30, 30, 30);
    docPdf.text(group.key, 14, y);
    autoTable(docPdf, {
      startY: y + 3,
      head: [['Platz', 'Name', 'Punkte', 'X']],
      body: group.entries.map((p) => [`${p.rank}.`, p.name, String(p.points), String(p.xCount)]),
      theme: 'grid',
      styles: { fontSize: 10 },
      headStyles: { fillColor: [63, 82, 79] },
      margin: { left: 14, right: 14 },
    });
    const lastY = (docPdf as unknown as { lastAutoTable?: { finalY?: number } }).lastAutoTable
      ?.finalY;
    y = (lastY ?? y + 20) + 11;
  }

  docPdf.save(`ergebnisse-${tournament.pdfSlug}.pdf`);
}

export function exportTournamentCsv(
  tournament: HomeTournamentInfo,
  entries: RegistrationRecord[],
): void {
  const groups = buildGroupedResults(entries);
  const rows: string[][] = [
    ['Altersklasse', 'Geschlecht', 'Bogenklasse', 'Platz', 'Name', 'Punkte', 'X', 'Quelle'],
  ];
  for (const g of groups) {
    for (const p of g.entries) {
      rows.push([
        p.ageClass,
        p.gender,
        p.bowClass,
        String(p.rank),
        p.name,
        String(p.points),
        String(p.xCount),
        p.source === 'email' ? 'E-Mail-Import' : 'Manuell / Vor Ort',
      ]);
    }
  }
  const csv =
    '\uFEFF' +
    rows
      .map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(';'))
      .join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `ergebnisse-${tournament.pdfSlug}.csv`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

```

## `src/main.tsx`

```tsx
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// Tier-1 Google Maps Platform quota & auth error listener
(window as unknown as { gm_authFailure?: () => void }).gm_authFailure = () => {
  window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
};
const origConsoleError = console.error;
console.error = (...args: unknown[]) => {
  origConsoleError.apply(console, args);
  const msg = args.map((a) => String(a)).join(' ');
  if (msg.includes('OverQuotaMapError') || msg.includes('QuotaExceededError')) {
    window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
  }
};

createRoot(document.getElementById('root')!).render(<App />);

```

## `src/pages/AdminPage.tsx`

```tsx
import React, { useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  ClipboardPaste,
  Download,
  FileSpreadsheet,
  FileText,
  HardDrive,
  Lock,
  Plus,
  Search,
  Trash2,
  Unlock,
  Upload,
} from 'lucide-react';
import type { RoutePath } from '../data/clubData';
import {
  AGE_CLASSES,
  BOW_CLASSES,
  buildGroupedResults,
  clampMaxParticipants,
  clampScore,
  exportTournamentCsv,
  exportTournamentPdf,
  GENDERS,
  getTournamentInfo,
  HOME_TOURNAMENTS,
  loadOfflineConfig,
  loadOfflineMirror,
  makeSafeId,
  MAX_NAME_LENGTH,
  MAX_PARTICIPANTS_LIMIT,
  MAX_POINTS,
  MAX_X_COUNT,
  parseEmailParticipants,
  saveOfflineConfig,
  saveOfflineMirror,
  type AgeClass,
  type BowClass,
  type Gender,
  type HomeTournamentId,
  type RegistrationRecord,
  type TournamentConfig,
} from '../lib/tournaments';
import { Eyebrow, PageHero, Reveal } from '../components/Primitives';

const ADMIN_UNLOCK_KEY = 'grossjena_admin_unlocked';
// SHA-256 hex digest of the local Admin password (no plaintext secret in source)
const ADMIN_PW_HASH = 'cb3e7d6c5b98b5cb15d95742a030e8b4db511335e6ed920a4233defd1c9607af';

async function sha256Hex(value: string): Promise<string> {
  const encoded = new TextEncoder().encode(value);
  const digest = await crypto.subtle.digest('SHA-256', encoded);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

function readStoredUnlock(): boolean {
  try {
    return sessionStorage.getItem(ADMIN_UNLOCK_KEY) === '1';
  } catch {
    return false;
  }
}

export function AdminPage({ onNavigate }: { onNavigate: (path: RoutePath) => void }) {
  const [pwUnlocked, setPwUnlocked] = useState<boolean>(() => readStoredUnlock());
  const [pwInput, setPwInput] = useState('');
  const [pwError, setPwError] = useState<string | null>(null);
  const [pwChecking, setPwChecking] = useState(false);

  const [selectedTournament, setSelectedTournament] = useState<HomeTournamentId | null>(null);
  const [counts, setCounts] = useState<Record<HomeTournamentId, number>>({
    'april-2027': loadOfflineMirror('april-2027').length,
    'november-2027': loadOfflineMirror('november-2027').length,
  });
  const [configs, setConfigs] = useState<Record<HomeTournamentId, TournamentConfig>>({
    'april-2027': loadOfflineConfig('april-2027'),
    'november-2027': loadOfflineConfig('november-2027'),
  });
  const [limitInput, setLimitInput] = useState('0');
  const [configMsg, setConfigMsg] = useState<string | null>(null);

  // Scoring state
  const [entries, setEntries] = useState<RegistrationRecord[]>([]);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);
  const [clearConfirm, setClearConfirm] = useState(false);

  // Filters
  const [search, setSearch] = useState('');
  const [filterAge, setFilterAge] = useState<AgeClass | 'ALLE'>('ALLE');
  const [filterBow, setFilterBow] = useState<BowClass | 'ALLE'>('ALLE');

  // Add walk-in form
  const [newName, setNewName] = useState('');
  const [newAge, setNewAge] = useState<AgeClass>('Erwachsene');
  const [newGender, setNewGender] = useState<Gender>('männlich');
  const [newBow, setNewBow] = useState<BowClass>('Langbogen');
  const [newPoints, setNewPoints] = useState('0');
  const [newX, setNewX] = useState('0');
  const [formMsg, setFormMsg] = useState<string | null>(null);

  // Email paste importer
  const [showEmailImport, setShowEmailImport] = useState(false);
  const [emailPasteText, setEmailPasteText] = useState('');
  const [emailImportMsg, setEmailImportMsg] = useState<string | null>(null);

  const importInputRef = useRef<HTMLInputElement>(null);

  const openTournament = (tournamentId: HomeTournamentId) => {
    const localEntries = loadOfflineMirror(tournamentId);
    const localConfig = loadOfflineConfig(tournamentId);
    setEntries(localEntries);
    setCounts((prev) => ({ ...prev, [tournamentId]: localEntries.length }));
    setConfigs((prev) => ({ ...prev, [tournamentId]: localConfig }));
    setLimitInput(String(localConfig.maxParticipants));
    setStatusMsg(null);
    setConfigMsg(null);
    setFormMsg(null);
    setEmailImportMsg(null);
    setSearch('');
    setFilterAge('ALLE');
    setFilterBow('ALLE');
    setDeleteConfirmId(null);
    setClearConfirm(false);
    setSelectedTournament(tournamentId);
  };

  const handlePasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = pwInput.trim();
    if (!trimmed) {
      setPwError('Bitte das Passwort eingeben.');
      return;
    }
    setPwChecking(true);
    setPwError(null);
    try {
      const hash = await sha256Hex(trimmed);
      if (hash === ADMIN_PW_HASH) {
        try {
          sessionStorage.setItem(ADMIN_UNLOCK_KEY, '1');
        } catch {
          // Ignore storage restrictions
        }
        setPwUnlocked(true);
        setPwInput('');
      } else {
        setPwError('Falsches Passwort. Bitte erneut versuchen.');
      }
    } catch {
      setPwError('Passwortprüfung konnte im Browser nicht durchgeführt werden.');
    } finally {
      setPwChecking(false);
    }
  };

  const handleLock = () => {
    try {
      sessionStorage.removeItem(ADMIN_UNLOCK_KEY);
    } catch {
      // Ignore storage restrictions
    }
    setPwUnlocked(false);
    setPwInput('');
    setPwError(null);
    setSelectedTournament(null);
  };

  const persistEntries = (tournamentId: HomeTournamentId, next: RegistrationRecord[]) => {
    setEntries(next);
    saveOfflineMirror(tournamentId, next);
    setCounts((prev) => ({ ...prev, [tournamentId]: next.length }));
  };

  const handleSaveLimit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTournament) return;
    const parsedMax = clampMaxParticipants(Number(limitInput));
    const nextConfig: TournamentConfig = {
      ...configs[selectedTournament],
      maxParticipants: parsedMax,
    };
    setConfigs((prev) => ({ ...prev, [selectedTournament]: nextConfig }));
    saveOfflineConfig(nextConfig);
    setLimitInput(String(parsedMax));
    setConfigMsg(
      parsedMax === 0
        ? 'Teilnehmerlimit entfernt (lokal gespeichert).'
        : `Teilnehmerlimit auf ${parsedMax} Personen gesetzt (lokal gespeichert).`,
    );
  };

  const handleToggleRegistrationClosed = () => {
    if (!selectedTournament) return;
    const current = configs[selectedTournament];
    const nextClosed = !current.registrationClosed;
    const nextConfig: TournamentConfig = {
      ...current,
      registrationClosed: nextClosed,
    };
    setConfigs((prev) => ({ ...prev, [selectedTournament]: nextConfig }));
    saveOfflineConfig(nextConfig);
    setConfigMsg(
      nextClosed
        ? 'Status lokal auf „Anmeldung geschlossen“ gesetzt.'
        : 'Status lokal auf „Anmeldung offen“ gesetzt.',
    );
  };

  const handleAddParticipant = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTournament) return;
    const cleanName = newName.trim().slice(0, MAX_NAME_LENGTH);
    if (!cleanName) {
      setFormMsg('Bitte einen Namen eingeben.');
      return;
    }

    const record: RegistrationRecord = {
      id: makeSafeId('loc'),
      tournamentId: selectedTournament,
      name: cleanName,
      ageClass: newAge,
      gender: newGender,
      bowClass: newBow,
      points: clampScore(Number(newPoints), MAX_POINTS),
      xCount: clampScore(Number(newX), MAX_X_COUNT),
      source: 'local',
    };

    persistEntries(selectedTournament, [...entries, record]);
    setNewName('');
    setNewPoints('0');
    setNewX('0');
    setFormMsg(`${cleanName} wurde hinzugefügt.`);
  };

  const handleImportEmailText = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTournament) return;
    const parsed = parseEmailParticipants(emailPasteText);
    if (parsed.length === 0) {
      setEmailImportMsg(
        'Keine Teilnehmer erkannt. Bitte die Zeilen direkt aus der Anmelde-E-Mail kopieren (z. B. „1. Name: …, Altersklasse: …, Geschlecht: …, Bogenklasse: …“).',
      );
      return;
    }

    const added: RegistrationRecord[] = parsed.map((p) => ({
      id: makeSafeId('eml'),
      tournamentId: selectedTournament,
      name: p.name,
      ageClass: p.ageClass,
      gender: p.gender,
      bowClass: p.bowClass,
      points: 0,
      xCount: 0,
      source: 'email',
    }));

    persistEntries(selectedTournament, [...entries, ...added]);
    setEmailPasteText('');
    setEmailImportMsg(
      `${added.length} Teilnehmer aus der E-Mail übernommen und einsortiert.`,
    );
  };

  const handleScoreChange = (
    id: string,
    field: 'points' | 'xCount',
    rawValue: string,
  ) => {
    if (!selectedTournament) return;
    const max = field === 'points' ? MAX_POINTS : MAX_X_COUNT;
    const parsed = clampScore(Number(rawValue), max);
    const next = entries.map((item) => (item.id === id ? { ...item, [field]: parsed } : item));
    persistEntries(selectedTournament, next);
  };

  const handleDeleteParticipant = (id: string) => {
    if (!selectedTournament) return;
    persistEntries(
      selectedTournament,
      entries.filter((item) => item.id !== id),
    );
    setDeleteConfirmId(null);
    setStatusMsg('Teilnehmer gelöscht.');
  };

  const handleClearAll = () => {
    if (!selectedTournament) return;
    persistEntries(selectedTournament, []);
    setClearConfirm(false);
    setStatusMsg('Alle Einträge dieses Turniers wurden gelöscht.');
  };

  const handleExportJson = () => {
    if (!selectedTournament) return;
    const t = getTournamentInfo(selectedTournament);
    const blob = new Blob([JSON.stringify(entries, null, 2)], {
      type: 'application/json;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `backup-${t.pdfSlug}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleImportJson = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !selectedTournament) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text) as RegistrationRecord[];
      if (!Array.isArray(parsed)) throw new Error('Ungültiges Format');
      const normalized: RegistrationRecord[] = parsed
        .filter((item) => item && typeof item.name === 'string' && item.name.trim())
        .map((item) => ({
          id:
            typeof item.id === 'string' && /^[a-zA-Z0-9_-]+$/.test(item.id)
              ? item.id.slice(0, 120)
              : makeSafeId('imp'),
          tournamentId: selectedTournament,
          name: item.name.trim().slice(0, MAX_NAME_LENGTH),
          ageClass: AGE_CLASSES.includes(item.ageClass) ? item.ageClass : 'Erwachsene',
          gender: GENDERS.includes(item.gender) ? item.gender : 'männlich',
          bowClass: BOW_CLASSES.includes(item.bowClass) ? item.bowClass : 'Langbogen',
          points: clampScore(Number(item.points), MAX_POINTS),
          xCount: clampScore(Number(item.xCount), MAX_X_COUNT),
          source: item.source === 'email' ? 'email' : 'local',
        }));
      const mergedMap = new Map<string, RegistrationRecord>();
      for (const existing of entries) mergedMap.set(existing.id, existing);
      for (const imported of normalized) mergedMap.set(imported.id, imported);
      persistEntries(selectedTournament, Array.from(mergedMap.values()));
      setStatusMsg(`${normalized.length} Einträge aus Backup geladen.`);
    } catch {
      setStatusMsg('Die Backup-Datei konnte nicht gelesen werden.');
    } finally {
      e.target.value = '';
    }
  };

  const filteredEntries = useMemo(() => {
    const q = search.trim().toLowerCase();
    return entries.filter((item) => {
      if (filterAge !== 'ALLE' && item.ageClass !== filterAge) return false;
      if (filterBow !== 'ALLE' && item.bowClass !== filterBow) return false;
      if (q && !item.name.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [entries, search, filterAge, filterBow]);

  const groupedResults = useMemo(() => buildGroupedResults(filteredEntries), [filteredEntries]);
  const currentTournament = selectedTournament ? getTournamentInfo(selectedTournament) : null;

  return (
    <main>
      <PageHero
        breadcrumb="Admin"
        title="Admin-Bereich & Turnier-Auswertung"
        onNavigate={onNavigate}
      />

      <section className="py-[56px] md:py-[84px]">
        <div className="mx-auto max-w-[1180px] px-5 md:px-8">
          {!pwUnlocked ? (
            <Reveal className="max-w-[520px]">
              <div className="rounded-[3px] border border-ink/10 bg-white p-7 shadow-[0_18px_40px_-28px_rgba(30,30,30,0.22)] sm:p-9">
                <div className="mb-4 inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.12em] text-leather">
                  <Lock className="h-4 w-4" />
                  Geschützter Vereinsbereich
                </div>
                <h2 className="font-display text-[26px] font-semibold text-ink">
                  Passwort für die Turnier-Auswertung
                </h2>
                <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">
                  Gib das Vereinspasswort ein, um das lokale Auswertungstool für die
                  Landesmeisterschaft im April und das 3D Bogenjagd-Turnier im November zu öffnen –
                  komplett offline nutzbar.
                </p>

                <form onSubmit={handlePasswordSubmit} className="mt-6 space-y-4">
                  <div>
                    <label
                      htmlFor="admin-password"
                      className="mb-1.5 block text-[13px] font-semibold text-ink"
                    >
                      Passwort
                    </label>
                    <input
                      id="admin-password"
                      type="password"
                      autoComplete="current-password"
                      autoFocus
                      required
                      value={pwInput}
                      onChange={(e) => {
                        setPwInput(e.target.value);
                        if (pwError) setPwError(null);
                      }}
                      placeholder="Passwort eingeben"
                      className="w-full rounded-[3px] border border-ink/20 bg-sand px-3.5 py-2.5 text-[15px] text-ink focus:border-teal focus:bg-white focus:outline-none"
                    />
                  </div>

                  {pwError && (
                    <div className="rounded-[3px] border border-red-200 bg-red-50 px-3.5 py-2.5 text-[13.5px] text-red-900">
                      {pwError}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={pwChecking}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-[3px] bg-teal px-5 py-3 text-[14.5px] font-semibold text-white transition-colors hover:bg-teal-dark disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <Lock className="h-4 w-4" />
                    {pwChecking ? 'Prüfung läuft …' : 'Entsperren'}
                  </button>
                </form>

                <p className="mt-5 text-[13px] text-ink-soft">
                  Alle Listen, Punkte und Exporte bleiben komplett lokal in diesem Browser
                  gespeichert – ohne Cloud-Datenbank und auch ohne Internetverbindung im Wald.
                </p>
              </div>
            </Reveal>
          ) : selectedTournament === null ? (
            /* Tournament Picker */
            <div>
              <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <Eyebrow>Turnier auswählen</Eyebrow>
                  <h2 className="mt-3 font-display text-[clamp(26px,3.4vw,38px)] font-semibold text-ink">
                    Welches Turnier möchtest du auswerten?
                  </h2>
                  <p className="mt-2 max-w-[60ch] text-[15px] text-ink-soft">
                    Wähle das gewünschte Turnier – alle eingetragenen oder aus der Anmelde-E-Mail
                    eingefügten Teilnehmer werden automatisch nach Altersklasse, Geschlecht und
                    Bogenklasse sortiert.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 text-[13px]">
                  <span className="inline-flex items-center gap-1.5 rounded-[3px] border border-teal/30 bg-teal/[0.08] px-3 py-1.5 font-semibold text-teal-dark">
                    <HardDrive className="h-3.5 w-3.5" />
                    Lokal im Browser (offline)
                  </span>

                  <button
                    type="button"
                    onClick={handleLock}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-[3px] border border-ink/15 bg-white px-3 py-1.5 font-semibold text-ink-soft transition-colors hover:border-ink/30 hover:text-ink"
                  >
                    <Lock className="h-3.5 w-3.5" />
                    Sperren
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                {HOME_TOURNAMENTS.map((t) => {
                  const cfg = configs[t.id];
                  const tLimitHit = cfg.maxParticipants > 0 && counts[t.id] >= cfg.maxParticipants;
                  const tClosed = cfg.registrationClosed || tLimitHit;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => openTournament(t.id)}
                      className="group flex cursor-pointer flex-col items-start justify-between rounded-[3px] border border-ink/12 bg-white p-7 text-left transition-all hover:-translate-y-0.5 hover:border-teal hover:shadow-[0_18px_36px_-22px_rgba(30,30,30,0.28)]"
                    >
                      <div className="w-full">
                        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-[0.1em] text-teal">
                            <Calendar className="h-3.5 w-3.5" />
                            {t.dateLabel}
                          </span>
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className={`rounded-[3px] px-2 py-1 text-[11.5px] font-semibold ${
                                tClosed
                                  ? 'bg-red-100 text-red-800'
                                  : 'bg-teal/12 text-teal-dark'
                              }`}
                            >
                              {cfg.registrationClosed
                                ? 'Geschlossen'
                                : tLimitHit
                                  ? 'Limit erreicht'
                                  : 'Offen'}
                            </span>
                            <span className="rounded-[3px] bg-sand-2 px-2.5 py-1 text-[12.5px] font-semibold text-ink">
                              {counts[t.id]}
                              {cfg.maxParticipants > 0 ? ` / ${cfg.maxParticipants}` : ''} erfasst
                            </span>
                          </div>
                        </div>
                        <h3 className="font-display text-[24px] font-semibold text-ink transition-colors group-hover:text-teal">
                          {t.title}
                        </h3>
                        <p className="mt-2 text-[14.5px] text-ink-soft">{t.subtitle}</p>
                      </div>
                      <span className="mt-6 inline-block text-[14px] font-semibold text-leather underline underline-offset-4 transition-colors group-hover:text-teal">
                        Auswertung öffnen
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          ) : (
            /* Scoring Tool */
            currentTournament && (
              <div>
                <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-ink/10 pb-5">
                  <div>
                    <button
                      type="button"
                      onClick={() => setSelectedTournament(null)}
                      className="mb-2 inline-flex cursor-pointer items-center gap-1.5 text-[13.5px] font-semibold text-teal transition-colors hover:text-leather"
                    >
                      <ArrowLeft className="h-4 w-4" />
                      Turnier wechseln
                    </button>
                    <h2 className="font-display text-[clamp(24px,3.2vw,34px)] font-semibold text-ink">
                      {currentTournament.title}
                    </h2>
                    <p className="mt-1 text-[14px] text-ink-soft">
                      {currentTournament.dateLabel} &middot; {entries.length} Teilnehmer erfasst
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 text-[13px]">
                    <span className="inline-flex items-center gap-1.5 rounded-[3px] border border-teal/30 bg-teal/[0.08] px-3 py-1.5 font-semibold text-teal-dark">
                      <HardDrive className="h-3.5 w-3.5" />
                      Lokal im Browser (offline)
                    </span>

                    <button
                      type="button"
                      onClick={handleLock}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-[3px] border border-ink/15 bg-white px-3 py-1.5 font-semibold text-ink-soft transition-colors hover:border-ink/30 hover:text-ink"
                    >
                      <Lock className="h-3.5 w-3.5" />
                      Sperren
                    </button>
                  </div>
                </div>

                {statusMsg && (
                  <div className="mb-5 rounded-[3px] border border-teal/25 bg-teal/[0.07] px-4 py-2.5 text-[13.5px] text-ink">
                    {statusMsg}
                  </div>
                )}

                {/* Local Limit & Registration Status Control */}
                {(() => {
                  const cfg = configs[currentTournament.id];
                  const limitHit = cfg.maxParticipants > 0 && entries.length >= cfg.maxParticipants;
                  const closed = cfg.registrationClosed || limitHit;
                  return (
                    <div className="mb-6 rounded-[3px] border border-ink/12 bg-white p-5 sm:p-6">
                      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                        <h3 className="m-0 font-body text-[14px] font-bold uppercase tracking-[0.06em] text-leather">
                          Teilnehmerlimit &amp; Anmeldestatus
                        </h3>
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-[3px] border px-3 py-1 text-[12.5px] font-semibold ${
                            closed
                              ? 'border-red-200 bg-red-50 text-red-800'
                              : 'border-teal/30 bg-teal/[0.08] text-teal-dark'
                          }`}
                        >
                          {cfg.registrationClosed ? (
                            <>
                              <Lock className="h-3.5 w-3.5" />
                              Anmeldung geschlossen (lokale Notiz)
                            </>
                          ) : limitHit ? (
                            <>
                              <Lock className="h-3.5 w-3.5" />
                              Limit erreicht ({entries.length} / {cfg.maxParticipants})
                            </>
                          ) : (
                            <>
                              <CheckCircle2 className="h-3.5 w-3.5" />
                              Offen
                            </>
                          )}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-end justify-between gap-4">
                        <form onSubmit={handleSaveLimit} className="flex flex-wrap items-end gap-3">
                          <div>
                            <label
                              htmlFor="adm-max-participants"
                              className="mb-1 block text-[12px] font-semibold text-ink-soft"
                            >
                              Maximale Teilnehmerzahl (0 = unbegrenzt)
                            </label>
                            <input
                              id="adm-max-participants"
                              type="number"
                              min={0}
                              max={MAX_PARTICIPANTS_LIMIT}
                              value={limitInput}
                              onChange={(e) => setLimitInput(e.target.value)}
                              placeholder="z. B. 60"
                              className="w-[150px] rounded-[3px] border border-ink/[0.18] bg-sand px-3 py-2 text-[14px] text-ink focus:border-teal focus:bg-white focus:outline-none"
                            />
                          </div>
                          <button
                            type="submit"
                            className="inline-flex cursor-pointer items-center gap-1.5 rounded-[3px] border border-teal bg-white px-4 py-2 text-[13.5px] font-semibold text-teal transition-colors hover:bg-teal hover:text-white"
                          >
                            Limit speichern
                          </button>
                        </form>

                        <button
                          type="button"
                          onClick={handleToggleRegistrationClosed}
                          className={`inline-flex cursor-pointer items-center gap-2 rounded-[3px] px-4 py-2.5 text-[14px] font-semibold text-white transition-colors ${
                            cfg.registrationClosed
                              ? 'bg-teal hover:bg-teal-dark'
                              : 'bg-red-700 hover:bg-red-800'
                          }`}
                        >
                          {cfg.registrationClosed ? (
                            <>
                              <Unlock className="h-4 w-4" />
                              Anmeldung wieder öffnen
                            </>
                          ) : (
                            <>
                              <Lock className="h-4 w-4" />
                              Anmeldung schließen
                            </>
                          )}
                        </button>
                      </div>

                      <p className="mt-3 mb-0 text-[13px] text-ink-soft">
                        Aktuell erfasst: <strong>{entries.length}</strong>
                        {cfg.maxParticipants > 0
                          ? ` von maximal ${cfg.maxParticipants} Plätzen`
                          : ' (kein Limit aktiv)'}
                        . Hinweis: Ohne Online-Datenbank gilt dieser Status nur lokal auf deinem
                        Gerät.
                      </p>

                      {configMsg && (
                        <p className="mt-2 mb-0 text-[13px] font-medium text-teal-dark">
                          {configMsg}
                        </p>
                      )}
                    </div>
                  );
                })()}

                {/* Add Participant Panel */}
                <div className="mb-6 rounded-[3px] border border-ink/10 bg-white p-5 sm:p-6">
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                    <h3 className="m-0 font-body text-[14px] font-bold uppercase tracking-[0.06em] text-leather">
                      Teilnehmer hinzufügen
                    </h3>
                    <button
                      type="button"
                      onClick={() => {
                        setShowEmailImport((v) => !v);
                        setEmailImportMsg(null);
                      }}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-[3px] border border-teal/40 bg-teal/[0.06] px-3 py-1.5 text-[13px] font-semibold text-teal transition-colors hover:border-teal hover:bg-teal/12"
                    >
                      <ClipboardPaste className="h-4 w-4" />
                      {showEmailImport ? 'E-Mail-Import schließen' : 'Aus E-Mail einfügen'}
                    </button>
                  </div>

                  {showEmailImport && (
                    <form
                      onSubmit={handleImportEmailText}
                      className="mb-5 rounded-[3px] border border-dashed border-teal/40 bg-sand/60 p-4"
                    >
                      <label
                        htmlFor="adm-email-paste"
                        className="mb-1.5 block text-[12.5px] font-semibold text-ink"
                      >
                        Teilnehmerzeilen aus einer Web3Forms-Anmelde-E-Mail einfügen
                      </label>
                      <textarea
                        id="adm-email-paste"
                        rows={4}
                        value={emailPasteText}
                        onChange={(e) => setEmailPasteText(e.target.value)}
                        placeholder={
                          '1. Name: Max Mustermann, Altersklasse: Erwachsene, Geschlecht: männlich, Bogenklasse: Langbogen'
                        }
                        className="w-full rounded-[3px] border border-ink/[0.18] bg-white px-3 py-2 text-[13.5px] text-ink focus:border-teal focus:outline-none"
                      />
                      <div className="mt-3 flex flex-wrap items-center gap-3">
                        <button
                          type="submit"
                          className="inline-flex cursor-pointer items-center gap-1.5 rounded-[3px] bg-teal px-4 py-2 text-[13.5px] font-semibold text-white transition-colors hover:bg-teal-dark"
                        >
                          <ClipboardPaste className="h-4 w-4" />
                          Teilnehmer übernehmen
                        </button>
                        {emailImportMsg && (
                          <span className="text-[13px] font-medium text-teal-dark">
                            {emailImportMsg}
                          </span>
                        )}
                      </div>
                    </form>
                  )}

                  <form
                    onSubmit={handleAddParticipant}
                    className="grid grid-cols-1 items-end gap-3 sm:grid-cols-2 lg:grid-cols-[1.6fr_0.9fr_0.9fr_1.1fr_0.65fr_0.55fr_auto]"
                  >
                    <div>
                      <label
                        htmlFor="adm-name"
                        className="mb-1 block text-[12px] font-semibold text-ink-soft"
                      >
                        Name
                      </label>
                      <input
                        id="adm-name"
                        type="text"
                        required
                        maxLength={MAX_NAME_LENGTH}
                        value={newName}
                        onChange={(e) => setNewName(e.target.value)}
                        placeholder="Vor- und Nachname"
                        className="w-full rounded-[3px] border border-ink/[0.18] bg-sand px-3 py-2 text-[14px] text-ink focus:border-teal focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="adm-age"
                        className="mb-1 block text-[12px] font-semibold text-ink-soft"
                      >
                        Altersklasse
                      </label>
                      <select
                        id="adm-age"
                        value={newAge}
                        onChange={(e) => setNewAge(e.target.value as AgeClass)}
                        className="w-full rounded-[3px] border border-ink/[0.18] bg-sand px-2.5 py-2 text-[14px] text-ink focus:border-teal focus:bg-white focus:outline-none"
                      >
                        {AGE_CLASSES.map((a) => (
                          <option key={a} value={a}>
                            {a}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label
                        htmlFor="adm-gender"
                        className="mb-1 block text-[12px] font-semibold text-ink-soft"
                      >
                        Geschlecht
                      </label>
                      <select
                        id="adm-gender"
                        value={newGender}
                        onChange={(e) => setNewGender(e.target.value as Gender)}
                        className="w-full rounded-[3px] border border-ink/[0.18] bg-sand px-2.5 py-2 text-[14px] text-ink focus:border-teal focus:bg-white focus:outline-none"
                      >
                        {GENDERS.map((g) => (
                          <option key={g} value={g}>
                            {g}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label
                        htmlFor="adm-bow"
                        className="mb-1 block text-[12px] font-semibold text-ink-soft"
                      >
                        Bogenklasse
                      </label>
                      <select
                        id="adm-bow"
                        value={newBow}
                        onChange={(e) => setNewBow(e.target.value as BowClass)}
                        className="w-full rounded-[3px] border border-ink/[0.18] bg-sand px-2.5 py-2 text-[14px] text-ink focus:border-teal focus:bg-white focus:outline-none"
                      >
                        {BOW_CLASSES.map((b) => (
                          <option key={b} value={b}>
                            {b}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label
                        htmlFor="adm-points"
                        className="mb-1 block text-[12px] font-semibold text-ink-soft"
                      >
                        Punkte
                      </label>
                      <input
                        id="adm-points"
                        type="number"
                        min={0}
                        max={MAX_POINTS}
                        value={newPoints}
                        onChange={(e) => setNewPoints(e.target.value)}
                        className="w-full rounded-[3px] border border-ink/[0.18] bg-sand px-2.5 py-2 text-[14px] text-ink focus:border-teal focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="adm-x"
                        className="mb-1 block text-[12px] font-semibold text-ink-soft"
                      >
                        X
                      </label>
                      <input
                        id="adm-x"
                        type="number"
                        min={0}
                        max={MAX_X_COUNT}
                        value={newX}
                        onChange={(e) => setNewX(e.target.value)}
                        className="w-full rounded-[3px] border border-ink/[0.18] bg-sand px-2.5 py-2 text-[14px] text-ink focus:border-teal focus:bg-white focus:outline-none"
                      />
                    </div>
                    <button
                      type="submit"
                      className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-[3px] bg-teal px-4 py-2 text-[14px] font-semibold text-white transition-colors hover:bg-teal-dark"
                    >
                      <Plus className="h-4 w-4" />
                      Hinzufügen
                    </button>
                  </form>
                  {formMsg && (
                    <p className="mt-2.5 mb-0 text-[13px] font-medium text-teal">{formMsg}</p>
                  )}
                </div>

                {/* Filters & Export Toolbar */}
                <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <div className="relative">
                      <Search className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-soft/70" />
                      <input
                        type="search"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Name suchen …"
                        className="w-[190px] rounded-[3px] border border-ink/[0.16] bg-white py-2 pl-8 pr-3 text-[13.5px] text-ink focus:border-teal focus:outline-none"
                      />
                    </div>
                    <select
                      aria-label="Nach Altersklasse filtern"
                      value={filterAge}
                      onChange={(e) => setFilterAge(e.target.value as AgeClass | 'ALLE')}
                      className="rounded-[3px] border border-ink/[0.16] bg-white px-3 py-2 text-[13.5px] text-ink focus:border-teal focus:outline-none"
                    >
                      <option value="ALLE">Alle Altersklassen</option>
                      {AGE_CLASSES.map((a) => (
                        <option key={a} value={a}>
                          {a}
                        </option>
                      ))}
                    </select>
                    <select
                      aria-label="Nach Bogenklasse filtern"
                      value={filterBow}
                      onChange={(e) => setFilterBow(e.target.value as BowClass | 'ALLE')}
                      className="rounded-[3px] border border-ink/[0.16] bg-white px-3 py-2 text-[13.5px] text-ink focus:border-teal focus:outline-none"
                    >
                      <option value="ALLE">Alle Bogenklassen</option>
                      {BOW_CLASSES.map((b) => (
                        <option key={b} value={b}>
                          {b}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => exportTournamentPdf(currentTournament, entries)}
                      disabled={entries.length === 0}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-[3px] border border-teal px-3.5 py-2 text-[13px] font-semibold text-teal transition-colors hover:bg-teal hover:text-white disabled:cursor-not-allowed disabled:opacity-45"
                    >
                      <FileText className="h-4 w-4" />
                      PDF exportieren
                    </button>
                    <button
                      type="button"
                      onClick={() => exportTournamentCsv(currentTournament, entries)}
                      disabled={entries.length === 0}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-[3px] border border-ink/20 bg-white px-3.5 py-2 text-[13px] font-semibold text-ink transition-colors hover:border-teal hover:text-teal disabled:cursor-not-allowed disabled:opacity-45"
                    >
                      <FileSpreadsheet className="h-4 w-4" />
                      CSV
                    </button>
                    <button
                      type="button"
                      onClick={handleExportJson}
                      disabled={entries.length === 0}
                      title="Backup als JSON speichern"
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-[3px] border border-ink/20 bg-white px-3 py-2 text-[13px] font-semibold text-ink transition-colors hover:border-teal hover:text-teal disabled:cursor-not-allowed disabled:opacity-45"
                    >
                      <Download className="h-4 w-4" />
                      Backup
                    </button>
                    <button
                      type="button"
                      onClick={() => importInputRef.current?.click()}
                      title="Backup importieren"
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-[3px] border border-ink/20 bg-white px-3 py-2 text-[13px] font-semibold text-ink transition-colors hover:border-teal hover:text-teal"
                    >
                      <Upload className="h-4 w-4" />
                      Import
                    </button>
                    <input
                      ref={importInputRef}
                      type="file"
                      accept=".json,application/json"
                      className="hidden"
                      onChange={handleImportJson}
                    />
                    {entries.length > 0 && !clearConfirm && (
                      <button
                        type="button"
                        onClick={() => setClearConfirm(true)}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-[3px] border border-red-300 bg-white px-3 py-2 text-[13px] font-semibold text-red-700 transition-colors hover:bg-red-50"
                      >
                        <Trash2 className="h-4 w-4" />
                        Alle löschen
                      </button>
                    )}
                  </div>
                </div>

                {clearConfirm && (
                  <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-[3px] border border-red-300 bg-red-50 px-4 py-3 text-[14px] text-red-900">
                    <span>
                      Wirklich <strong>alle {entries.length} Einträge</strong> für{' '}
                      {currentTournament.title} löschen? Das kann nicht rückgängig gemacht werden.
                    </span>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={handleClearAll}
                        className="cursor-pointer rounded-[3px] bg-red-700 px-3.5 py-1.5 text-[13px] font-semibold text-white hover:bg-red-800"
                      >
                        Endgültig löschen
                      </button>
                      <button
                        type="button"
                        onClick={() => setClearConfirm(false)}
                        className="cursor-pointer rounded-[3px] border border-red-300 bg-white px-3.5 py-1.5 text-[13px] font-semibold text-red-800 hover:bg-red-100"
                      >
                        Abbrechen
                      </button>
                    </div>
                  </div>
                )}

                {/* Grouped & Ranked Tables */}
                {groupedResults.length === 0 ? (
                  <div className="rounded-[3px] border border-dashed border-ink/20 bg-white/70 p-10 text-center text-[15px] text-ink-soft">
                    Noch keine Teilnehmer für diese Auswahl vorhanden. Trage Schützen oben ein oder
                    füge sie per <strong>„Aus E-Mail einfügen“</strong> direkt aus der
                    Anmelde-E-Mail ein.
                  </div>
                ) : (
                  <div className="space-y-8">
                    {groupedResults.map((group) => (
                      <div
                        key={group.key}
                        className="overflow-hidden rounded-[3px] border border-ink/10 bg-white"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-tan bg-sand/70 px-5 py-3">
                          <h3 className="m-0 font-body text-[13.5px] font-bold uppercase tracking-[0.06em] text-leather">
                            {group.key}
                          </h3>
                          <span className="text-[12.5px] font-semibold text-ink-soft">
                            {group.entries.length} Schütz
                            {group.entries.length === 1 ? 'e' : 'en'}
                          </span>
                        </div>
                        <div className="overflow-x-auto">
                          <table className="w-full border-collapse text-left text-[14px]">
                            <thead>
                              <tr className="border-b border-ink/10 text-[11.5px] uppercase tracking-[0.05em] text-ink-soft/80">
                                <th className="w-[62px] px-4 py-2.5">Platz</th>
                                <th className="px-4 py-2.5">Name</th>
                                <th className="hidden px-4 py-2.5 sm:table-cell">Quelle</th>
                                <th className="w-[104px] px-4 py-2.5">Punkte</th>
                                <th className="w-[84px] px-4 py-2.5">X</th>
                                <th className="w-[120px] px-4 py-2.5 text-right">Aktion</th>
                              </tr>
                            </thead>
                            <tbody>
                              {group.entries.map((p) => (
                                <tr
                                  key={p.id}
                                  className={`border-b border-ink/[0.06] last:border-b-0 ${
                                    p.rank === 1 && p.points > 0
                                      ? 'bg-tan/25 font-semibold'
                                      : ''
                                  }`}
                                >
                                  <td className="px-4 py-2.5 font-bold text-teal-dark">
                                    {p.rank}.
                                  </td>
                                  <td className="px-4 py-2.5 text-ink">{p.name}</td>
                                  <td className="hidden px-4 py-2.5 text-[12.5px] text-ink-soft sm:table-cell">
                                    {p.source === 'email' ? 'E-Mail' : 'Manuell'}
                                  </td>
                                  <td className="px-4 py-2">
                                    <input
                                      type="number"
                                      min={0}
                                      max={MAX_POINTS}
                                      aria-label={`Punkte für ${p.name}`}
                                      value={p.points}
                                      onChange={(e) =>
                                        handleScoreChange(p.id, 'points', e.target.value)
                                      }
                                      className="w-[78px] rounded-[3px] border border-ink/20 bg-sand/60 px-2 py-1 text-[14px] font-normal text-ink focus:border-teal focus:bg-white focus:outline-none"
                                    />
                                  </td>
                                  <td className="px-4 py-2">
                                    <input
                                      type="number"
                                      min={0}
                                      max={MAX_X_COUNT}
                                      aria-label={`X-Treffer für ${p.name}`}
                                      value={p.xCount}
                                      onChange={(e) =>
                                        handleScoreChange(p.id, 'xCount', e.target.value)
                                      }
                                      className="w-[62px] rounded-[3px] border border-ink/20 bg-sand/60 px-2 py-1 text-[14px] font-normal text-ink focus:border-teal focus:bg-white focus:outline-none"
                                    />
                                  </td>
                                  <td className="px-4 py-2.5 text-right">
                                    {deleteConfirmId === p.id ? (
                                      <span className="inline-flex items-center gap-2 text-[12px]">
                                        <button
                                          type="button"
                                          onClick={() => handleDeleteParticipant(p.id)}
                                          className="cursor-pointer font-bold text-red-700 underline underline-offset-2"
                                        >
                                          Ja
                                        </button>
                                        <button
                                          type="button"
                                          onClick={() => setDeleteConfirmId(null)}
                                          className="cursor-pointer font-semibold text-ink-soft underline underline-offset-2"
                                        >
                                          Nein
                                        </button>
                                      </span>
                                    ) : (
                                      <button
                                        type="button"
                                        onClick={() => setDeleteConfirmId(p.id)}
                                        className="cursor-pointer text-[12.5px] font-medium text-red-700 underline underline-offset-2 hover:text-red-900"
                                      >
                                        Löschen
                                      </button>
                                    )}
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                <p className="mt-8 text-[13px] text-ink-soft">
                  Hinweis: Alle Daten werden ausschließlich lokal in diesem Browser gespeichert
                  (ideal für Offline-Betrieb im Wald). Nutze regelmäßig den Button{' '}
                  <strong>„Backup“</strong>, um den aktuellen Stand als Datei zu sichern oder auf
                  ein anderes Gerät zu übertragen. Gleiche Punkte und gleiche X ergeben automatisch
                  denselben Platz; die PDF-Datei wird komplett lokal auf deinem Gerät erzeugt.
                </p>
              </div>
            )
          )}
        </div>
      </section>
    </main>
  );
}

```

## `src/pages/DatenschutzPage.tsx`

```tsx
import { CLUB_INFO, type RoutePath } from '../data/clubData';
import { PageHero, Reveal } from '../components/Primitives';

export function DatenschutzPage({ onNavigate }: { onNavigate: (path: RoutePath) => void }) {
  return (
    <>
      <PageHero
        breadcrumb="Datenschutzerklärung"
        title="Datenschutzerklärung"
        onNavigate={onNavigate}
      />

      <section className="py-[72px] md:py-[108px]">
        <div className="mx-auto max-w-[1180px] px-5 md:px-8">
          <Reveal className="max-w-[760px] text-ink-soft [&_a]:text-teal [&_a]:underline [&_a]:underline-offset-2 [&_a:hover]:text-leather [&_h2]:mb-4 [&_h2]:mt-12 [&_h2]:font-display [&_h2]:text-[24px] [&_h2]:font-semibold [&_h2]:text-ink [&_h2:first-child]:mt-0 [&_h3]:mb-2.5 [&_h3]:mt-7 [&_h3]:font-body [&_h3]:text-[17px] [&_h3]:font-bold [&_h3]:text-ink [&_li]:relative [&_li]:mb-2 [&_li]:pl-[22px] [&_li]:before:absolute [&_li]:before:left-0 [&_li]:before:top-[9px] [&_li]:before:h-2 [&_li]:before:w-2 [&_li]:before:rounded-full [&_li]:before:border-[1.5px] [&_li]:before:border-teal [&_li]:before:content-[''] [&_p]:mb-4 [&_strong]:text-ink [&_ul]:mb-4">
            <h2>Präambel</h2>
            <p>
              Mit der folgenden Datenschutzerklärung möchten wir Sie darüber aufklären, welche Arten
              Ihrer personenbezogenen Daten (nachfolgend auch kurz als &bdquo;Daten&ldquo;
              bezeichnet) wir zu welchen Zwecken und in welchem Umfang verarbeiten. Die
              Datenschutzerklärung gilt für alle von uns durchgeführten Verarbeitungen
              personenbezogener Daten, sowohl im Rahmen der Erbringung unserer Leistungen als auch
              insbesondere auf unseren Webseiten, in mobilen Applikationen sowie innerhalb externer
              Onlinepräsenzen, wie z.&nbsp;B. unserer Social-Media-Profile (nachfolgend
              zusammenfassend bezeichnet als &bdquo;Onlineangebot&ldquo;).
            </p>
            <p>Die verwendeten Begriffe sind nicht geschlechtsspezifisch.</p>
            <p className="text-[13px] text-leather">Stand: 20. Dezember 2026</p>

            <h2>Verantwortlicher</h2>
            <p>
              {CLUB_INFO.chairperson}
              <br />
              {CLUB_INFO.street}
              <br />
              {CLUB_INFO.zipCity}
            </p>
            <p>
              E-Mail-Adresse:{' '}
              <a href={`mailto:${CLUB_INFO.privacyEmail}`}>{CLUB_INFO.privacyEmail}</a>
              <br />
              Impressum:{' '}
              <a
                href="#/impressum"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/impressum');
                }}
              >
                Zum Impressum
              </a>
            </p>

            <h2>Übersicht der Verarbeitungen</h2>
            <p>
              Die nachfolgende Übersicht fasst die Arten der verarbeiteten Daten und die Zwecke
              ihrer Verarbeitung zusammen und verweist auf die betroffenen Personen.
            </p>
            <h3>Arten der verarbeiteten Daten</h3>
            <ul>
              <li>Bestandsdaten.</li>
              <li>Zahlungsdaten.</li>
              <li>Standortdaten.</li>
              <li>Kontaktdaten.</li>
              <li>Inhaltsdaten.</li>
              <li>Vertragsdaten.</li>
              <li>Nutzungsdaten.</li>
              <li>Meta-, Kommunikations- und Verfahrensdaten.</li>
            </ul>
            <h3>Kategorien betroffener Personen</h3>
            <ul>
              <li>Kommunikationspartner.</li>
              <li>Nutzer.</li>
              <li>Gewinnspiel- und Wettbewerbsteilnehmer.</li>
              <li>Mitglieder.</li>
              <li>Geschäfts- und Vertragspartner.</li>
            </ul>
            <h3>Zwecke der Verarbeitung</h3>
            <ul>
              <li>Erbringung vertraglicher Leistungen und Erfüllung vertraglicher Pflichten.</li>
              <li>Kontaktanfragen und Kommunikation.</li>
              <li>Sicherheitsmaßnahmen.</li>
              <li>Direktmarketing.</li>
              <li>Reichweitenmessung.</li>
              <li>Verwaltung und Beantwortung von Anfragen.</li>
              <li>Durchführung von Gewinnspielen und Wettbewerben.</li>
              <li>Feedback.</li>
              <li>Marketing.</li>
              <li>Profile mit nutzerbezogenen Informationen.</li>
              <li>Bereitstellung unseres Onlineangebotes und Nutzerfreundlichkeit.</li>
              <li>Informationstechnische Infrastruktur.</li>
            </ul>

            <h2>Maßgebliche Rechtsgrundlagen</h2>
            <p>
              Im Folgenden erhalten Sie eine Übersicht der Rechtsgrundlagen der DSGVO, auf deren
              Basis wir personenbezogene Daten verarbeiten. Neben den Regelungen der DSGVO können
              nationale Datenschutzvorgaben in Ihrem bzw. unserem Wohn- oder Sitzland gelten.
            </p>
            <ul>
              <li>
                <strong>Einwilligung</strong> (Art. 6 Abs. 1 S. 1 lit. a) DSGVO)
              </li>
              <li>
                <strong>Vertragserfüllung und vorvertragliche Anfragen</strong> (Art. 6 Abs. 1 S. 1
                lit. b) DSGVO)
              </li>
              <li>
                <strong>Berechtigte Interessen</strong> (Art. 6 Abs. 1 S. 1 lit. f) DSGVO)
              </li>
            </ul>
            <p>
              Zusätzlich gelten nationale Datenschutzregelungen in Deutschland, insbesondere das
              Bundesdatenschutzgesetz (BDSG). Diese Datenschutzhinweise dienen sowohl der
              Informationserteilung nach dem schweizerischen Datenschutzgesetz (DSG) als auch nach
              der DSGVO.
            </p>

            <h2>Sicherheitsmaßnahmen</h2>
            <p>
              Wir treffen nach Maßgabe der gesetzlichen Vorgaben unter Berücksichtigung des Stands
              der Technik geeignete technische und organisatorische Maßnahmen, um ein dem Risiko
              angemessenes Schutzniveau zu gewährleisten – u.&nbsp;a. die Sicherung der
              Vertraulichkeit, Integrität und Verfügbarkeit von Daten sowie Verfahren zur
              Wahrnehmung von Betroffenenrechten und zur Löschung von Daten. Wir berücksichtigen den
              Schutz personenbezogener Daten bereits bei der Entwicklung bzw. Auswahl von Hard- und
              Software entsprechend dem Prinzip des Datenschutzes durch Technikgestaltung und
              datenschutzfreundliche Voreinstellungen.
            </p>
            <p>
              <strong>TLS/SSL-Verschlüsselung (https):</strong> Um die Daten der Benutzer, die über
              unsere Online-Dienste übertragen werden, zu schützen, verwenden wir
              TLS/SSL-Verschlüsselung.
            </p>

            <h2>Übermittlung von personenbezogenen Daten</h2>
            <p>
              Im Rahmen unserer Verarbeitung von personenbezogenen Daten kommt es vor, dass die
              Daten an andere Stellen, Unternehmen oder Personen übermittelt oder ihnen gegenüber
              offengelegt werden, z.&nbsp;B. an mit IT-Aufgaben beauftragte Dienstleister oder
              Anbieter von Diensten und Inhalten, die in die Webseite eingebunden werden. In solchen
              Fällen beachten wir die gesetzlichen Vorgaben und schließen insbesondere entsprechende
              Verträge bzw. Vereinbarungen mit den Empfängern Ihrer Daten ab.
            </p>

            <h2>Internationale Datentransfers</h2>
            <p>
              Sofern wir Daten in einem Drittland verarbeiten, erfolgt dies nur im Einklang mit den
              gesetzlichen Vorgaben – insbesondere auf Grundlage von Angemessenheitsbeschlüssen
              (Art. 45 DSGVO) oder Standardvertragsklauseln (Art. 46 Abs. 2 lit. c DSGVO). Im Rahmen
              des EU-US Data Privacy Framework (DPF) hat die EU-Kommission das Datenschutzniveau für
              bestimmte US-Unternehmen als angemessen anerkannt (Angemessenheitsbeschluss vom
              10.07.2023). Die Liste zertifizierter Unternehmen finden Sie unter{' '}
              <a
                href="https://www.dataprivacyframework.gov/"
                target="_blank"
                rel="noopener noreferrer"
              >
                dataprivacyframework.gov
              </a>
              .
            </p>

            <h2>Löschung von Daten</h2>
            <p>
              Die von uns verarbeiteten Daten werden nach Maßgabe der gesetzlichen Vorgaben
              gelöscht, sobald die Einwilligung widerrufen wird oder der Zweck der Verarbeitung
              entfällt. Gesetzliche Aufbewahrungspflichten (z.&nbsp;B. aus handels- oder
              steuerrechtlichen Gründen) bleiben unberührt; in diesen Fällen wird die Verarbeitung
              auf den jeweiligen Zweck beschränkt.
            </p>

            <h2>Rechte der betroffenen Personen</h2>
            <p>
              Ihnen stehen nach der DSGVO insbesondere folgende Rechte zu (Art. 15–21 DSGVO):
            </p>
            <ul>
              <li>
                <strong>Widerspruchsrecht</strong> gegen die Verarbeitung Ihrer Daten, insbesondere
                gegen Direktwerbung und damit verbundenes Profiling.
              </li>
              <li>
                <strong>Widerrufsrecht</strong> bei erteilten Einwilligungen.
              </li>
              <li>
                <strong>Auskunftsrecht</strong> über die zu Ihrer Person verarbeiteten Daten.
              </li>
              <li>
                <strong>Recht auf Berichtigung</strong> unrichtiger oder unvollständiger Daten.
              </li>
              <li>
                <strong>Recht auf Löschung und Einschränkung der Verarbeitung.</strong>
              </li>
              <li>
                <strong>Recht auf Datenübertragbarkeit.</strong>
              </li>
              <li>
                <strong>Beschwerderecht bei einer Aufsichtsbehörde</strong> – insbesondere in dem
                Mitgliedstaat Ihres gewöhnlichen Aufenthaltsorts, Ihres Arbeitsplatzes oder des Orts
                des mutmaßlichen Verstoßes.
              </li>
            </ul>

            <h2>Einsatz von Cookies</h2>
            <p>
              Cookies sind kleine Textdateien bzw. sonstige Speichervermerke, die Informationen auf
              Endgeräten speichern und aus ihnen auslesen. Wir setzen Cookies im Einklang mit den
              gesetzlichen Vorschriften ein und holen, sofern gesetzlich erforderlich, eine
              vorherige Einwilligung ein. Unbedingt erforderliche Cookies (z.&nbsp;B. für die
              Anzeige und Lauffähigkeit des Onlineangebotes, Lastausgleich oder Sicherheit) bedürfen
              keiner Einwilligung.
            </p>
            <p>
              <strong>Speicherdauer:</strong> Temporäre Cookies (Session-Cookies) werden gelöscht,
              sobald Sie das Onlineangebot verlassen und Ihren Browser schließen. Permanente Cookies
              bleiben auch danach gespeichert; sofern keine expliziten Angaben gemacht werden,
              sollten Sie von einer Speicherdauer von bis zu zwei Jahren ausgehen.
            </p>
            <p>
              Nutzer können erteilte Einwilligungen jederzeit widerrufen, u.&nbsp;a. über die
              Browsereinstellungen oder Plattformen wie{' '}
              <a href="https://optout.aboutads.info" target="_blank" rel="noopener noreferrer">
                optout.aboutads.info
              </a>{' '}
              und{' '}
              <a
                href="https://www.youronlinechoices.com/"
                target="_blank"
                rel="noopener noreferrer"
              >
                youronlinechoices.com
              </a>
              .
            </p>
            <p>
              <strong>Rechtsgrundlagen:</strong> Berechtigte Interessen (Art. 6 Abs. 1 S. 1 lit. f
              DSGVO), Einwilligung (Art. 6 Abs. 1 S. 1 lit. a DSGVO).
            </p>

            <h2>Wahrnehmung von Aufgaben nach Satzung oder Geschäftsordnung</h2>
            <p>
              Wir verarbeiten die Daten unserer Mitglieder, Unterstützer, Interessenten und
              Geschäftspartner, wenn wir mit ihnen in einem Mitgliedschafts- oder geschäftlichen
              Verhältnis stehen und unsere satzungsgemäßen Aufgaben wahrnehmen. Verarbeitete
              Datenarten hierbei sind insbesondere Bestandsdaten (Namen, Adressen), Zahlungsdaten
              sowie Kontaktdaten. Daten, die hierfür nicht mehr erforderlich sind, werden gelöscht.
            </p>

            <h2>Bereitstellung des Onlineangebotes und Webhosting</h2>
            <p>
              Wir verarbeiten die Daten der Nutzer, um ihnen unsere Online-Dienste zur Verfügung
              stellen zu können, insbesondere die IP-Adresse, die zur Übermittlung von Inhalten an
              den Browser notwendig ist. Der Zugriff auf unser Onlineangebot wird in Server-Logfiles
              protokolliert (u.&nbsp;a. abgerufene Seiten, Datum und Uhrzeit, Browsertyp,
              Betriebssystem, Referrer-URL, IP-Adresse). Logfile-Informationen werden für maximal 30
              Tage gespeichert und danach gelöscht oder anonymisiert, sofern keine Aufbewahrung zu
              Beweiszwecken erforderlich ist.
            </p>

            <h2>Blogs und Publikationsmedien</h2>
            <p>
              Sofern wir Blogs, Kommentarfunktionen oder vergleichbare Mittel der
              Onlinekommunikation und Publikation einsetzen, werden die Daten der Leser nur insoweit
              verarbeitet, als es für dessen Darstellung und die Kommunikation zwischen Autoren und
              Lesern oder aus Gründen der Sicherheit erforderlich ist – etwa die Speicherung von
              IP-Adressen zur Abwehr rechtswidriger Inhalte oder zur Spamerkennung.
            </p>

            <h2>Kontakt- und Anfragenverwaltung</h2>
            <p>
              Bei der Kontaktaufnahme mit uns (z.&nbsp;B. per Post, Kontakt- und Anmeldeformular,
              E-Mail, Telefon oder soziale Medien) werden die Angaben der anfragenden Personen
              verarbeitet, soweit dies zur Beantwortung der Kontaktanfrage bzw. zur Bearbeitung
              einer Anmeldung (z.&nbsp;B. zum Probetraining oder zum Turnier) erforderlich ist.
            </p>
            <ul>
              <li>
                <strong>Web3Forms (Formularversand):</strong> Für den technischen Versand der über
                unsere Online-Formulare (Probetraining und Turnier-Anmeldung) eingegebenen Daten an
                unsere Vereins-E-Mail-Adresse nutzen wir den Dienst Web3Forms. Dabei werden die von
                Ihnen eingegebenen Formularangaben (z.&nbsp;B. Name, E-Mail-Adresse, Trainingsart
                bzw. Bogen- und Altersklasse) sowie technisch erforderliche Verbindungsdaten
                verarbeitet und weitergeleitet. Rechtsgrundlagen sind Art.&nbsp;6 Abs.&nbsp;1
                S.&nbsp;1 lit.&nbsp;b DSGVO (Durchführung vorvertraglicher Maßnahmen bzw.
                Vertragserfüllung) sowie Art.&nbsp;6 Abs.&nbsp;1 S.&nbsp;1 lit.&nbsp;f DSGVO
                (berechtigtes Interesse an einer zuverlässigen Formularübermittlung).
                Datenschutzerklärung:{' '}
                <a
                  href="https://web3forms.com/privacy"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  https://web3forms.com/privacy
                </a>
                .
              </li>
            </ul>

            <h2>Werbliche Kommunikation via E-Mail, Post, Fax oder Telefon</h2>
            <p>
              Wir verarbeiten personenbezogene Daten zu Zwecken der werblichen Kommunikation
              entsprechend den gesetzlichen Vorgaben. Empfänger haben das Recht, erteilte
              Einwilligungen jederzeit zu widerrufen oder der werblichen Kommunikation jederzeit zu
              widersprechen.
            </p>

            <h2>Gewinnspiele und Wettbewerbe</h2>
            <p>
              Personenbezogene Daten von Teilnehmern an Gewinnspielen und Wettbewerben verarbeiten
              wir nur unter Einhaltung der einschlägigen Datenschutzbestimmungen. Die Daten werden
              gelöscht, sobald das Gewinnspiel beendet ist und keine weitere Aufbewahrung
              erforderlich ist – grundsätzlich spätestens 6 Monate nach Ende des Gewinnspiels.
            </p>

            <h2>Webanalyse, Monitoring und Optimierung</h2>
            <p>
              Zur Auswertung der Besucherströme unseres Onlineangebotes können pseudonyme Nutzungs-
              und Interessensprofile erstellt werden. IP-Adressen werden dabei mittels IP-Masking
              pseudonymisiert; Klardaten wie Namen oder E-Mail-Adressen werden im Rahmen der
              Webanalyse nicht gespeichert.
            </p>

            <h2>Präsenzen in sozialen Netzwerken (Social Media)</h2>
            <p>
              Wir unterhalten eine Onlinepräsenz innerhalb des sozialen Netzwerks Facebook und
              verarbeiten in diesem Rahmen Daten der Nutzer, um mit ihnen zu kommunizieren oder über
              uns zu informieren. Dabei können Daten der Nutzer außerhalb der EU verarbeitet werden.
              Für Auskunfts- und Betroffenenanfragen verweisen wir zusätzlich auf die
              Datenschutzerklärung des jeweiligen Anbieters.
            </p>
            <ul>
              <li>
                <strong>Facebook-Seite:</strong> Wir sind gemeinsam mit Meta Platforms Ireland
                Limited für die Erhebung (nicht die weitere Verarbeitung) von Daten der Besucher
                unserer Facebook-Seite verantwortlich (u.&nbsp;a. Seiten-Insights).{' '}
                <strong>Dienstanbieter:</strong> Meta Platforms Ireland Limited, Merrion Road,
                Dublin 4, D04 X2K5, Irland; <strong>Rechtsgrundlage:</strong> Berechtigte
                Interessen (Art. 6 Abs. 1 S. 1 lit. f DSGVO); <strong>Datenschutzerklärung:</strong>{' '}
                <a
                  href="https://www.facebook.com/about/privacy"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  facebook.com/about/privacy
                </a>
                ; <strong>Grundlage Drittlandübermittlung:</strong> EU-US Data Privacy Framework
                (DPF), Standardvertragsklauseln.
              </li>
            </ul>

            <h2>Plugins und eingebettete Funktionen sowie Inhalte</h2>
            <p>
              Wir binden Funktions- und Inhaltselemente Dritter ein (z.&nbsp;B. Schriftarten oder
              Videos), die von deren Servern bezogen werden. Dabei wird die IP-Adresse der Nutzer an
              den jeweiligen Anbieter übermittelt, da dies für die technische Auslieferung der
              Inhalte erforderlich ist.
            </p>
            <ul>
              <li>
                <strong>YouTube-Videos:</strong> Dienstanbieter: Google Ireland Limited, Gordon
                House, Barrow Street, Dublin 4, Irland; Rechtsgrundlage: Berechtigte Interessen
                (Art. 6 Abs. 1 S. 1 lit. f DSGVO); Datenschutzerklärung:{' '}
                <a
                  href="https://policies.google.com/privacy"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  policies.google.com/privacy
                </a>
                ; Grundlage Drittlandübermittlung: EU-US Data Privacy Framework (DPF).
                Widerspruchsmöglichkeit:{' '}
                <a
                  href="https://adssettings.google.com/authenticated"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Google Anzeigeneinstellungen
                </a>
                .
              </li>
              <li>
                <strong>Facebook-Videos:</strong> Dienstanbieter: Meta Platforms Ireland Limited,
                Merrion Road, Dublin 4, D04 X2K5, Irland; Rechtsgrundlage: Berechtigte Interessen
                (Art. 6 Abs. 1 S. 1 lit. f DSGVO); Datenschutzerklärung:{' '}
                <a
                  href="https://www.facebook.com/about/privacy"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  facebook.com/about/privacy
                </a>
                ; Grundlage Drittlandübermittlung: EU-US Data Privacy Framework (DPF),
                Standardvertragsklauseln.
              </li>
              <li>
                <strong>Google Fonts:</strong> Bezug von Schriftarten zur einheitlichen Darstellung.
                Dienstanbieter: Google Ireland Limited; Rechtsgrundlage: Berechtigte Interessen
                (Art. 6 Abs. 1 S. 1 lit. f DSGVO); Datenschutzerklärung:{' '}
                <a
                  href="https://policies.google.com/privacy"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  policies.google.com/privacy
                </a>
                .
              </li>
              <li>
                <strong>Google Maps:</strong> Einbindung einer Kartenvorschau und
                Routenverlinkung für unseren Turnierort. Die Nutzung unterliegt den{' '}
                <a
                  href="https://maps.google.com/help/terms_maps/?utm_campaign=gmp_mcp_codeassist_v1_aistudio"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  zusätzlichen Nutzungsbedingungen für Google Maps
                </a>
                . Dienstanbieter: Google Ireland Limited, Gordon House, Barrow Street, Dublin 4,
                Irland; Rechtsgrundlage: Berechtigte Interessen (Art. 6 Abs. 1 S. 1 lit. f DSGVO);
                Datenschutzerklärung:{' '}
                <a
                  href="https://policies.google.com/privacy?utm_campaign=gmp_mcp_codeassist_v1_aistudio"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  policies.google.com/privacy
                </a>
                ; Grundlage Drittlandübermittlung: EU-US Data Privacy Framework (DPF).
              </li>
            </ul>

            <p className="mt-10 text-[13px] text-leather">
              Erstellt mit freundlicher Anlehnung an den kostenlosen Datenschutz-Generator von Dr.
              Thomas Schwenke (datenschutz-generator.de).
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}

```

## `src/pages/EinladungPage.tsx`

```tsx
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

```

## `src/pages/FuerEinsteigerPage.tsx`

```tsx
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

```

## `src/pages/HomePage.tsx`

```tsx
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

```

## `src/pages/ImpressumPage.tsx`

```tsx
import { CLUB_INFO, type RoutePath } from '../data/clubData';
import { PageHero, Reveal } from '../components/Primitives';

export function ImpressumPage({ onNavigate }: { onNavigate: (path: RoutePath) => void }) {
  return (
    <>
      <PageHero breadcrumb="Impressum" title="Impressum" onNavigate={onNavigate} />

      <section className="py-[72px] md:py-[108px]">
        <div className="mx-auto max-w-[1180px] px-5 md:px-8">
          <Reveal className="max-w-[760px] text-ink-soft [&_a]:text-teal [&_a]:underline [&_a]:underline-offset-2 [&_a:hover]:text-leather [&_h2]:mb-4 [&_h2]:mt-12 [&_h2]:font-display [&_h2]:text-[24px] [&_h2]:font-semibold [&_h2]:text-ink [&_h2:first-child]:mt-0 [&_h3]:mb-2.5 [&_h3]:mt-7 [&_h3]:font-body [&_h3]:text-[17px] [&_h3]:font-bold [&_h3]:text-ink [&_p]:mb-4">
            <h2>Angaben gemäß § 5 TMG</h2>
            <p>
              {CLUB_INFO.name}
              <br />
              {CLUB_INFO.section}
              <br />
              {CLUB_INFO.street}
              <br />
              {CLUB_INFO.zipCity}
            </p>

            <h3>Vertreten durch</h3>
            <p>{CLUB_INFO.chairperson}</p>

            <h3>Kontakt</h3>
            <p>
              Telefon: {CLUB_INFO.phone}
              <br />
              Fax: {CLUB_INFO.fax}
              <br />
              E-Mail: <a href={`mailto:${CLUB_INFO.email}`}>{CLUB_INFO.email}</a>
            </p>

            <h3>Registereintrag</h3>
            <p>
              Eintragung im Registergericht: {CLUB_INFO.registerCourt}
              <br />
              Registernummer: {CLUB_INFO.registerNumber}
            </p>

            <h2>Disclaimer</h2>

            <h3>Haftung für Inhalte</h3>
            <p>
              Als Diensteanbieter sind wir gemäß § 7 Abs. 1 TMG für eigene Inhalte auf diesen
              Seiten nach den allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10 TMG sind wir
              als Diensteanbieter jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde
              Informationen zu überwachen oder nach Umständen zu forschen, die auf eine
              rechtswidrige Tätigkeit hinweisen. Verpflichtungen zur Entfernung oder Sperrung der
              Nutzung von Informationen nach den allgemeinen Gesetzen bleiben hiervon unberührt.
              Eine diesbezügliche Haftung ist jedoch erst ab dem Zeitpunkt der Kenntnis einer
              konkreten Rechtsverletzung möglich. Bei Bekanntwerden von entsprechenden
              Rechtsverletzungen werden wir diese Inhalte umgehend entfernen.
            </p>

            <h3>Haftung für Links</h3>
            <p>
              Unser Angebot enthält Links zu externen Webseiten Dritter, auf deren Inhalte wir
              keinen Einfluss haben. Deshalb können wir für diese fremden Inhalte auch keine Gewähr
              übernehmen. Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter
              oder Betreiber der Seiten verantwortlich. Die verlinkten Seiten wurden zum Zeitpunkt
              der Verlinkung auf mögliche Rechtsverstöße überprüft. Rechtswidrige Inhalte waren zum
              Zeitpunkt der Verlinkung nicht erkennbar. Eine permanente inhaltliche Kontrolle der
              verlinkten Seiten ist jedoch ohne konkrete Anhaltspunkte einer Rechtsverletzung nicht
              zumutbar. Bei Bekanntwerden von Rechtsverletzungen werden wir derartige Links umgehend
              entfernen.
            </p>

            <h3>Urheberrecht</h3>
            <p>
              Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten
              unterliegen dem deutschen Urheberrecht. Die Vervielfältigung, Bearbeitung, Verbreitung
              und jede Art der Verwertung außerhalb der Grenzen des Urheberrechtes bedürfen der
              schriftlichen Zustimmung des jeweiligen Autors bzw. Erstellers. Downloads und Kopien
              dieser Seite sind nur für den privaten, nicht kommerziellen Gebrauch gestattet. Soweit
              die Inhalte auf dieser Seite nicht vom Betreiber erstellt wurden, werden die
              Urheberrechte Dritter beachtet. Insbesondere werden Inhalte Dritter als solche
              gekennzeichnet. Sollten Sie trotzdem auf eine Urheberrechtsverletzung aufmerksam
              werden, bitten wir um einen entsprechenden Hinweis. Bei Bekanntwerden von
              Rechtsverletzungen werden wir derartige Inhalte umgehend entfernen.
            </p>

            <h3>Alternative Streitbeilegung</h3>
            <p>
              Die Europäische Kommission stellt eine Plattform für die außergerichtliche
              Online-Streitbeilegung (OS-Plattform) bereit, aufrufbar unter{' '}
              <a href="http://ec.europa.eu/odr" target="_blank" rel="noopener noreferrer">
                ec.europa.eu/odr
              </a>
              . Wir sind zur Teilnahme an einem Streitbeilegungsverfahren vor einer
              Verbraucherschlichtungsstelle weder verpflichtet noch bereit.
            </p>

            <p className="mt-10 text-[13px] text-leather">
              Mitgliedsantrag inklusive Satzung sowie die Erklärung zur Datenverarbeitung sind auf
              Anfrage über die oben genannten Kontaktdaten erhältlich.
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}

```

## `src/pages/LinksPage.tsx`

```tsx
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

```

## `src/pages/ProbetrainingPage.tsx`

```tsx
import React, { useState } from 'react';
import { Clock, ExternalLink, MapPin, Plus, Snowflake, Sun, Target, X } from 'lucide-react';
import { TRAINING_LOCATIONS, type RoutePath } from '../data/clubData';
import {
  clearBowPreference,
  loadBowPreference,
  type QuizBowPreference,
} from '../lib/bowQuizState';
import { submitClubForm, type FormSubmitResult } from '../lib/formSubmit';
import { PageHero, Reveal } from '../components/Primitives';
import { FormResultPanel } from '../components/FormResultPanel';

const BOW_PREFERENCE_OPTIONS = [
  'Noch offen / egal',
  'Recurve blank',
  'Langbogen',
  'Recurve Visier',
  'Compound',
  'Compound blank',
];

interface TrialParticipant {
  id: number;
  name: string;
  trainingType: 'Erwachsenentraining' | 'Kindertraining';
}

export function ProbetrainingPage({ onNavigate }: { onNavigate: (path: RoutePath) => void }) {
  const [quizPref, setQuizPref] = useState<QuizBowPreference | null>(() => loadBowPreference());
  const [bowPreference, setBowPreference] = useState<string>(
    () => loadBowPreference()?.primary ?? 'Noch offen / egal',
  );
  const [email, setEmail] = useState('');
  const [nextId, setNextId] = useState(2);
  const [participants, setParticipants] = useState<TrialParticipant[]>(() => [
    {
      id: 1,
      name: '',
      trainingType: loadBowPreference()?.trainingType ?? 'Erwachsenentraining',
    },
  ]);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<FormSubmitResult | null>(null);

  const handleClearQuizPref = () => {
    clearBowPreference();
    setQuizPref(null);
    setBowPreference('Noch offen / egal');
  };

  const addParticipant = () => {
    setParticipants((prev) => [
      ...prev,
      { id: nextId, name: '', trainingType: 'Erwachsenentraining' },
    ]);
    setNextId((id) => id + 1);
  };

  const removeParticipant = (id: number) => {
    setParticipants((prev) => (prev.length > 1 ? prev.filter((p) => p.id !== id) : prev));
  };

  const updateParticipant = <K extends keyof TrialParticipant>(
    id: number,
    field: K,
    value: TrialParticipant[K],
  ) => {
    setParticipants((prev) =>
      prev.map((p) => (p.id === id ? { ...p, [field]: value } : p)),
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setResult(null);

    const lines = [
      `E-Mail: ${email.trim()}`,
      '',
      'Teilnehmer:',
      ...participants.map(
        (p, idx) => `${idx + 1}. Name: ${p.name.trim()}, Trainingsart: ${p.trainingType}`,
      ),
    ];

    if (bowPreference && bowPreference !== 'Noch offen / egal') {
      lines.push('');
      if (quizPref && quizPref.primary === bowPreference) {
        lines.push(`Bogen-Präferenz (laut Bogen-Quiz): ${bowPreference}`);
        if (quizPref.alternative) {
          lines.push(`Alternative laut Quiz: ${quizPref.alternative}`);
        }
        if (quizPref.experienceLabel) {
          lines.push(`Erfahrungsstand laut Quiz: ${quizPref.experienceLabel}`);
        }
        if (quizPref.showCompoundNote) {
          lines.push(
            'Hinweis aus Quiz: Hat Interesse an Compound-Technik angegeben (Einstiegshinweis wurde angezeigt).',
          );
        }
      } else {
        lines.push(`Bogen-Präferenz: ${bowPreference}`);
      }
    }

    const submitResult = await submitClubForm(
      'Anfrage Probetraining',
      lines.join('\n'),
      email.trim(),
    );
    setSubmitting(false);
    setResult(submitResult);

    if (submitResult.mode === 'sent') {
      clearBowPreference();
      setQuizPref(null);
      setBowPreference('Noch offen / egal');
      setEmail('');
      setParticipants([{ id: nextId, name: '', trainingType: 'Erwachsenentraining' }]);
      setNextId((id) => id + 1);
    }
  };

  return (
    <>
      <PageHero
        breadcrumb="Probetraining"
        title="Probetraining vereinbaren"
        onNavigate={onNavigate}
      />

      <section className="py-[72px] md:py-[108px]">
        <div className="mx-auto max-w-[1180px] px-5 md:px-8">
          <Reveal className="mb-8 max-w-[760px]">
            <p className="mb-4 text-ink-soft">
              Ob Erwachsenen- oder Kindertraining – schnupper unverbindlich in den Bogensport
              hinein. Trag einfach deine Daten ein, wir melden uns anschließend bei dir mit einem
              passenden Termin.
            </p>
            <p className="m-0 text-ink-soft">
              In der kalten Jahreszeit trainieren wir unten in der Dobichauer Straße 4 in
              Großjena, in der wärmeren Jahreszeit oben auf dem Sportplatz in Großjena – jeweils
              von 18 bis 20 Uhr.
            </p>
            <p className="mt-3 text-[14.5px] text-ink-soft">
              Noch Fragen zu Ausrüstung, Ablauf oder Bogenklassen?{' '}
              <a
                href="#/fuer-einsteiger"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/fuer-einsteiger');
                }}
                className="font-semibold text-teal underline underline-offset-4 transition-colors hover:text-leather"
              >
                Zur Seite „Für Einsteiger“
              </a>
            </p>
          </Reveal>

          <Reveal className="mb-10 max-w-[720px]">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {TRAINING_LOCATIONS.map((loc) => {
                const Icon = loc.id === 'winter' ? Snowflake : Sun;
                const accentClass = loc.id === 'winter' ? 'text-teal' : 'text-leather';
                return (
                  <div
                    key={loc.id}
                    className="flex flex-col justify-between rounded-[3px] border border-ink/10 bg-white p-5"
                  >
                    <div>
                      <div className={`mb-2.5 flex items-center gap-2 ${accentClass}`}>
                        <Icon className="h-4 w-4 shrink-0" />
                        <span className="text-[11.5px] font-bold uppercase tracking-[0.1em]">
                          {loc.season}
                        </span>
                      </div>
                      <h3 className="font-display text-[19px] font-semibold text-ink">
                        {loc.title}
                      </h3>
                      <p className="mt-0.5 text-[14px] text-ink-soft">{loc.subtitle}</p>
                      <p className="mt-2.5 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-ink">
                        <Clock className="h-3.5 w-3.5 text-leather" />
                        {loc.time}
                      </p>
                    </div>
                    <a
                      href={loc.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center justify-center gap-2 rounded-[3px] border border-teal/40 px-3.5 py-2.5 text-[13.5px] font-semibold text-teal transition-colors hover:border-teal hover:bg-teal hover:text-white"
                    >
                      <MapPin className="h-4 w-4 shrink-0" />
                      <span>Route in Google Maps</span>
                      <ExternalLink className="h-3.5 w-3.5 shrink-0 opacity-75" />
                    </a>
                  </div>
                );
              })}
            </div>
          </Reveal>

          <Reveal>
            <form onSubmit={handleSubmit} className="max-w-[720px]">
              <div className="mb-[22px] rounded-[3px] border border-ink/10 bg-white p-[22px] sm:p-8">
                <h4 className="mb-5 font-body text-[15px] font-bold uppercase tracking-[0.04em] text-leather">
                  Kontaktdaten
                </h4>
                <div className="grid grid-cols-1 gap-[18px]">
                  <div>
                    <label
                      htmlFor="pt-email"
                      className="mb-[7px] block text-[12.5px] font-semibold tracking-[0.04em] text-ink-soft"
                    >
                      E-Mail-Adresse
                    </label>
                    <input
                      id="pt-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full rounded-[3px] border border-ink/[0.18] bg-sand px-3.5 py-3 font-body text-[15px] text-ink transition-colors focus:border-teal focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="pt-bow-pref"
                      className="mb-[7px] block text-[12.5px] font-semibold tracking-[0.04em] text-ink-soft"
                    >
                      Bogen-Präferenz (optional)
                    </label>
                    <select
                      id="pt-bow-pref"
                      value={bowPreference}
                      onChange={(e) => setBowPreference(e.target.value)}
                      className="w-full rounded-[3px] border border-ink/[0.18] bg-sand px-3.5 py-3 font-body text-[15px] text-ink transition-colors focus:border-teal focus:bg-white focus:outline-none"
                    >
                      {BOW_PREFERENCE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                    {quizPref && (
                      <div className="mt-2.5 flex flex-wrap items-start justify-between gap-2 rounded-[3px] border-l-[3px] border-teal bg-teal/[0.07] px-3.5 py-2.5 text-[13px] text-ink-soft">
                        <div className="flex items-start gap-2">
                          <Target className="mt-0.5 h-4 w-4 shrink-0 text-teal" />
                          <span>
                            Aus deinem Bogen-Quiz übernommen:{' '}
                            <strong className="font-semibold text-ink">{quizPref.primary}</strong>
                            {quizPref.alternative ? ` (Alternative: ${quizPref.alternative})` : ''}
                            . Du kannst die Auswahl oben jederzeit ändern.
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={handleClearQuizPref}
                          aria-label="Quiz-Vorschlag entfernen"
                          className="inline-flex cursor-pointer items-center gap-1 font-semibold text-leather underline underline-offset-2 transition-colors hover:text-ink"
                        >
                          <X className="h-3.5 w-3.5" />
                          Entfernen
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div className="mb-[22px] rounded-[3px] border border-ink/10 bg-white p-[22px] sm:p-8">
                {participants.map((person, index) => (
                  <div
                    key={person.id}
                    className={`relative ${
                      index > 0 ? 'mt-4 border-t border-dashed border-ink/[0.16] pt-5' : ''
                    }`}
                  >
                    <div className="mb-5 flex items-center justify-between gap-4">
                      <h4 className="m-0 font-body text-[15px] font-bold uppercase tracking-[0.04em] text-leather">
                        Teilnehmer {index + 1}
                      </h4>
                      {participants.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeParticipant(person.id)}
                          className="cursor-pointer bg-transparent text-[12.5px] font-semibold text-leather underline underline-offset-2 transition-colors hover:text-ink"
                        >
                          Entfernen
                        </button>
                      )}
                    </div>

                    <div className="grid grid-cols-1 gap-[18px] sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor={`pt-name-${person.id}`}
                          className="mb-[7px] block text-[12.5px] font-semibold tracking-[0.04em] text-ink-soft"
                        >
                          Vor- und Nachname
                        </label>
                        <input
                          id={`pt-name-${person.id}`}
                          type="text"
                          required
                          value={person.name}
                          onChange={(e) => updateParticipant(person.id, 'name', e.target.value)}
                          className="w-full rounded-[3px] border border-ink/[0.18] bg-sand px-3.5 py-3 font-body text-[15px] text-ink transition-colors focus:border-teal focus:bg-white focus:outline-none"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor={`pt-type-${person.id}`}
                          className="mb-[7px] block text-[12.5px] font-semibold tracking-[0.04em] text-ink-soft"
                        >
                          Trainingsart
                        </label>
                        <select
                          id={`pt-type-${person.id}`}
                          value={person.trainingType}
                          onChange={(e) =>
                            updateParticipant(
                              person.id,
                              'trainingType',
                              e.target.value as TrialParticipant['trainingType'],
                            )
                          }
                          className="w-full rounded-[3px] border border-ink/[0.18] bg-sand px-3.5 py-3 font-body text-[15px] text-ink transition-colors focus:border-teal focus:bg-white focus:outline-none"
                        >
                          <option value="Erwachsenentraining">Erwachsenentraining</option>
                          <option value="Kindertraining">Kindertraining</option>
                        </select>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={addParticipant}
                className="mb-5 inline-flex cursor-pointer items-center gap-2 rounded-[3px] border-[1.5px] border-dashed border-teal bg-transparent px-5 py-3 text-[14px] font-semibold text-teal transition-all hover:border-solid hover:bg-teal/[0.08]"
              >
                <Plus className="h-4 w-4" />
                Weitere Person hinzufügen
              </button>

              <div className="mt-2 flex flex-wrap items-center gap-[18px]">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex cursor-pointer items-center gap-2.5 rounded-[3px] bg-leather px-[26px] py-[14px] text-[14.5px] font-semibold tracking-[0.02em] text-white transition-all hover:-translate-y-0.5 hover:bg-leather-light disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {submitting ? 'Wird gesendet …' : 'Anfrage senden'}
                </button>
                <span className="max-w-[44ch] text-[13px] text-leather">
                  Deine Anfrage geht direkt an uns – wir melden uns zeitnah zurück.
                </span>
              </div>

              <FormResultPanel result={result} />
            </form>
          </Reveal>
        </div>
      </section>
    </>
  );
}

```

## `src/pages/TerminePage.tsx`

```tsx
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

```

## `src/pages/TurnierAnmeldungPage.tsx`

```tsx
import React, { useState } from 'react';
import { Calendar, Lock, Plus } from 'lucide-react';
import type { RoutePath } from '../data/clubData';
import { submitClubForm, type FormSubmitResult } from '../lib/formSubmit';
import {
  getTournamentInfo,
  HOME_TOURNAMENTS,
  type AgeClass,
  type BowClass,
  type Gender,
  type HomeTournamentId,
} from '../lib/tournaments';
import { PageHero, Reveal } from '../components/Primitives';
import { FormResultPanel } from '../components/FormResultPanel';

interface TournamentParticipant {
  id: number;
  name: string;
  ageClass: AgeClass;
  gender: Gender;
  bowClass: BowClass;
}

export function TurnierAnmeldungPage({ onNavigate }: { onNavigate: (path: RoutePath) => void }) {
  const [tournamentId, setTournamentId] = useState<HomeTournamentId>('november-2027');
  const [email, setEmail] = useState('');
  const [nextId, setNextId] = useState(2);
  const [participants, setParticipants] = useState<TournamentParticipant[]>([
    {
      id: 1,
      name: '',
      ageClass: 'U12',
      gender: 'männlich',
      bowClass: 'Langbogen',
    },
  ]);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<FormSubmitResult | null>(null);

  const selectedTournament = getTournamentInfo(tournamentId);
  const isClosed = selectedTournament.registrationClosed === true;

  const addParticipant = () => {
    if (isClosed) return;
    setParticipants((prev) => [
      ...prev,
      {
        id: nextId,
        name: '',
        ageClass: 'U12',
        gender: 'männlich',
        bowClass: 'Langbogen',
      },
    ]);
    setNextId((id) => id + 1);
  };

  const removeParticipant = (id: number) => {
    setParticipants((prev) => (prev.length > 1 ? prev.filter((p) => p.id !== id) : prev));
  };

  const updateParticipant = <K extends keyof TournamentParticipant>(
    id: number,
    field: K,
    value: TournamentParticipant[K],
  ) => {
    setParticipants((prev) =>
      prev.map((p) => (p.id === id ? { ...p, [field]: value } : p)),
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isClosed) return;

    setSubmitting(true);
    setResult(null);

    const cleanParticipants = participants.map((p) => ({
      name: p.name.trim(),
      ageClass: p.ageClass,
      gender: p.gender,
      bowClass: p.bowClass,
    }));

    const lines = [
      `Turnier: ${selectedTournament.title} (${selectedTournament.dateLabel})`,
      `E-Mail: ${email.trim()}`,
      '',
      'Teilnehmer:',
      ...cleanParticipants.map(
        (p, idx) =>
          `${idx + 1}. Name: ${p.name}, Altersklasse: ${p.ageClass}, Geschlecht: ${p.gender}, Bogenklasse: ${p.bowClass}`,
      ),
    ];

    const submitResult = await submitClubForm(
      `Turnieranmeldung ${selectedTournament.title} (${selectedTournament.shortLabel})`,
      lines.join('\n'),
      email.trim(),
    );

    setSubmitting(false);
    setResult(submitResult);

    if (submitResult.mode === 'sent') {
      setEmail('');
      setParticipants([
        {
          id: nextId,
          name: '',
          ageClass: 'U12',
          gender: 'männlich',
          bowClass: 'Langbogen',
        },
      ]);
      setNextId((id) => id + 1);
    }
  };

  return (
    <>
      <PageHero
        breadcrumb="Turnier-Anmeldung"
        title="Anmeldung 3D Bogenjagd-Turnier"
        onNavigate={onNavigate}
      />

      <section className="py-[72px] md:py-[108px]">
        <div className="mx-auto max-w-[1180px] px-5 md:px-8">
          <Reveal className="mb-8 max-w-[760px]">
            <p className="mb-4 text-ink-soft">
              Melde dich und ggf. weitere Personen für eines unserer beiden Heimturniere in
              Großjena an. Bitte Altersklasse, Geschlecht und Bogenklasse für jede teilnehmende
              Person angeben – deine Anmeldung wird direkt per E-Mail an uns übermittelt.
            </p>
            <p className="m-0 font-semibold text-leather">
              Der Anmeldeschluss wird noch bekanntgegeben.
            </p>
            <p className="mt-3 text-[14.5px] text-ink-soft">
              Unsicher bei der Bogen- oder Altersklasse?{' '}
              <a
                href="#/fuer-einsteiger"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/fuer-einsteiger');
                }}
                className="font-semibold text-teal underline underline-offset-4 transition-colors hover:text-leather"
              >
                Erklärung unter „Für Einsteiger“ ansehen
              </a>
            </p>
          </Reveal>

          <Reveal>
            <form onSubmit={handleSubmit} className="max-w-[720px]">
              <div className="mb-[22px] rounded-[3px] border border-ink/10 bg-white p-[22px] sm:p-8">
                <h4 className="mb-4 font-body text-[15px] font-bold uppercase tracking-[0.04em] text-leather">
                  Turnier auswählen
                </h4>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {HOME_TOURNAMENTS.map((t) => {
                    const active = tournamentId === t.id;
                    return (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setTournamentId(t.id)}
                        className={`flex cursor-pointer flex-col items-start rounded-[3px] border p-4 text-left transition-all ${
                          active
                            ? 'border-teal bg-teal/[0.08] ring-1 ring-teal'
                            : 'border-ink/[0.15] bg-sand/50 hover:border-teal/50 hover:bg-white'
                        }`}
                      >
                        <div className="flex w-full flex-wrap items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-[0.08em] text-teal">
                            <Calendar className="h-3.5 w-3.5" />
                            {t.dateLabel}
                          </span>
                          {t.registrationClosed && (
                            <span className="inline-flex items-center gap-1 rounded-[3px] bg-red-100 px-2 py-0.5 text-[11.5px] font-semibold text-red-800">
                              <Lock className="h-3 w-3" />
                              Geschlossen
                            </span>
                          )}
                        </div>
                        <span className="mt-1.5 font-display text-[17.5px] font-semibold leading-snug text-ink">
                          {t.title}
                        </span>
                        <span className="mt-1 text-[12.5px] text-ink-soft">{t.subtitle}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {isClosed && (
                <div className="mb-[22px] flex items-start gap-3 rounded-[3px] border border-red-200 bg-red-50 px-5 py-4 text-[14.5px] text-red-900">
                  <Lock className="mt-0.5 h-5 w-5 shrink-0 text-red-700" />
                  <div>
                    <p className="m-0 font-semibold">
                      Die Online-Anmeldung für {selectedTournament.title} ist geschlossen.
                    </p>
                    <p className="mt-1 mb-0 text-[13.5px] text-red-800">
                      Online werden aktuell keine weiteren Anmeldungen angenommen. Bei Fragen
                      erreicht ihr uns direkt über die Kontaktseite.
                    </p>
                  </div>
                </div>
              )}

              <fieldset disabled={isClosed} className="m-0 border-0 p-0 disabled:opacity-60">
                <div className="mb-[22px] rounded-[3px] border border-ink/10 bg-white p-[22px] sm:p-8">
                  <h4 className="mb-5 font-body text-[15px] font-bold uppercase tracking-[0.04em] text-leather">
                    Kontaktdaten
                  </h4>
                  <div className="grid grid-cols-1 gap-[18px]">
                    <div>
                      <label
                        htmlFor="ta-email"
                        className="mb-[7px] block text-[12.5px] font-semibold tracking-[0.04em] text-ink-soft"
                      >
                        E-Mail-Adresse
                      </label>
                      <input
                        id="ta-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full rounded-[3px] border border-ink/[0.18] bg-sand px-3.5 py-3 font-body text-[15px] text-ink transition-colors focus:border-teal focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>
                </div>

                <div className="mb-[22px] rounded-[3px] border border-ink/10 bg-white p-[22px] sm:p-8">
                  {participants.map((person, index) => (
                    <div
                      key={person.id}
                      className={`relative ${
                        index > 0 ? 'mt-4 border-t border-dashed border-ink/[0.16] pt-5' : ''
                      }`}
                    >
                      <div className="mb-5 flex items-center justify-between gap-4">
                        <h4 className="m-0 font-body text-[15px] font-bold uppercase tracking-[0.04em] text-leather">
                          Teilnehmer {index + 1}
                        </h4>
                        {participants.length > 1 && (
                          <button
                            type="button"
                            onClick={() => removeParticipant(person.id)}
                            className="cursor-pointer bg-transparent text-[12.5px] font-semibold text-leather underline underline-offset-2 transition-colors hover:text-ink"
                          >
                            Entfernen
                          </button>
                        )}
                      </div>

                      <div className="mb-[18px] grid grid-cols-1 gap-[18px]">
                        <div>
                          <label
                            htmlFor={`ta-name-${person.id}`}
                            className="mb-[7px] block text-[12.5px] font-semibold tracking-[0.04em] text-ink-soft"
                          >
                            Vor- und Nachname
                          </label>
                          <input
                            id={`ta-name-${person.id}`}
                            type="text"
                            required
                            value={person.name}
                            onChange={(e) => updateParticipant(person.id, 'name', e.target.value)}
                            className="w-full rounded-[3px] border border-ink/[0.18] bg-sand px-3.5 py-3 font-body text-[15px] text-ink transition-colors focus:border-teal focus:bg-white focus:outline-none"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 gap-[18px] sm:grid-cols-3">
                        <div>
                          <label
                            htmlFor={`ta-age-${person.id}`}
                            className="mb-[7px] block text-[12.5px] font-semibold tracking-[0.04em] text-ink-soft"
                          >
                            Altersklasse
                          </label>
                          <select
                            id={`ta-age-${person.id}`}
                            value={person.ageClass}
                            onChange={(e) =>
                              updateParticipant(
                                person.id,
                                'ageClass',
                                e.target.value as TournamentParticipant['ageClass'],
                              )
                            }
                            className="w-full rounded-[3px] border border-ink/[0.18] bg-sand px-3.5 py-3 font-body text-[15px] text-ink transition-colors focus:border-teal focus:bg-white focus:outline-none"
                          >
                            <option value="U12">U12</option>
                            <option value="U18">U18</option>
                            <option value="Erwachsene">Erwachsene</option>
                          </select>
                        </div>

                        <div>
                          <label
                            htmlFor={`ta-gender-${person.id}`}
                            className="mb-[7px] block text-[12.5px] font-semibold tracking-[0.04em] text-ink-soft"
                          >
                            Geschlecht
                          </label>
                          <select
                            id={`ta-gender-${person.id}`}
                            value={person.gender}
                            onChange={(e) =>
                              updateParticipant(
                                person.id,
                                'gender',
                                e.target.value as TournamentParticipant['gender'],
                              )
                            }
                            className="w-full rounded-[3px] border border-ink/[0.18] bg-sand px-3.5 py-3 font-body text-[15px] text-ink transition-colors focus:border-teal focus:bg-white focus:outline-none"
                          >
                            <option value="männlich">männlich</option>
                            <option value="weiblich">weiblich</option>
                          </select>
                        </div>

                        <div>
                          <label
                            htmlFor={`ta-bow-${person.id}`}
                            className="mb-[7px] block text-[12.5px] font-semibold tracking-[0.04em] text-ink-soft"
                          >
                            Bogenklasse
                          </label>
                          <select
                            id={`ta-bow-${person.id}`}
                            value={person.bowClass}
                            onChange={(e) =>
                              updateParticipant(
                                person.id,
                                'bowClass',
                                e.target.value as TournamentParticipant['bowClass'],
                              )
                            }
                            className="w-full rounded-[3px] border border-ink/[0.18] bg-sand px-3.5 py-3 font-body text-[15px] text-ink transition-colors focus:border-teal focus:bg-white focus:outline-none"
                          >
                            <option value="Langbogen">Langbogen</option>
                            <option value="Recurve blank">Recurve blank</option>
                            <option value="Recurve Visier">Recurve Visier</option>
                            <option value="Compound">Compound</option>
                            <option value="Compound blank">Compound blank</option>
                          </select>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={addParticipant}
                  disabled={isClosed}
                  className="mb-5 inline-flex cursor-pointer items-center gap-2 rounded-[3px] border-[1.5px] border-dashed border-teal bg-transparent px-5 py-3 text-[14px] font-semibold text-teal transition-all hover:border-solid hover:bg-teal/[0.08] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <Plus className="h-4 w-4" />
                  Weitere Person hinzufügen
                </button>

                <div className="mt-2 flex flex-wrap items-center gap-[18px]">
                  <button
                    type="submit"
                    disabled={submitting || isClosed}
                    className="inline-flex cursor-pointer items-center gap-2.5 rounded-[3px] bg-leather px-[26px] py-[14px] text-[14.5px] font-semibold tracking-[0.02em] text-white transition-all hover:-translate-y-0.5 hover:bg-leather-light disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {isClosed
                      ? 'Anmeldung geschlossen'
                      : submitting
                        ? 'Wird gesendet …'
                        : 'Zum Turnier anmelden'}
                  </button>
                  <span className="max-w-[44ch] text-[13px] text-leather">
                    Deine Anmeldung geht direkt per E-Mail an uns – wir bestätigen sie zeitnah.
                  </span>
                </div>
              </fieldset>

              <FormResultPanel result={result} />
            </form>
          </Reveal>
        </div>
      </section>
    </>
  );
}

```

## `src/pages/VideoPage.tsx`

```tsx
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

```

## `tsconfig.json`

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "experimentalDecorators": true,
    "useDefineForClassFields": false,
    "module": "ESNext",
    "types": ["vite/client"],
    "lib": [
      "ES2022",
      "DOM",
      "DOM.Iterable"
    ],
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "isolatedModules": true,
    "moduleDetection": "force",
    "allowJs": true,
    "jsx": "react-jsx",
    "paths": {
      "@/*": [
        "./*"
      ]
    },
    "allowImportingTsExtensions": true,
    "noEmit": true
  },
  "exclude": ["dist"]
}

```

## `vite.config.ts`

```ts
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
    ],
    // Pre-bundle pre-installed React hook libraries at boot so lazy discovery
    // with HMR disabled cannot split React across mismatched .vite/deps hashes.
    optimizeDeps: {
      include: ['react', 'react-dom', 'react-dom/client', 'lucide-react'],
    },
    resolve: {
      dedupe: ['react', 'react-dom'],
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});

```

