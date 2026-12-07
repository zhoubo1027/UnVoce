"use client";

import { EditableText } from "@/components/EditableText";
import { useSiteContent } from "@/components/SiteContentProvider";

type Props = {
  id: string;
  text: string;
  className?: string;
  multiline?: boolean;
  as?: "h1" | "h2" | "h3" | "p" | "span" | "li" | "div" | "legend";
};

export function Editable({ id, text, className, multiline, as }: Props) {
  const { t, updateCopy } = useSiteContent();
  return (
    <EditableText
      as={as}
      className={className}
      multiline={multiline}
      value={t(id, text)}
      onSave={(value) => updateCopy(id, value)}
    />
  );
}
