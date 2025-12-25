"use client";

import { useRef } from "react";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";
import { MarkdownToolbar } from "./MarkdownToolbar";
import { useMarkdownActions } from "../hooks/useMarkdownActions";
import { Eye, PenLine } from "lucide-react";

type Props = {
  value: string;
  onChange: (v: string) => void;
};

export function MarkdownEditor({ value, onChange }: Props) {
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  const actions = useMarkdownActions(textareaRef, value, onChange);

  return (
    <Tabs defaultValue="write" className="w-full space-y-2">
      <TabsList>
        <TabsTrigger value="write" className="data-[state=active]:bg-white">
          <PenLine size={14} className="mr-2" />
          Write
        </TabsTrigger>
        <TabsTrigger value="preview" className="data-[state=active]:bg-white">
          <Eye size={14} className="mr-2" />
          Preview
        </TabsTrigger>
      </TabsList>

      <TabsContent value="write" className="space-y-2">
        <MarkdownToolbar {...actions} />
        <Textarea
          ref={textareaRef}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Write markdown here..."
          className="min-h-75 font-mono"
        />
      </TabsContent>

      <TabsContent
        value="preview"
        className="relative rounded-md border bg-background shadow-sm p-6 min-h-87.5 before:absolute before:inset-0 before:rounded-xl 
        before:bg-linear-to-br before:from-muted/40 before:to-transparent before:pointer-events-none"
      >
        <article className="prose prose-neutral dark:prose-invert max-w-none">
          <ReactMarkdown
            skipHtml
            remarkPlugins={[remarkGfm]}
            rehypePlugins={[rehypeHighlight]}
          >
            {value || "*Nothing to preview*"}
          </ReactMarkdown>
        </article>
      </TabsContent>
    </Tabs>
  );
}
