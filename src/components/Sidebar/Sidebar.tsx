import type { Note } from '../../types/note';
import SearchBox from './SearchBox';
import NoteList from './NoteList';
import NewNoteButton from './NewNoteButton';

interface SidebarProps {
  notes: Note[];
  searchKeyword: string;
  onSearchChange: (value: string) => void;
  selectedNoteId?: string;
  onSelectNote: (id: string) => void;
  onDeleteNote: (id: string) => void;
  onCreateNote: () => void;
}

export default function Sidebar({
  notes,
  searchKeyword,
  onSearchChange,
  selectedNoteId,
  onSelectNote,
  onDeleteNote,
  onCreateNote,
}: SidebarProps) {
  return (
    <aside className="flex h-full w-[300px] shrink-0 flex-col border-r border-slate-200 bg-slate-50/80">
      <SearchBox value={searchKeyword} onChange={onSearchChange} />
      <NoteList
        notes={notes}
        selectedNoteId={selectedNoteId}
        onSelectNote={onSelectNote}
        onDeleteNote={onDeleteNote}
      />
      <NewNoteButton onClick={onCreateNote} />
    </aside>
  );
}
