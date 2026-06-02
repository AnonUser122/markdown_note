import { memo } from 'react';
import ReactMarkdown from 'react-markdown';
import type { Components } from 'react-markdown';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { oneDark } from 'react-syntax-highlighter/dist/esm/styles/prism';

interface MarkdownPreviewProps {
  content: string;
}

const SUPPORTED_LANGUAGES = ['javascript', 'typescript', 'json', 'css', 'html'] as const;
type SupportedLanguage = (typeof SUPPORTED_LANGUAGES)[number];

const LANGUAGE_ALIASES: Record<string, SupportedLanguage> = {
  js: 'javascript',
  javascript: 'javascript',
  ts: 'typescript',
  typescript: 'typescript',
  json: 'json',
  css: 'css',
  html: 'html',
};

function resolveLanguage(raw: string): SupportedLanguage | null {
  const normalized = raw.toLowerCase();
  if (normalized in LANGUAGE_ALIASES) {
    return LANGUAGE_ALIASES[normalized];
  }
  return SUPPORTED_LANGUAGES.includes(normalized as SupportedLanguage)
    ? (normalized as SupportedLanguage)
    : null;
}

const markdownComponents: Components = {
  h1: ({ children }) => (
    <h1 className="mb-5 border-b border-slate-200 pb-3 text-3xl font-bold tracking-tight text-slate-950">
      {children}
    </h1>
  ),
  h2: ({ children }) => (
    <h2 className="mb-3 mt-8 text-2xl font-semibold tracking-tight text-slate-950">
      {children}
    </h2>
  ),
  h3: ({ children }) => (
    <h3 className="mb-2 mt-6 text-xl font-semibold tracking-tight text-slate-900">
      {children}
    </h3>
  ),
  p: ({ children }) => <p className="mb-4 leading-7 text-slate-700">{children}</p>,
  strong: ({ children }) => <strong className="font-semibold text-slate-950">{children}</strong>,
  em: ({ children }) => <em className="italic text-slate-700">{children}</em>,
  ul: ({ children }) => (
    <ul className="mb-4 list-disc space-y-1.5 pl-6 text-slate-700">{children}</ul>
  ),
  ol: ({ children }) => (
    <ol className="mb-4 list-decimal space-y-1.5 pl-6 text-slate-700">{children}</ol>
  ),
  li: ({ children }) => <li className="leading-7 marker:text-slate-400">{children}</li>,
  blockquote: ({ children }) => (
    <blockquote className="mb-5 border-l-4 border-slate-300 bg-slate-50 py-3 pl-4 pr-5 text-slate-600">
      {children}
    </blockquote>
  ),
  hr: () => <hr className="my-8 border-slate-200" />,
  a: ({ href, children }) => (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="font-medium text-slate-900 underline decoration-slate-300 underline-offset-4 transition-colors hover:text-slate-600 hover:decoration-slate-500"
    >
      {children}
    </a>
  ),
  img: ({ src, alt }) => (
    <img
      src={src}
      alt={alt ?? ''}
      className="my-5 max-w-full rounded-xl border border-slate-200 shadow-sm"
    />
  ),
  pre: ({ children }) => <>{children}</>,
  code: ({ className, children, ...props }) => {
    const match = /language-(\w+)/.exec(className ?? '');
    const language = match ? resolveLanguage(match[1]) : null;

    if (language) {
      return (
        <SyntaxHighlighter
          style={oneDark}
          language={language}
          PreTag="div"
          customStyle={{
            margin: 0,
            marginBottom: '1.25rem',
            borderRadius: '0.75rem',
            border: '1px solid #1e293b',
            fontSize: '0.875rem',
            lineHeight: '1.7',
            padding: '1rem',
          }}
        >
          {String(children).replace(/\n$/, '')}
        </SyntaxHighlighter>
      );
    }

    if (className) {
      return (
        <pre className="mb-5 overflow-x-auto rounded-xl border border-slate-800 bg-slate-950 p-4 text-sm leading-7 text-slate-100">
          <code className={`font-mono ${className}`} {...props}>
            {children}
          </code>
        </pre>
      );
    }

    return (
      <code
        className="rounded-md border border-slate-200 bg-slate-100 px-1.5 py-0.5 font-mono text-[0.9em] text-slate-800"
        {...props}
      >
        {children}
      </code>
    );
  },
};

function MarkdownPreview({ content }: MarkdownPreviewProps) {
  return (
    <section className="flex h-full w-3/5 flex-col bg-white">
      <div className="flex h-11 shrink-0 items-center border-b border-slate-100 px-6">
        <span className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
          预览
        </span>
      </div>
      <div className="flex-1 overflow-y-auto px-8 py-7">
        {content ? (
          <article className="mx-auto max-w-3xl">
            <ReactMarkdown components={markdownComponents}>{content}</ReactMarkdown>
          </article>
        ) : (
          <div className="flex h-full items-center justify-center text-center">
            <div className="max-w-xs rounded-2xl border border-dashed border-slate-200 bg-slate-50 px-6 py-8">
              <p className="text-sm font-medium text-slate-800">预览内容会显示在这里</p>
              <p className="mt-2 text-sm leading-6 text-slate-500">
                在编辑区输入 Markdown 后，右侧会实时渲染排版效果。
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default memo(MarkdownPreview);
