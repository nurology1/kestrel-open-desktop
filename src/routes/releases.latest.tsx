import { createFileRoute, Link } from "@tanstack/react-router";
import { Download } from "lucide-react";

import { ReleaseNotes, ReleaseShell } from "@/components/site/ReleaseShell";
import { Button } from "@/components/ui/button";
import { latestRelease } from "@/data/releases";

const title = `Kestrel OS ${latestRelease.version} “${latestRelease.codename}” — latest release`;
const description = `What is new, fixed and still rough in Kestrel OS ${latestRelease.version}. ${latestRelease.summary}`;

export const Route = createFileRoute("/releases/latest")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: LatestRelease,
});

function LatestRelease() {
  const r = latestRelease;
  return (
    <ReleaseShell>
      <p className="font-mono text-xs font-medium tracking-[0.2em] text-primary uppercase">
        Latest release · {r.date}
      </p>
      <h1 className="mt-4 font-display text-5xl leading-[1.05] font-medium tracking-tight text-balance sm:text-6xl">
        Kestrel OS {r.version} <em className="text-primary">“{r.codename}”</em>
      </h1>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">{r.summary}</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Button asChild size="lg" className="rounded-full px-6">
          <Link to="/" hash="download">
            <Download /> Download {r.version}
          </Link>
        </Button>
        <Button asChild size="lg" variant="outline" className="rounded-full px-6">
          <Link to="/releases/archive">See older releases</Link>
        </Button>
      </div>
      <section className="mt-14 rounded-2xl border border-border bg-card p-7 sm:p-10">
        <h2 className="sr-only">Release notes</h2>
        <ReleaseNotes release={r} />
      </section>
    </ReleaseShell>
  );
}
