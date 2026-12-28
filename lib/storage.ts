import { Exhibit } from '@/types/exhibit';

const EXHIBITS_KEY = 'regret_exhibits';
const CURRENT_KEY = 'regret_current';

export function saveExhibit(exhibit: Exhibit): void {
  const existing = getExhibits();
  // 중복 저장 방지: 같은 id가 있으면 교체
  const filtered = existing.filter((e) => e.id !== exhibit.id);
  localStorage.setItem(EXHIBITS_KEY, JSON.stringify([exhibit, ...filtered]));
}

export function getExhibits(): Exhibit[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(EXHIBITS_KEY);
    return raw ? (JSON.parse(raw) as Exhibit[]) : [];
  } catch {
    return [];
  }
}

export function deleteExhibit(id: string): void {
  const filtered = getExhibits().filter((e) => e.id !== id);
  localStorage.setItem(EXHIBITS_KEY, JSON.stringify(filtered));
}

export function setCurrentExhibit(exhibit: Exhibit): void {
  localStorage.setItem(CURRENT_KEY, JSON.stringify(exhibit));
}

export function getCurrentExhibit(): Exhibit | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(CURRENT_KEY);
    return raw ? (JSON.parse(raw) as Exhibit) : null;
  } catch {
    return null;
  }
}

export function isAlreadySaved(id: string): boolean {
  return getExhibits().some((e) => e.id === id);
}

export function deleteAllExhibits(): void {
  localStorage.removeItem(EXHIBITS_KEY);
  localStorage.removeItem(CURRENT_KEY);
}
