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
