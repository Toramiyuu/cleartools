export default function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-3 px-5 py-7 text-xs text-muted sm:flex-row">
        <span>© {new Date().getFullYear()} ClearTools</span>
        <span>Built with Next.js · runs 100% in your browser</span>
      </div>
    </footer>
  );
}
