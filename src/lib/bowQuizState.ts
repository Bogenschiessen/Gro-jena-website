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
