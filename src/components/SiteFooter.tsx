"use client";

import Link from "next/link";
import { Editable } from "@/components/Editable";
import { EditableText } from "@/components/EditableText";
import { Logo } from "@/components/Logo";
import { useSiteContent } from "@/components/SiteContentProvider";

const footerLinks = [
  { href: "/browse", id: "nav.browse", label: "Browse" },
  { href: "/instruments", id: "nav.instruments", label: "Instruments" },
  { href: "/news", id: "nav.news", label: "News" },
  { href: "/learn", id: "nav.learn", label: "Learn" },
  { href: "/listen", id: "nav.listen", label: "Listen" },
  { href: "/opportunities", id: "nav.opportunities", label: "Opportunities" },
  { href: "/contribute", id: "nav.contribute", label: "Contribute" },
  { href: "/about", id: "nav.about", label: "About us" },
  { href: "/account", id: "nav.account", label: "Account" },
];

export function SiteFooter() {
  const { site, canEdit, requestUnlock, finishEditing, updateHome } = useSiteContent();

  return (
    <footer className="mt-auto border-t border-line bg-ink-soft">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 md:flex-row md:items-end md:justify-between md:px-8">
        <div>
          <Link href="/" className="inline-block">
            <Logo variant="footer" />
          </Link>
          <EditableText
            as="p"
            multiline
            className="mt-2 max-w-sm text-sm leading-relaxed text-mist-dim"
            value={site.home.footerBlurb}
            onSave={(footerBlurb) => updateHome({ footerBlurb })}
          />
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-mist-dim">
          {footerLinks.map((link) => (
            <Link key={link.href} href={link.href} className="hover:text-mist">
              <Editable id={link.id} text={link.label} />
            </Link>
          ))}
          <a href="https://imslp.org" target="_blank" rel="noopener noreferrer" className="hover:text-mist">
            <Editable id="nav.imslp" text="IMSLP (free sheet music)" />
          </a>
          <button
            type="button"
            className="hover:text-mist"
            onClick={() => {
              if (canEdit) void finishEditing();
              else void requestUnlock();
            }}
          >
            {canEdit ? "Done editing" : "Edit site"}
          </button>
        </div>
      </div>
    </footer>
  );
}
