import { useCallback, useState } from 'react';
import type { Note, NoteUpdates } from '../types/note';
import { buildNote, createEmptyNote, loadNotes, saveNotes } from '../utils/storage';

function sortByUpdatedAt(notes: Note[]): Note[] {
  return [...notes].sort((a, b) => b.updatedAt - a.updatedAt);
}

function persistNotes(nextNotes: Note[]): Note[] {
  saveNotes(nextNotes);
  return nextNotes;
}

export function useNotes() {
  const [notes, setNotes] = useState<Note[]>(() => loadNotes());

  const addNote = useCallback((note: Note): Note => {
    setNotes((prev) => persistNotes(sortByUpdatedAt([note, ...prev])));
    return note;
  }, []);

  const createNote = useCallback((): Note => {
    return addNote(createEmptyNote());
  }, [addNote]);

  const importNote = useCallback(
    (title: string, content: string): Note => {
      return addNote(buildNote(title, content));
    },
    [addNote],
  );

  const updateNote = useCallback((id: string, updates: NoteUpdates) => {
    setNotes((prev) => {
      const exists = prev.some((note) => note.id === id);
      if (!exists) {
        return prev;
      }

      const next = sortByUpdatedAt(
        prev.map((note) =>
          note.id === id ? { ...note, ...updates, updatedAt: Date.now() } : note,
        ),
      );
      return persistNotes(next);
    });
  }, []);

  const deleteNote = useCallback((id: string) => {
    setNotes((prev) => {
      const next = prev.filter((note) => note.id !== id);
      if (next.length === prev.length) {
        return prev;
      }
      return persistNotes(next);
    });
  }, []);

  return {
    notes,
    createNote,
    importNote,
    updateNote,
    deleteNote,
  };
}
