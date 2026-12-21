'use client';

import * as React from 'react';
import { DynamicCodeBlock } from 'fumadocs-ui/components/dynamic-codeblock';
import { cn } from '@/lib/utils';
import { Check, ChevronDown, ChevronUp, Copy } from 'lucide-react';
import { pushGtmEvent } from '@/lib/analytics';

interface CollapsibleCodeBlockProps {
    title?: string;
    content: string;
    lang?: string;
    sourcePath?: string;
}

export function CollapsibleCodeBlock({ title, content, lang = 'tsx', sourcePath }: CollapsibleCodeBlockProps) {
    const [isExpanded, setIsExpanded] = React.useState(false);
    const [copied, setCopied] = React.useState(false);

    const eventContext = {
        code_title: title,
        code_lang: lang,
        source_path: sourcePath,
    };

    const expandCode = () => {
        setIsExpanded(true);
    };

    const toggleExpanded = () => {
        if (isExpanded) {
            setIsExpanded(false);
            return;
        }

        expandCode();
    };

    const copySource = async () => {
        try {
            await navigator.clipboard.writeText(content);
            setCopied(true);
            pushGtmEvent('vm_source_code_copy', eventContext);
            pushGtmEvent('free_block_copy_or_install', eventContext);
            window.setTimeout(() => setCopied(false), 1600);
        } catch {
            pushGtmEvent('vm_source_code_copy', {
                ...eventContext,
                copy_error: true,
            });
        }
    };

    return (
        <div className="relative my-4 overflow-hidden rounded-lg border bg-background">
            {title && (
                <div className="flex items-center justify-between border-b bg-muted/50 px-4 py-2.5">
                    <span className="text-xs font-medium text-muted-foreground">{title}</span>
                    <div className="flex items-center gap-2">
                        <button
                            type="button"
                            onClick={copySource}
                            className="text-xs text-muted-foreground hover:text-foreground flex items-center gap-1"
                        >
                            {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                            {copied ? 'Copied' : 'Copy'}
                        </button>
                        <button
                            type="button"
                            onClick={toggleExpanded}
                            className="text-xs text-muted-foreground hover:text-foreground flex items-center gap-1"
                        >
                            {isExpanded ? 'Collapse' : 'Expand'}
                            {isExpanded ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />}
                        </button>
                    </div>
                </div>
            )}

            <div
                className={cn(
                    "relative transition-all duration-300 ease-in-out",
                    !isExpanded && "max-h-[300px] overflow-hidden"
                )}
            >
                <DynamicCodeBlock lang={lang} code={content} />

                {!isExpanded && (
                    <div className="absolute inset-x-0 bottom-0 flex h-24 items-end justify-center bg-gradient-to-t from-background to-transparent pb-4">
                        <button
                            type="button"
                            onClick={expandCode}
                            className="rounded-full bg-secondary px-4 py-1 text-xs font-medium text-secondary-foreground shadow-sm hover:bg-secondary/80"
                        >
                            Expand Code
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}
