interface NewNoteButtonProps {
  onClick: () => void;
}

export default function NewNoteButton({ onClick }: NewNoteButtonProps) {
  return (
    <div className="border-t border-slate-200 bg-slate-50 px-4 py-4">
      <button
        type="button"
        onClick={onClick}
        className="w-full rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-medium text-white shadow-sm transition-colors hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2"
      >
        新建笔记
      </button>
    </div>
  );
}
