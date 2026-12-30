import { createFileRoute, Link } from "@tanstack/react-router";
import { Download } from "lucide-react";

import { ReleaseNotes, ReleaseShell } from "@/components/site/ReleaseShell";
import { Button } from "@/components/ui/button";
import { config } from "@/config";
import { latestRelease, olderReleases } from "@/data/releases";

const title = `Older releases — ${config.siteName}`;
const description =
  `Release notes and downloads for earlier ${config.siteName} previews: what each one added and fixed, newest first.`;

export const Route = createFileRoute("/releases/archive")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ReleaseArchive,
});

function ReleaseArchive() {
  return (
    <ReleaseShell>
      <p className="font-mono text-xs font-medium tracking-[0.2em] text-primary uppercase">
        Older releases
      </p>
      <h1 className="mt-4 font-display text-5xl leading-[1.05] font-medium tracking-tight text-balance sm:text-6xl">
        Where we have been.
      </h1>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
        Notes for every earlier preview, newest first. Looking for the current one?{" "}
        <Link to="/releases/latest" className="font-medium text-primary underline-offset-4 hover:underline">
          Read about {latestRelease.version} “{latestRelease.codename}”
        </Link>
        .
      </p>
      <div className="mt-14 space-y-6">
        {olderReleases.map((r) => (
          <article key={r.version} className="rounded-2xl border border-border bg-card p-7 sm:p-10">
            <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-4">
              <div className="min-w-0">
                <p className="font-mono text-xs text-muted-foreground">
                  {r.date} · ISO · {r.size}
                </p>
                <h2 className="mt-2 font-display text-3xl font-medium tracking-tight">
                  {r.osName} {r.version} “{r.codename}”
                </h2>
              </div>
              <Button asChild variant="outline" className="shrink-0 rounded-full">
                <a href={r.downloadUrl} aria-label={`Download ${r.osName} ${r.version}`}>
                  <Download /> Download
                </a>
              </Button>
            </div>
            <p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground">{r.summary}</p>
            <div className="mt-8">
              <ReleaseNotes release={r} />
            </div>
          </article>
        ))}
      </div>
    </ReleaseShell>
  );
}
