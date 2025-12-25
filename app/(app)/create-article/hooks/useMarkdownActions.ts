"use client";

import { RefObject } from "react";

export function useMarkdownActions(
  textareaRef: RefObject<HTMLTextAreaElement | null>,
  value: string,
  onChange: (v: string) => void
) {
  const wrapSelection = (before: string, after = before) => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    const { selectionStart, selectionEnd } = textarea;
    const selected = value.slice(selectionStart, selectionEnd);

    const next =
      value.slice(0, selectionStart) +
      before +
      (selected || "text") +
      after +
      value.slice(selectionEnd);

    onChange(next);

    requestAnimationFrame(() => {
      textarea.focus();
      textarea.setSelectionRange(
        selectionStart + before.length,
        selectionEnd + before.length
      );
    });
  };

  const insertLine = (prefix: string) => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    const { selectionStart } = textarea;
    const start = value.lastIndexOf("\n", selectionStart - 1) + 1;

    const next = value.slice(0, start) + prefix + value.slice(start);

    onChange(next);

    requestAnimationFrame(() => {
      textarea.focus();
      textarea.setSelectionRange(
        selectionStart + prefix.length,
        selectionStart + prefix.length
      );
    });
  };

  return {
    bold: () => wrapSelection("**"),
    italic: () => wrapSelection("_"),
    code: () => wrapSelection("`"),
    heading: () => insertLine("## "),
    link: () => wrapSelection("[", "](url)"),
  };
}
