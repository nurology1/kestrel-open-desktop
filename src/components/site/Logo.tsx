export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <rect width="64" height="64" rx="15" className="fill-primary" />
      <path
        d="M12 45C19 24 35 15 53 13c-5 11-11 16-20 18 5 1 10 0 14-2-6 13-20 20-35 16Z"
        className="fill-primary-foreground"
      />
    </svg>
  );
}

export function Logo() {
  return (
    <span className="flex items-center gap-2.5">
      <LogoMark className="size-7" />
      <span className="font-display text-xl font-semibold tracking-tight">Kestrel OS</span>
    </span>
  );
}
