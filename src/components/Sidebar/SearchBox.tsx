interface SearchBoxProps {
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
}

export default function SearchBox({ value, onChange, disabled = false }: SearchBoxProps) {
  return (
    <div className="px-4 pb-3 pt-4">
      <label htmlFor="note-search" className="sr-only">
        搜索笔记
      </label>
      <input
        id="note-search"
        type="search"
        placeholder="搜索标题或正文"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
        className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-800 shadow-sm outline-none transition-colors placeholder:text-slate-400 hover:border-slate-300 focus:border-slate-400 focus:ring-2 focus:ring-slate-200 disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-400"
      />
    </div>
  );
}
