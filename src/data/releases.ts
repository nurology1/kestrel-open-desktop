import { config, type Release } from "@/config";

export type { Release };

/** Splits a newest-first list into the latest release and the older ones. */
export function splitReleases(releases: Release[]) {
  const [latest, ...older] = releases;
  if (!latest) throw new Error("src/config.ts needs at least one release.");
  return { latest, older };
}

const { latest, older } = splitReleases(config.releases);

export const latestRelease = latest;
export const olderReleases = older;
