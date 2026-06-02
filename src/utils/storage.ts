import type { Note } from '../types/note';

export const STORAGE_KEY = 'markdown-notes';

function isNote(value: unknown): value is Note {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const record = value as Record<string, unknown>;

  return (
    typeof record.id === 'string' &&
    typeof record.title === 'string' &&
    typeof record.content === 'string' &&
    typeof record.createdAt === 'number' &&
    typeof record.updatedAt === 'number'
  );
}

function isNoteArray(value: unknown): value is Note[] {
  return Array.isArray(value) && value.every(isNote);
}

export function buildNote(title: string, content: string): Note {
  const now = Date.now();
  return {
    id: crypto.randomUUID(),
    title: title.trim() || '未命名笔记',
    content,
    createdAt: now,
    updatedAt: now,
  };
}

export function createEmptyNote(): Note {
  return buildNote('未命名笔记', '');
}

export function loadNotes(): Note[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw === null) {
      return [];
    }

    const parsed: unknown = JSON.parse(raw);
    if (!isNoteArray(parsed)) {
      return [];
    }

    return parsed;
  } catch {
    return [];
  }
}

export function saveNotes(notes: Note[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
  } catch {
    // Ignore write failures (e.g. QuotaExceededError, private mode).
  }
}
