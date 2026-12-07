"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { useSiteContent } from "@/components/SiteContentProvider";

type TagName = "h1" | "h2" | "h3" | "p" | "span" | "li" | "div" | "legend";

export function EditableText({
  value,
  onSave,
  className = "",
  multiline = false,
  as = "span",
}: {
  value: string;
  onSave: (value: string) => Promise<void> | void;
  className?: string;
  multiline?: boolean;
  as?: TagName;
}) {
  const { canEdit } = useSiteContent();
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(value);
  const [error, setError] = useState("");
  const cancelRef = useRef(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const areaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (!editing) return;
    const field = multiline ? areaRef.current : inputRef.current;
    field?.focus();
    const length = field?.value.length ?? 0;
    field?.setSelectionRange(length, length);
  }, [editing, multiline]);

  function open() {
    cancelRef.current = false;
    setError("");
    setDraft(value);
    setEditing(true);
  }

  function cancel() {
    cancelRef.current = true;
    setDraft(value);
    setError("");
    setEditing(false);
  }

  async function commit() {
    if (cancelRef.current) {
      cancelRef.current = false;
      return;
    }
    const next = multiline ? draft.replace(/\r\n/g, "\n").trim() : draft.replace(/\s+/g, " ").trim();
    if (!next) {
      setError("Add some text.");
      (multiline ? areaRef.current : inputRef.current)?.focus();
      return;
    }
    if (next === value) {
      setEditing(false);
      setError("");
      return;
    }
    try {
      await onSave(next);
      setEditing(false);
      setError("");
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not save that text.");
      (multiline ? areaRef.current : inputRef.current)?.focus();
    }
  }

  function onKeyDown(event: KeyboardEvent<HTMLInputElement | HTMLTextAreaElement>) {
    if (event.key === "Escape") {
      event.preventDefault();
      cancel();
      return;
    }
    if (!multiline && event.key === "Enter") {
      event.preventDefault();
      event.currentTarget.blur();
    }
    if (multiline && event.key === "Enter" && (event.metaKey || event.ctrlKey)) {
      event.preventDefault();
      event.currentTarget.blur();
    }
  }

  const Tag = as;
  const editingClass = className.replace(/\bline-clamp-\d+\b/g, "").trim();
  if (editing && canEdit) {
    const fieldClass =
      "w-full resize-none border-0 bg-transparent p-0 font-[inherit] text-[length:inherit] leading-[inherit] text-inherit outline outline-1 outline-amber-string";
    return (
      <Tag className={editingClass}>
        {multiline ? (
          <textarea
            ref={areaRef}
            value={draft}
            rows={Math.min(10, Math.max(3, draft.split("\n").length + 1))}
            className={fieldClass}
            aria-label="Edit text"
            onChange={(event) => setDraft(event.target.value)}
            onBlur={() => void commit()}
            onKeyDown={onKeyDown}
            onClick={(event) => {
              event.preventDefault();
              event.stopPropagation();
            }}
          />
        ) : (
          <input
            ref={inputRef}
            value={draft}
            className={fieldClass}
            aria-label="Edit text"
            onChange={(event) => setDraft(event.target.value)}
            onBlur={() => void commit()}
            onKeyDown={onKeyDown}
            onClick={(event) => {
              event.preventDefault();
              event.stopPropagation();
            }}
          />
        )}
        {error ? <span className="mt-1 block text-xs normal-case tracking-normal text-amber-glow">{error}</span> : null}
      </Tag>
    );
  }

  if (!canEdit) {
    return <Tag className={className}>{value as ReactNode}</Tag>;
  }

  return (
    <Tag
      className={`${className} cursor-text rounded-sm hover:outline hover:outline-1 hover:outline-amber-string/70`}
      onClick={(event) => {
        event.preventDefault();
        event.stopPropagation();
        open();
      }}
    >
      {value as ReactNode}
    </Tag>
  );
}
