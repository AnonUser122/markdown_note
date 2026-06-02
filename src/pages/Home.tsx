import { useCallback, useMemo, useState } from 'react';
import Header from '../components/Header/Header';
import Sidebar from '../components/Sidebar/Sidebar';
import MarkdownEditor from '../components/Editor/MarkdownEditor';
import MarkdownPreview from '../components/Preview/MarkdownPreview';
import { useNotes } from '../hooks/useNotes';
import { readMarkdownFile } from '../utils/markdown';
import { filterNotesByKeyword, findNoteById, getNextSelectedNoteId } from '../utils/notes';

export default function Home() {
  const { notes, createNote, importNote, updateNote, deleteNote } = useNotes();
  const [selectedNoteId, setSelectedNoteId] = useState<string | undefined>();
  const [searchKeyword, setSearchKeyword] = useState('');

  const filteredNotes = useMemo(
    () => filterNotesByKeyword(notes, searchKeyword),
    [notes, searchKeyword],
  );

  const selectedNote = useMemo(
    () => findNoteById(notes, selectedNoteId),
    [notes, selectedNoteId],
  );

  const handleSelectNote = useCallback((id: string) => {
    setSelectedNoteId(id);
  }, []);

  const handleCreateNote = useCallback(() => {
    const newNote = createNote();
    setSelectedNoteId(newNote.id);
  }, [createNote]);

  const handleFileSelect = useCallback(
    async (file: File) => {
      try {
        const { title, content } = await readMarkdownFile(file);
        const newNote = importNote(title, content);
        setSelectedNoteId(newNote.id);
      } catch (error) {
        const message =
          error instanceof Error ? error.message : '导入失败，请选择有效的 Markdown 文件。';
        window.alert(message);
      }
    },
    [importNote],
  );

  const handleDeleteNote = useCallback(
    (id: string) => {
      if (!window.confirm('确定要删除这篇笔记吗？此操作无法撤销。')) {
        return;
      }

      const wasSelected = id === selectedNoteId;
      const nextSelectedId = wasSelected
        ? getNextSelectedNoteId(filteredNotes, id)
        : selectedNoteId;

      deleteNote(id);

      if (wasSelected) {
        setSelectedNoteId(nextSelectedId);
      }
    },
    [deleteNote, filteredNotes, selectedNoteId],
  );

  const handleTitleChange = useCallback(
    (title: string) => {
      if (selectedNoteId) {
        updateNote(selectedNoteId, { title });
      }
    },
    [selectedNoteId, updateNote],
  );

  const handleContentChange = useCallback(
    (content: string) => {
      if (selectedNoteId) {
        updateNote(selectedNoteId, { content });
      }
    },
    [selectedNoteId, updateNote],
  );

  return (
    <div className="flex h-screen flex-col bg-slate-50 text-slate-900">
      <Header onFileSelect={handleFileSelect} />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar
          notes={filteredNotes}
          searchKeyword={searchKeyword}
          onSearchChange={setSearchKeyword}
          selectedNoteId={selectedNoteId}
          onSelectNote={handleSelectNote}
          onDeleteNote={handleDeleteNote}
          onCreateNote={handleCreateNote}
        />
        <main className="flex flex-1 overflow-hidden bg-white">
          <MarkdownEditor
            title={selectedNote?.title ?? ''}
            content={selectedNote?.content ?? ''}
            onTitleChange={handleTitleChange}
            onContentChange={handleContentChange}
            disabled={!selectedNote}
          />
          <MarkdownPreview content={selectedNote?.content ?? ''} />
        </main>
      </div>
    </div>
  );
}
