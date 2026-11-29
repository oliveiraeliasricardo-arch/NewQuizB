export type PlayerTitleId =
  | 'peregrino'
  | 'discipulo'
  | 'levita'
  | 'profeta'
  | 'atalaia'
  | 'rei'
  | 'ramo'
  | 'estrela';

export interface PlayerTitleOption {
  id: PlayerTitleId;
  label: string;
}

export const PLAYER_TITLES: PlayerTitleOption[] = [
  { id: 'peregrino', label: 'Peregrino' },
  { id: 'discipulo', label: 'Discípulo' },
  { id: 'levita', label: 'Levita' },
  { id: 'profeta', label: 'Profeta' },
  { id: 'atalaia', label: 'Atalaia' },
  { id: 'rei', label: 'Embaixador' },
  { id: 'ramo', label: 'Servo' },
  { id: 'estrela', label: 'Mestre' },
];

const TITLE_STORAGE_KEY = 'quiz_biblico_player_title_v1';

export function getSavedPlayerTitle(): PlayerTitleId {
  try {
    const raw = window.localStorage.getItem(TITLE_STORAGE_KEY);
    if (raw && PLAYER_TITLES.some((t) => t.id === raw)) {
      return raw as PlayerTitleId;
    }
  } catch {
    // Ignore storage read errors
  }
  return 'peregrino';
}

export function savePlayerTitle(id: PlayerTitleId): void {
  try {
    window.localStorage.setItem(TITLE_STORAGE_KEY, id);
  } catch {
    // Ignore storage write errors
  }
}

export function getPlayerTitleLabel(id: PlayerTitleId): string {
  return PLAYER_TITLES.find((t) => t.id === id)?.label ?? 'Peregrino';
}
