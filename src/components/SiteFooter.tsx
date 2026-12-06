import Link from "next/link";
import { Logo } from "@/components/Logo";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-line bg-ink-soft">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 md:flex-row md:items-end md:justify-between md:px-8">
        <div>
          <Link href="/" className="inline-block">
            <Logo variant="footer" />
          </Link>
          <p className="mt-2 max-w-sm text-sm leading-relaxed text-mist-dim">
            One shared voice for string players, pianists, and singers—technique, repertoire, tips, and the news that
            shapes our stages.
          </p>
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-mist-dim">
          <Link href="/browse" className="hover:text-mist">
            Browse
          </Link>
          <Link href="/instruments" className="hover:text-mist">
            Instruments
          </Link>
          <Link href="/news" className="hover:text-mist">
            News
          </Link>
          <Link href="/learn" className="hover:text-mist">
            Learn
          </Link>
          <Link href="/share" className="hover:text-mist">
            Share
          </Link>
          <Link href="/support" className="hover:text-mist">
            Support us
          </Link>
          <Link href="/account" className="hover:text-mist">
            Account
          </Link>
        </div>
      </div>
    </footer>
  );
}
