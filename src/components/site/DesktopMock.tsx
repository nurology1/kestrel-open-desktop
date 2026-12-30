import { Camera, FileText, Folder, Mail, Music, Settings, Terminal } from "lucide-react";

import { LogoMark } from "./Logo";

const apps = [
  { icon: FileText, name: "Notes" },
  { icon: Mail, name: "Post" },
  { icon: Music, name: "Tunes" },
  { icon: Camera, name: "Shots" },
  { icon: Terminal, name: "Shell" },
  { icon: Settings, name: "Tune-up" },
];

export function DesktopMock() {
  return (
    <div
      aria-hidden="true"
      className="relative overflow-hidden rounded-3xl border border-ink-soft bg-ink text-ink-foreground shadow-lift"
    >
      <div className="pointer-events-none absolute -top-24 right-0 size-96 rounded-full bg-glow/25 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -left-10 size-96 rounded-full bg-primary/30 blur-3xl" />

      <div className="relative flex items-center gap-5 border-b border-ink-soft bg-ink-soft/60 px-4 py-2 text-xs backdrop-blur-md">
        <LogoMark className="size-4" />
        <span className="font-semibold">Files</span>
        <span className="hidden text-ink-muted sm:inline">Edit</span>
        <span className="hidden text-ink-muted sm:inline">View</span>
        <span className="hidden text-ink-muted sm:inline">Go</span>
        <span className="hidden text-ink-muted sm:inline">Window</span>
        <span className="ml-auto font-mono text-ink-muted">Tue 9:41</span>
      </div>

      <div className="relative grid gap-5 p-5 sm:p-8 md:grid-cols-5 md:gap-6 md:pb-24">
        <div className="overflow-hidden rounded-xl border border-ink-soft bg-card text-card-foreground md:col-span-3">
          <div className="flex items-center gap-2 border-b border-border bg-secondary px-3 py-2">
            <span className="size-2.5 rounded-full bg-primary" />
            <span className="size-2.5 rounded-full bg-glow" />
            <span className="size-2.5 rounded-full bg-accent" />
            <span className="ml-2 flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
              <Folder className="size-3.5" /> Apps
            </span>
          </div>
          <div className="grid grid-cols-3 gap-4 p-5">
            {apps.map(({ icon: Icon, name }) => (
              <div key={name} className="flex flex-col items-center gap-2">
                <span className="flex size-12 items-center justify-center rounded-2xl bg-accent text-accent-foreground">
                  <Icon className="size-5" />
                </span>
                <span className="text-xs text-muted-foreground">{name}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="overflow-hidden rounded-xl border border-ink-soft bg-ink-soft/70 font-mono text-xs backdrop-blur-md md:col-span-2 md:mt-10">
          <div className="border-b border-ink-soft px-3 py-2 text-ink-muted">shell — 64×12</div>
          <div className="space-y-1.5 p-4 leading-relaxed">
            <p>
              <span className="text-glow">~</span> show Notes.app
            </p>
            <p className="text-ink-muted">opened in Files</p>
            <p>
              <span className="text-glow">~</span> clip &lt; todo.txt
            </p>
            <p className="text-ink-muted">3 lines on the clipboard</p>
            <p>
              <span className="text-glow">~</span> rollback --last
            </p>
            <p className="text-ink-muted">restored snapshot from 09:12</p>
          </div>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-5 hidden justify-center md:flex">
        <div className="flex gap-2.5 rounded-2xl border border-ink-soft bg-ink-soft/70 p-2 backdrop-blur-md">
          {apps.map(({ icon: Icon, name }) => (
            <span
              key={name}
              className="flex size-10 items-center justify-center rounded-xl bg-ink text-ink-foreground"
            >
              <Icon className="size-4.5" />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
