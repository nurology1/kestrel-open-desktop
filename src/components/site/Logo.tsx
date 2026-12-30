import { config } from "@/config";

export function LogoMark({ className }: { className?: string }) {
  return <img src={config.logoPath} alt="" aria-hidden="true" className={className} />;
}

export function Logo() {
  return (
    <span className="flex items-center gap-2.5">
      <LogoMark className="size-7" />
      <span className="font-display text-xl font-semibold tracking-tight">{config.siteName}</span>
    </span>
  );
}
