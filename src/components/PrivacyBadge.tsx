import { LockIcon } from "./icons";

export default function PrivacyBadge() {
  return (
    <div className="flex items-start gap-3 rounded-xl border border-safe/30 bg-safe-soft/40 px-4 py-3">
      <span className="mt-0.5 text-safe">
        <LockIcon className="h-4 w-4" />
      </span>
      <p className="text-sm leading-relaxed text-ink/80">
        <span className="font-semibold text-ink">Private by design.</span> Your files
        are processed entirely on your device with JavaScript — they are never
        uploaded to a server.
      </p>
    </div>
  );
}
