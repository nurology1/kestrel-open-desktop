import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

import { config, type Release } from "@/config";

import { Logo } from "./Logo";

const tab =
  "rounded-full px-3 py-1.5 text-muted-foreground transition-colors hover:text-foreground";
const activeTab = { className: "bg-secondary text-foreground" };

export function ReleaseShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5 py-3.5">
          <Link to="/" aria-label={`${config.siteName} home`}>
            <Logo />
          </Link>
          <nav aria-label="Releases" className="flex items-center gap-1 text-sm">
            <Link to="/releases/latest" className={tab} activeProps={activeTab}>
              Latest release
            </Link>
            <Link to="/releases/archive" className={tab} activeProps={activeTab}>
              Older releases
            </Link>
          </nav>
        </div>
      </header>
      <main className="mx-auto w-full max-w-4xl flex-1 px-5 py-16">{children}</main>
      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-4xl flex-col gap-3 px-5 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <Link to="/" className="font-medium text-primary underline-offset-4 hover:underline">
            ← Back to the home page
          </Link>
          <p>Free and open source. Made by volunteers.</p>
        </div>
      </footer>
    </div>
  );
}

function NoteList({ title, items }: { title: string; items: string[] }) {
  if (items.length === 0) return null;
  return (
    <div>
      <h3 className="font-mono text-xs font-medium tracking-[0.2em] text-primary uppercase">
        {title}
      </h3>
      <ul className="mt-4 space-y-2.5">
        {items.map((item) => (
          <li key={item} className="flex gap-3">
            <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-foreground" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ReleaseNotes({ release }: { release: Release }) {
  return (
    <div className="grid gap-8 sm:grid-cols-2">
      <NoteList title="New" items={release.added} />
      <NoteList title="Fixed" items={release.fixed} />
      <NoteList title="Known problems" items={release.known ?? []} />
    </div>
  );
}
