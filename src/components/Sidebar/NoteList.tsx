import type { Note } from '../../types/note';

interface NoteListProps {
  notes: Note[];
  selectedNoteId?: string;
  onSelectNote: (id: string) => void;
  onDeleteNote: (id: string) => void;
}

export default function NoteList({
  notes,
  selectedNoteId,
  onSelectNote,
  onDeleteNote,
}: NoteListProps) {
  return (
    <div className="flex-1 overflow-y-auto px-3 pb-3">
      <div className="flex items-center justify-between px-1 py-2">
        <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
          笔记
        </h2>
        <span className="rounded-full bg-slate-200/70 px-2 py-0.5 text-xs font-medium text-slate-600">
          {notes.length}
        </span>
      </div>

      {notes.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-200 bg-white px-4 py-6 text-center">
          <p className="text-sm font-medium text-slate-700">还没有可显示的笔记</p>
          <p className="mt-1 text-xs leading-5 text-slate-500">
            新建一篇笔记，或导入 Markdown 文件开始写作。
          </p>
        </div>
      ) : (
        <ul className="space-y-1.5">
          {notes.map((note) => {
            const isSelected = selectedNoteId === note.id;

            return (
              <li key={note.id} className="group flex items-center gap-1.5">
                <button
                  type="button"
                  className={`min-w-0 flex-1 rounded-xl px-3 py-2.5 text-left text-sm transition-colors ${
                    isSelected
                      ? 'bg-white text-slate-950 shadow-sm ring-1 ring-slate-200'
                      : 'text-slate-700 hover:bg-white/80 hover:text-slate-950'
                  }`}
                  onClick={() => onSelectNote(note.id)}
                >
                  <span className="block truncate font-medium">{note.title || '未命名笔记'}</span>
                </button>
                <button
                  type="button"
                  className="shrink-0 rounded-lg px-2 py-2 text-xs font-medium text-slate-400 opacity-0 transition-all hover:bg-red-50 hover:text-red-600 focus:opacity-100 focus:outline-none focus:ring-2 focus:ring-red-100 group-hover:opacity-100"
                  onClick={() => onDeleteNote(note.id)}
                  aria-label="删除笔记"
                  title="删除笔记"
                >
                  删除
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
