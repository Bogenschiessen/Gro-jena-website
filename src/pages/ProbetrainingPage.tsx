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
