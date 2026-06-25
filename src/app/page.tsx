import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { LockIcon } from "@/components/icons";
import { TOOLS } from "@/lib/tools";

export default function Home() {
  return (
    <div className="flex min-h-full flex-col">
      <Nav />
      <main className="flex-1">
        {/* Hero */}
        <section className="mx-auto max-w-3xl px-5 pb-10 pt-16 text-center sm:pt-24">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-safe/30 bg-safe-soft/50 px-3 py-1 text-xs font-medium text-safe">
            <LockIcon /> Nothing is ever uploaded
          </span>
          <h1 className="mt-6 text-4xl font-semibold tracking-tight text-ink sm:text-6xl">
            File tools that respect
            <br className="hidden sm:block" /> your <span className="text-accent">privacy</span>.
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-pretty text-[16px] leading-relaxed text-muted">
            Merge PDFs, turn images into documents, and more — fast, free, and
            entirely in your browser. Your files never touch a server, because there
            isn&apos;t one.
          </p>
          <div className="mt-8 flex items-center justify-center gap-3">
            <Link href="/merge-pdf" className="btn btn-primary">
              Merge a PDF →
            </Link>
            <a href="#tools" className="btn btn-ghost">
              Browse tools
            </a>
          </div>
        </section>

        {/* Tools grid */}
        <section id="tools" className="mx-auto max-w-5xl scroll-mt-16 px-5 pb-24 pt-6">
          <div className="grid gap-4 sm:grid-cols-2">
            {TOOLS.map((t) => {
              const inner = (
                <div
                  className={`card flex h-full flex-col p-6 transition ${
                    t.status === "live"
                      ? "hover:border-border-strong hover:shadow-lg"
                      : "opacity-70"
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-lg font-semibold tracking-tight text-ink">
                      {t.name}
                    </h3>
                    {t.status === "soon" ? (
                      <span className="rounded-full border border-border bg-surface-2 px-2.5 py-0.5 text-[11px] font-medium text-muted">
                        Coming soon
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-[11px] font-medium text-safe">
                        <LockIcon className="h-3.5 w-3.5" /> Private
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-sm font-medium text-accent">{t.tagline}</p>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                    {t.description}
                  </p>
                  {t.status === "live" && (
                    <span className="mt-4 text-sm font-semibold text-ink">
                      Open tool →
                    </span>
                  )}
                </div>
              );

              return t.status === "live" ? (
                <Link key={t.slug} href={`/${t.slug}`} className="block">
                  {inner}
                </Link>
              ) : (
                <div key={t.slug}>{inner}</div>
              );
            })}
          </div>
        </section>

        {/* Why */}
        <section className="border-t border-border bg-surface/60">
          <div className="mx-auto grid max-w-5xl gap-6 px-5 py-16 sm:grid-cols-3">
            {[
              {
                t: "Nothing uploaded",
                d: "Every file is processed on your device with JavaScript. It never leaves your browser.",
              },
              {
                t: "No account, no cost",
                d: "No sign-up, no email, no paywall on the basics. Open a tool and go.",
              },
              {
                t: "Works offline",
                d: "Once the page has loaded, the tools keep working even with your Wi-Fi switched off.",
              },
            ].map((f) => (
              <div key={f.t}>
                <h4 className="text-sm font-semibold text-ink">{f.t}</h4>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{f.d}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
