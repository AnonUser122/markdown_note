import OpenFileButton from './OpenFileButton';

interface HeaderProps {
  onFileSelect: (file: File) => void;
}

export default function Header({ onFileSelect }: HeaderProps) {
  return (
    <header className="flex h-16 shrink-0 items-center justify-between border-b border-slate-200 bg-white px-6">
      <div className="min-w-0">
        <h1 className="text-base font-semibold tracking-tight text-slate-950">Markdown 笔记</h1>
        <p className="mt-0.5 text-xs text-slate-500">刘祈蒙的本地 Markdown 写作与实时预览工具</p>
      </div>
      <OpenFileButton onFileSelect={onFileSelect} />
    </header>
  );
}
