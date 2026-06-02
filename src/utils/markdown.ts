const MARKDOWN_EXTENSIONS = ['.md', '.markdown'] as const;

export function getTitleFromFilename(filename: string): string {
  const lowerName = filename.toLowerCase();

  for (const extension of MARKDOWN_EXTENSIONS) {
    if (lowerName.endsWith(extension)) {
      return filename.slice(0, -extension.length);
    }
  }

  return filename;
}

export function isMarkdownFile(file: File): boolean {
  const lowerName = file.name.toLowerCase();
  return MARKDOWN_EXTENSIONS.some((extension) => lowerName.endsWith(extension));
}

export function readMarkdownFile(
  file: File,
): Promise<{ title: string; content: string }> {
  return new Promise((resolve, reject) => {
    if (!isMarkdownFile(file)) {
      reject(new Error('Please select a .md or .markdown file.'));
      return;
    }

    const reader = new FileReader();

    reader.onload = (event) => {
      const result = event.target?.result;

      if (typeof result !== 'string') {
        reject(new Error('Failed to read file content.'));
        return;
      }

      resolve({
        title: getTitleFromFilename(file.name),
        content: result,
      });
    };

    reader.onerror = () => {
      reject(new Error('Failed to read the selected file.'));
    };

    reader.onabort = () => {
      reject(new Error('File reading was aborted.'));
    };

    reader.readAsText(file);
  });
}
