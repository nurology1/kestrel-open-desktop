export type Release = {
  version: string;
  codename: string;
  date: string;
  summary: string;
  added: string[];
  fixed: string[];
  known?: string[];
};

export const latestRelease: Release = {
  version: "0.9",
  codename: "Hover",
  date: "December 2026",
  summary:
    "The first preview where installing an app is a single drag, and the first that can undo its own updates.",
  added: [
    "Drag an app into Apps to install it, and into the bin to remove it",
    "A snapshot is taken before every system update",
    "The rollback command restores the last snapshot from the shell",
    "Dock remembers which apps you keep in it",
  ],
  fixed: [
    "Menu bar no longer flickers when switching between apps",
    "Files shows the right free space on external drives",
    "Clock follows the time zone you pick during setup",
  ],
  known: [
    "Wi-Fi has to be set up from the shell",
    "Some laptops do not wake from sleep",
  ],
};

export const olderReleases: Release[] = [
  {
    version: "0.8",
    codename: "Perch",
    date: "August 2026",
    summary: "The desktop settles down: a dock, a Files app and the same shortcuts everywhere.",
    added: ["Dock along the bottom of the screen", "Files app with list and icon views", "Shared shortcuts for copy, save, find and quit"],
    fixed: ["Boot no longer stalls on machines with two disks", "Keyboard layout is kept after a restart"],
  },
  {
    version: "0.7",
    codename: "Fledge",
    date: "March 2026",
    summary: "One menu bar for every app, and the four top-level folders in their final places.",
    added: ["Menu bar shared by all apps", "Apps, System, Shelf and People folders", "show and clip commands in the shell"],
    fixed: ["Windows keep their size when moved between screens", "Fonts render sharply on high-density displays"],
  },
  {
    version: "0.6",
    codename: "Nest",
    date: "October 2025",
    summary: "The first public build: it boots to a desktop with a shell and a text editor.",
    added: ["Live image for 64-bit PCs", "Shell and a plain text editor", "Mouse, keyboard and wired network support"],
    fixed: [],
  },
];
