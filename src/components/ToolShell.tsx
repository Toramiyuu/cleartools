import Link from "next/link";
import Nav from "./Nav";
import Footer from "./Footer";
import PrivacyBadge from "./PrivacyBadge";

type Props = {
  title: string;
  description: string;
  children: React.ReactNode;
};

export default function ToolShell({ title, description, children }: Props) {
  return (
    <div className="flex min-h-full flex-col">
      <Nav />
      <main className="mx-auto w-full max-w-3xl flex-1 px-5 py-10">
        <Link
          href="/"
          className="text-sm font-medium text-muted transition hover:text-ink"
        >
          ← All tools
        </Link>
        <header className="mb-6 mt-4">
          <h1 className="text-3xl font-semibold tracking-tight text-ink">{title}</h1>
          <p className="mt-2 text-muted">{description}</p>
        </header>
        <PrivacyBadge />
        <div className="rise mt-6">{children}</div>
      </main>
      <Footer />
    </div>
  );
}
