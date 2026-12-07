"use client";

import type { ReactNode } from "react";
import { EditableText } from "@/components/EditableText";
import { useSiteContent } from "@/components/SiteContentProvider";

export function NewsDesk({ children }: { children: ReactNode }) {
  const { site, updateHome } = useSiteContent();

  return (
    <div className="mx-auto max-w-6xl px-5 py-14 md:px-8 md:py-20">
      <div className="mb-12 max-w-2xl">
        <EditableText
          as="h1"
          className="font-display text-5xl text-mist md:text-6xl"
          value={site.home.newsPageHeading}
          onSave={(newsPageHeading) => updateHome({ newsPageHeading })}
        />
        <EditableText
          as="p"
          multiline
          className="mt-4 text-mist-dim"
          value={site.home.newsPageBody}
          onSave={(newsPageBody) => updateHome({ newsPageBody })}
        />
      </div>

      {children}
    </div>
  );
}
