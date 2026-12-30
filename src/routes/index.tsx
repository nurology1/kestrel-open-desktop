import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowDown,
  BookOpen,
  Download,
  FolderTree,
  History,
  Keyboard,
  MessagesSquare,
  MousePointerClick,
  PanelTop,
  TerminalSquare,
} from "lucide-react";

import { DesktopMock } from "@/components/site/DesktopMock";
import { Logo } from "@/components/site/Logo";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { config } from "@/config";
import { latestRelease } from "@/data/releases";

const name = config.siteName;

const description =
  `${name} is a free, open-source desktop operating system: one menu bar, apps you install by dragging, and updates you can always undo.`;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: `${name} — an open desktop that stays out of your way` },
      { name: "description", content: description },
      { property: "og:title", content: `${name} — an open desktop that stays out of your way` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const nav = [
  { href: "#ideas", label: "Ideas" },
  { href: "#progress", label: "Progress" },
  { href: null, label: "Releases" },
  { href: "#community", label: "Community" },
  { href: "#questions", label: "Questions" },
];

const ideas = [
  {
    icon: PanelTop,
    title: "One menu bar",
    body: "Every app puts its commands in the same strip at the top of the screen, so windows keep their space for your work.",
  },
  {
    icon: MousePointerClick,
    title: "Drag to install",
    body: "An app is a single item. Drop it into Apps to add it, drop it in the bin to remove it. Nothing is left behind.",
  },
  {
    icon: Keyboard,
    title: "Shortcuts that hold",
    body: "Copy, save, find and quit use the same keys in every app, including the ones written by other people.",
  },
  {
    icon: FolderTree,
    title: "Folders that make sense",
    body: "Four top-level folders, named in plain words. You can guess where a thing lives before you look for it.",
  },
  {
    icon: History,
    title: "Updates you can undo",
    body: "The system takes a snapshot before it changes itself. If an update misbehaves, go back in one step.",
  },
  {
    icon: TerminalSquare,
    title: "A friendly shell",
    body: "Short commands open files in their app, fill the clipboard and roll back snapshots without leaving the keyboard.",
  },
];

const progress = [
  { state: "Working", items: ["Boots on common 64-bit PCs", "Menu bar, dock and Files", "Drag-to-install apps"] },
  { state: "In the works", items: ["Wi-Fi setup screen", "Snapshot browser", "Sleep and wake on laptops"] },
  { state: "Planned", items: ["ARM laptops", "App catalogue", "Guided installer"] },
];

const community = [
  {
    icon: BookOpen,
    title: "Handbook",
    body: "Setup guides, hardware notes and fixes, written and corrected by the people who use it.",
    action: "Read the handbook",
  },
  {
    icon: MessagesSquare,
    title: "Forum",
    body: "Longer questions, design proposals and show-and-tell. Searchable, so answers stay found.",
    action: "Open the forum",
  },
];

const questions = [
  {
    q: "Can I use it every day yet?",
    a: `Not yet. ${name} is a preview: it is fine for a spare machine or a virtual one, and it will lose to a mature system on hardware support for a while.`,
  },
  {
    q: "What does it cost?",
    a: "Nothing. The whole system is open source under a permissive licence, and it will stay that way.",
  },
  {
    q: "Which computers does it run on?",
    a: "64-bit PCs from roughly the last ten years. Graphics and Wi-Fi vary by model, so the handbook keeps a list of machines people have tried.",
  },
  {
    q: "How can I help if I don't write code?",
    a: "Try a build and report what happens, improve a handbook page, draw icons, or translate the interface. All of it moves the project forward.",
  },
];

function Eyebrow({ children }: { children: string }) {
  return (
    <p className="font-mono text-xs font-medium tracking-[0.2em] text-primary uppercase">
      {children}
    </p>
  );
}

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-5 py-3.5">
          <a href="#top" aria-label={`${name} home`}>
            <Logo />
          </a>
          <nav aria-label="Main" className="hidden items-center gap-7 text-sm md:flex">
            {nav.map((item) =>
              item.href ? (
                <a
                  key={item.label}
                  href={item.href}
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  {item.label}
                </a>
              ) : (
                <Link
                  key={item.label}
                  to="/releases/latest"
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  {item.label}
                </Link>
              ),
            )}
          </nav>
          <Button asChild size="sm" className="rounded-full px-4">
            <a href="#download">
              <Download /> Get the preview
            </a>
          </Button>
        </div>
      </header>

      <main id="top">
        <section className="mx-auto max-w-6xl px-5 pt-16 pb-20 md:pt-24">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 font-mono text-xs text-muted-foreground">
              <span className="size-1.5 rounded-full bg-primary" /> Preview {latestRelease.version} “{latestRelease.codename}” is out
            </p>
            <h1 className="mt-6 font-display text-5xl leading-[1.05] font-medium tracking-tight text-balance sm:text-6xl md:text-7xl">
              An open desktop that stays <em className="text-primary">out of your way.</em>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
              {name} is a free operating system for people who want their computer calm,
              predictable and theirs. One menu bar, apps you install by dragging, and updates you
              can always undo.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg" className="rounded-full px-6">
                <Link to="/releases/latest">
                  <Download /> Download the preview
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="rounded-full px-6">
                <a href="#ideas">
                  See the ideas <ArrowDown />
                </a>
              </Button>
            </div>
          </div>
          <div className="mt-14">
            <DesktopMock />
          </div>
        </section>

        <section id="ideas" className="scroll-mt-20 border-y border-border bg-card">
          <div className="mx-auto max-w-6xl px-5 py-20">
            <Eyebrow>The ideas</Eyebrow>
            <h2 className="mt-3 max-w-2xl font-display text-4xl font-medium tracking-tight text-balance md:text-5xl">
              Six habits we want every app to share.
            </h2>
            <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
              {ideas.map(({ icon: Icon, title, body }) => (
                <article key={title} className="bg-card p-7">
                  <span className="flex size-11 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                    <Icon className="size-5" />
                  </span>
                  <h3 className="mt-5 font-display text-2xl font-medium">{title}</h3>
                  <p className="mt-2 leading-relaxed text-muted-foreground">{body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="progress" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-20">
          <Eyebrow>Progress</Eyebrow>
          <h2 className="mt-3 max-w-2xl font-display text-4xl font-medium tracking-tight text-balance md:text-5xl">
            Honest about where things stand.
          </h2>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {progress.map(({ state, items }) => (
              <div key={state} className="rounded-2xl border border-border bg-card p-7">
                <h3 className="font-mono text-sm font-medium tracking-wide text-primary uppercase">
                  {state}
                </h3>
                <ul className="mt-5 space-y-3">
                  {items.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-foreground" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section id="download" className="scroll-mt-20 bg-ink text-ink-foreground">
          <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 md:grid-cols-2 md:items-center">
            <div>
              <p className="font-mono text-xs font-medium tracking-[0.2em] text-glow uppercase">
                Download
              </p>
              <h2 className="mt-3 font-display text-4xl font-medium tracking-tight text-balance md:text-5xl">
                Take the preview for a flight.
              </h2>
              <p className="mt-5 max-w-md leading-relaxed text-ink-muted">
                Preview builds are for the curious. Keep a backup, expect rough edges, and tell us
                what broke.
              </p>
              <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 font-medium">
                <Link to="/releases/latest" className="text-glow underline-offset-4 hover:underline">
                  What's new in this release →
                </Link>
                <Link to="/releases/archive" className="text-glow underline-offset-4 hover:underline">
                  Older releases →
                </Link>
              </div>
            </div>
            <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-5 rounded-2xl border border-ink-soft bg-ink-soft/60 p-6">
              <div className="min-w-0">
                <h3 className="font-display text-2xl font-medium">
                  {latestRelease.osName} {latestRelease.version} “{latestRelease.codename}”
                </h3>
                <p className="mt-1 text-ink-muted">
                  Write it to a USB stick and try it without touching your disk.
                </p>
                <p className="mt-3 font-mono text-xs text-ink-muted">
                  ISO · {latestRelease.size} · {latestRelease.date}
                </p>
              </div>
              <Button asChild size="icon" className="size-12 shrink-0 rounded-full">
                <a
                  href={latestRelease.downloadUrl}
                  aria-label={`Download ${latestRelease.osName} ${latestRelease.version}`}
                >
                  <Download />
                </a>
              </Button>
            </div>
          </div>
        </section>

        <section id="community" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-20">
          <Eyebrow>Community</Eyebrow>
          <h2 className="mt-3 max-w-2xl font-display text-4xl font-medium tracking-tight text-balance md:text-5xl">
            Built in the open, by whoever turns up.
          </h2>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {community.map(({ icon: Icon, title, body, action }) => (
              <article key={title} className="flex flex-col rounded-2xl border border-border bg-card p-7">
                <Icon className="size-6 text-primary" />
                <h3 className="mt-5 font-display text-2xl font-medium">{title}</h3>
                <p className="mt-2 flex-1 leading-relaxed text-muted-foreground">{body}</p>
                <a
                  href="#community"
                  className="mt-6 font-medium text-primary underline-offset-4 hover:underline"
                >
                  {action} →
                </a>
              </article>
            ))}
          </div>
        </section>

        <section id="questions" className="scroll-mt-20 border-t border-border bg-card">
          <div className="mx-auto max-w-3xl px-5 py-20">
            <Eyebrow>Questions</Eyebrow>
            <h2 className="mt-3 font-display text-4xl font-medium tracking-tight md:text-5xl">
              Asked often.
            </h2>
            <Accordion type="single" collapsible className="mt-8">
              {questions.map(({ q, a }) => (
                <AccordionItem key={q} value={q}>
                  <AccordionTrigger className="py-5 text-left font-display text-xl font-medium">
                    {q}
                  </AccordionTrigger>
                  <AccordionContent className="text-base leading-relaxed text-muted-foreground">
                    {a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>
      </main>

      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-10 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between">
          <span className="text-foreground">
            <Logo />
          </span>
          <p>Free and open source. Made by volunteers.</p>
        </div>
      </footer>
    </div>
  );
}
