export interface Note {
  id: string;
  title: string;
  content: string;
  createdAt: number;
  updatedAt: number;
}

export type NoteUpdates = Partial<Pick<Note, 'title' | 'content'>>;
