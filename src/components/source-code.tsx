import fs from 'fs/promises';
import path from 'path';
import { CollapsibleCodeBlock } from './collapsible-code';

interface SourceCodeProps {
    filePath: string;
    title?: string;
    lang?: string;
}

export async function SourceCode({ filePath, title, lang = 'tsx' }: SourceCodeProps) {
    const fullPath = path.join(process.cwd(), filePath);
    let content = '';

    try {
        content = await fs.readFile(fullPath, 'utf-8');
    } catch (error) {
        console.error(`Error reading file ${fullPath}:`, error);
        return (
            <div className="p-4 border border-red-200 rounded-lg bg-red-50 text-red-800">
                Error loading code from {filePath}
            </div>
        );
    }

    return (
        <CollapsibleCodeBlock title={title} content={content} lang={lang} sourcePath={filePath} />
    );
}
