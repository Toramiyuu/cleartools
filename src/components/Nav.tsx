import Link from "next/link";
import { Logo, LockIcon } from "./icons";

export default function Nav() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-3">
        <Link
          href="/"
          className="flex items-center gap-2.5 text-[17px] font-semibold tracking-tight text-ink"
        >
          <Logo />
          <span>
            Clear<span className="text-accent">Tools</span>
          </span>
        </Link>
        <span className="hidden items-center gap-1.5 rounded-full border border-safe/30 bg-safe-soft/50 px-3 py-1 text-xs font-medium text-safe sm:inline-flex">
          <LockIcon /> Files never leave your browser
        </span>
      </div>
    </header>
  );
}
