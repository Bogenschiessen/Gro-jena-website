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
