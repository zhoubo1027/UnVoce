"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Logo } from "@/components/Logo";
import type { PublicAccount } from "@/data/types";

const links = [
  { href: "/browse", label: "Browse" },
  { href: "/instruments", label: "Instruments" },
  { href: "/news", label: "News" },
  { href: "/learn", label: "Learn" },
  { href: "/share", label: "Share" },
  { href: "/support", label: "Support us" },
];

export function SiteHeaderFallback() {
  return <HeaderBar pathname="" user={null} />;
}

export function SiteHeader({ user }: { user: PublicAccount | null }) {
  const pathname = usePathname();
  return <HeaderBar pathname={pathname} user={user} />;
}

function HeaderBar({
  pathname,
  user,
}: {
  pathname: string;
  user: PublicAccount | null;
}) {
  const [open, setOpen] = useState(false);
  const accountHref = user ? "/account" : "/join";
  const accountActive =
    pathname === accountHref || pathname === "/join" || pathname === "/signin" || pathname === "/account";

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-ink/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 md:px-8">
        <Link href="/" className="flex shrink-0 items-center" onClick={() => setOpen(false)}>
          <Logo />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {links.map((link) => {
            const active = pathname === link.href || pathname.startsWith(`${link.href}/`);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`whitespace-nowrap rounded-sm px-3 py-2 text-sm transition-colors ${
                  active ? "text-amber-glow" : "text-mist-dim hover:text-mist"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <Link
            href="/share"
            className="ml-2 whitespace-nowrap bg-spruce px-4 py-2 text-sm font-medium text-mist transition-colors hover:bg-spruce-bright"
          >
            Contribute
          </Link>
          {user ? (
            <Link
              href={accountHref}
              className={`ml-2 whitespace-nowrap rounded-sm px-3 py-2 text-sm transition-colors ${
                accountActive ? "text-amber-glow" : "text-mist-dim hover:text-mist"
              }`}
            >
              {user.name}
            </Link>
          ) : (
            <Link
              href="/join"
              className="ml-2 whitespace-nowrap bg-spruce px-4 py-2 text-sm font-medium text-mist transition-colors hover:bg-spruce-bright"
            >
              Create account
            </Link>
          )}
        </nav>

        <button
          type="button"
          className="inline-flex items-center justify-center border border-line-strong px-3 py-2 text-sm text-mist lg:hidden"
          aria-expanded={open}
          aria-label="Toggle menu"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open ? (
        <div className="border-t border-line px-5 py-4 lg:hidden">
          <nav className="flex flex-col gap-1">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="py-2 text-mist-dim hover:text-mist"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/share"
              className="mt-3 inline-flex w-fit bg-spruce px-4 py-2 text-sm font-medium text-mist transition-colors hover:bg-spruce-bright"
              onClick={() => setOpen(false)}
            >
              Contribute
            </Link>
            {user ? (
              <Link
                href={accountHref}
                className="py-2 text-mist-dim hover:text-mist"
                onClick={() => setOpen(false)}
              >
                {user.name}
              </Link>
            ) : (
              <Link
                href="/join"
                className="mt-2 inline-flex w-fit bg-spruce px-4 py-2 text-sm font-medium text-mist transition-colors hover:bg-spruce-bright"
                onClick={() => setOpen(false)}
              >
                Create account
              </Link>
            )}
          </nav>
        </div>
      ) : null}
    </header>
  );
}
