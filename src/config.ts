/**
 * Central site configuration.
 *
 * Change the site name, the logo and the list of releases here; every page reads from this file.
 */

export type Release = {
  /** Name of the operating system for this release. */
  osName: string;
  version: string;
  codename: string;
  /** Shown as the release date, e.g. "December 2026". */
  date: string;
  /** Size of the ISO as shown on the site, e.g. "1.4 GB". */
  size: string;
  /** GitHub link to the ISO. Never shown as text; the Download buttons point to it. */
  downloadUrl: string;
  /** One or two sentences shown under the release title. */
  summary: string;
  added: string[];
  fixed: string[];
  known?: string[];
};

export type SiteConfig = {
  /** Name shown in the header, the footer, page titles and the home page text. */
  siteName: string;
  /** Path to the logo, relative to the `public` folder. Also used as the browser-tab icon. */
  logoPath: string;
  /** Newest first: the first entry is the "latest release", the rest are "older releases". */
  releases: Release[];
};

export const config: SiteConfig = {
  siteName: "Kestrel OS",
  logoPath: "/favicon.svg",
  releases: [
    {
      osName: "Kestrel OS",
      version: "0.9",
      codename: "Hover",
      date: "December 2026",
      size: "1.4 GB",
      downloadUrl:
        "https://github.com/your-account/your-repo/releases/download/v0.9/kestrel-os-0.9.iso",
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
      known: ["Wi-Fi has to be set up from the shell", "Some laptops do not wake from sleep"],
    },
    {
      osName: "Kestrel OS",
      version: "0.8",
      codename: "Perch",
      date: "August 2026",
      size: "1.3 GB",
      downloadUrl:
        "https://github.com/your-account/your-repo/releases/download/v0.8/kestrel-os-0.8.iso",
      summary: "The desktop settles down: a dock, a Files app and the same shortcuts everywhere.",
      added: [
        "Dock along the bottom of the screen",
        "Files app with list and icon views",
        "Shared shortcuts for copy, save, find and quit",
      ],
      fixed: [
        "Boot no longer stalls on machines with two disks",
        "Keyboard layout is kept after a restart",
      ],
    },
    {
      osName: "Kestrel OS",
      version: "0.7",
      codename: "Fledge",
      date: "March 2026",
      size: "1.2 GB",
      downloadUrl:
        "https://github.com/your-account/your-repo/releases/download/v0.7/kestrel-os-0.7.iso",
      summary: "One menu bar for every app, and the four top-level folders in their final places.",
      added: [
        "Menu bar shared by all apps",
        "Apps, System, Shelf and People folders",
        "show and clip commands in the shell",
      ],
      fixed: [
        "Windows keep their size when moved between screens",
        "Fonts render sharply on high-density displays",
      ],
    },
    {
      osName: "Kestrel OS",
      version: "0.6",
      codename: "Nest",
      date: "October 2025",
      size: "0.9 GB",
      downloadUrl:
        "https://github.com/your-account/your-repo/releases/download/v0.6/kestrel-os-0.6.iso",
      summary: "The first public build: it boots to a desktop with a shell and a text editor.",
      added: [
        "Live image for 64-bit PCs",
        "Shell and a plain text editor",
        "Mouse, keyboard and wired network support",
      ],
      fixed: [],
    },
  ],
};
