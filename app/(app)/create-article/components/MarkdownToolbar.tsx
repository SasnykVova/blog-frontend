"use client";

import { Bold, Italic, Code, Link, Heading } from "lucide-react";
import { Button } from "@/components/ui/button";

type Props = {
  bold: () => void;
  italic: () => void;
  code: () => void;
  heading: () => void;
  link: () => void;
};
export function MarkdownToolbar({ bold, italic, code, heading, link }: Props) {
  return (
    <div className="flex gap-1 border rounded-md p-1">
      <Button type="button" size="icon" variant="ghost" onClick={bold}>
        <Bold className="w-4 h-4" />
      </Button>
      <Button type="button" size="icon" variant="ghost" onClick={italic}>
        <Italic className="w-4 h-4" />
      </Button>
      <Button type="button" size="icon" variant="ghost" onClick={code}>
        <Code className="w-4 h-4" />
      </Button>
      <Button type="button" size="icon" variant="ghost" onClick={heading}>
        <Heading className="w-4 h-4" />
      </Button>
      <Button type="button" size="icon" variant="ghost" onClick={link}>
        <Link className="w-4 h-4" />
      </Button>
    </div>
  );
}
