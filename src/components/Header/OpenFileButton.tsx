import { useRef, type ChangeEvent } from 'react';

interface OpenFileButtonProps {
  onFileSelect: (file: File) => void;
}

export default function OpenFileButton({ onFileSelect }: OpenFileButtonProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleClick = () => {
    inputRef.current?.click();
  };

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      onFileSelect(file);
    }
    event.target.value = '';
  };

  return (
    <>
      <input
        ref={inputRef}
        type="file"
        accept=".md,.markdown"
        className="hidden"
        onChange={handleChange}
        aria-label="导入 Markdown 文件"
      />
      <button
        type="button"
        onClick={handleClick}
        title="支持 .md 和 .markdown 文件"
        className="rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 shadow-sm transition-colors hover:border-slate-300 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-slate-300 focus:ring-offset-2"
      >
        导入文件
      </button>
    </>
  );
}
