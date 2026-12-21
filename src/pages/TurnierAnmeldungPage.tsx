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
