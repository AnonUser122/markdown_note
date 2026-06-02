import type { Note } from '../types/note';

export function filterNotesByKeyword(notes: Note[], keyword: string): Note[] {
  const normalized = keyword.trim().toLowerCase();
  if (!normalized) {
    return notes;
  }

  return notes.filter(
    (note) =>
      note.title.toLowerCase().includes(normalized) ||
      note.content.toLowerCase().includes(normalized),
  );
}

export function findNoteById(notes: Note[], id?: string): Note | undefined {
  if (!id) {
    return undefined;
  }
  return notes.find((note) => note.id === id);
}

export function getNextSelectedNoteId(notes: Note[], deletedId: string): string | undefined {
  const currentIndex = notes.findIndex((note) => note.id === deletedId);
  if (currentIndex === -1 || notes.length <= 1) {
    return undefined;
  }

  return currentIndex < notes.length - 1
    ? notes[currentIndex + 1].id
    : notes[currentIndex - 1].id;
}
