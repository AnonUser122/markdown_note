import { memo } from 'react';

interface MarkdownEditorProps {
  title: string;
  content: string;
  onTitleChange: (title: string) => void;
  onContentChange: (content: string) => void;
  disabled?: boolean;
}

function MarkdownEditor({
  title,
  content,
  onTitleChange,
  onContentChange,
  disabled = false,
}: MarkdownEditorProps) {
  return (
    <section className="flex h-full w-2/5 shrink-0 flex-col border-r border-slate-200 bg-white">
      <div className="flex h-11 shrink-0 items-center border-b border-slate-100 px-5">
        <span className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
          编辑
        </span>
      </div>

      {disabled ? (
        <div className="flex flex-1 items-center justify-center px-8 text-center">
          <div className="max-w-xs rounded-2xl border border-dashed border-slate-200 bg-slate-50 px-6 py-8">
            <p className="text-sm font-medium text-slate-800">选择或新建一篇笔记</p>
            <p className="mt-2 text-sm leading-6 text-slate-500">
              你可以在左侧新建笔记，也可以导入本地 Markdown 文件。
            </p>
          </div>
        </div>
      ) : (
        <>
          <input
            type="text"
            value={title}
            onChange={(e) => onTitleChange(e.target.value)}
            placeholder="输入笔记标题"
            className="border-b border-slate-100 px-6 py-4 text-2xl font-semibold tracking-tight text-slate-950 outline-none transition-colors placeholder:text-slate-300 focus:border-slate-300"
          />
          <textarea
            value={content}
            onChange={(e) => onContentChange(e.target.value)}
            placeholder="在这里编写 Markdown 内容"
            className="flex-1 resize-none px-6 py-5 font-mono text-[15px] leading-7 text-slate-800 outline-none placeholder:text-slate-300"
            spellCheck={false}
          />
        </>
      )}
    </section>
  );
}

export default memo(MarkdownEditor);
