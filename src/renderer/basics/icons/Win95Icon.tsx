import React from "react";

/**
 * 95itch: original pixel-style 16x16 icons drawn in the Windows 95 spirit
 * (hard edges, black outlines, 16-color palette). These are NOT Microsoft's
 * icons: those are copyrighted, so we draw our own lookalikes.
 */

type Name =
  | "explore"
  | "library"
  | "collections"
  | "creations"
  | "upload"
  | "download"
  | "preferences"
  | "back"
  | "forward"
  | "refresh"
  | "stop";

const K = "#000000";
const W = "#ffffff";
const G = "#808080";
const S = "#c0c0c0";
const Y = "#ffff00";
const R = "#ff0000";
const B = "#0000ff";
const N = "#000080";
const T = "#008080";
const L = "#00ff00";
const D = "#008000";

const shapes: Record<Name, JSX.Element> = {
  // green arrow pointing left
  back: (
    <>
      <path d="M7 2v4h7v4H7v4L1 8z" fill={L} />
      <path d="M7 2v4h7v4H7v4L1 8z" fill="none" stroke={K} strokeWidth="1" />
      <path d="M6 5v1h7v1H6z" fill={W} opacity="0.7" />
    </>
  ),
  // green arrow pointing right
  forward: (
    <>
      <path d="M9 2v4H2v4h7v4l6-6z" fill={L} />
      <path d="M9 2v4H2v4h7v4l6-6z" fill="none" stroke={K} strokeWidth="1" />
      <path d="M3 7h7V6H3z" fill={W} opacity="0.7" />
    </>
  ),
  // circular arrow
  refresh: (
    <>
      <path d="M8 3a5 5 0 1 0 5 5h-2a3 3 0 1 1-3-3z" fill={D} />
      <path d="M8 3a5 5 0 1 0 5 5h-2a3 3 0 1 1-3-3z" fill="none" stroke={K} strokeWidth="1" />
      <path d="M8 1l5 3-5 3z" fill={L} stroke={K} strokeWidth="1" />
    </>
  ),
  // red cross
  stop: (
    <>
      <path d="M3 1l5 5 5-5 2 2-5 5 5 5-2 2-5-5-5 5-2-2 5-5-5-5z" fill={R} />
      <path d="M3 1l5 5 5-5 2 2-5 5 5 5-2 2-5-5-5 5-2-2 5-5-5-5z" fill="none" stroke={K} strokeWidth="1" />
    </>
  ),
  // globe
  explore: (
    <>
      <rect x="4" y="1" width="8" height="14" fill={B} />
      <rect x="2" y="3" width="12" height="10" fill={B} />
      <rect x="1" y="5" width="14" height="6" fill={B} />
      <rect x="4" y="3" width="4" height="3" fill={L} />
      <rect x="3" y="6" width="3" height="3" fill={D} />
      <rect x="9" y="7" width="4" height="3" fill={L} />
      <rect x="8" y="10" width="3" height="3" fill={D} />
      <rect x="5" y="2" width="2" height="1" fill={W} />
      <path d="M4 1h8v1H4zM2 3h2v1H2zM12 3h2v1h-2zM1 5h1v6H1zM14 5h1v6h-1zM2 12h2v1H2zM12 12h2v1h-2zM4 14h8v1H4z" fill={K} />
    </>
  ),
  // heart
  library: (
    <>
      <path d="M2 3h4v1h1v1h2V4h1V3h4v1h1v4h-1v1h-1v1h-1v1h-1v1H9v1H7v-1H6v-1H5v-1H4V9H3V8H2z" fill={R} />
      <rect x="3" y="4" width="2" height="2" fill={W} />
      <path d="M2 3h4v1H2zM10 3h4v1h-4zM1 4h1v4H1zM14 4h1v4h-1zM2 8h1v1H2zM13 8h1v1h-1zM3 9h1v1H3zM12 9h1v1h-1zM4 10h1v1H4zM11 10h1v1h-1zM5 11h1v1H5zM10 11h1v1h-1zM6 12h1v1H6zM9 12h1v1H9zM7 13h2v1H7zM6 3h1v1H6zM9 3h1v1H9zM7 4h2v1H7z" fill={K} />
    </>
  ),
  // film / play box
  collections: (
    <>
      <rect x="1" y="2" width="14" height="12" fill={S} />
      <rect x="3" y="4" width="10" height="8" fill={N} />
      <path d="M6 5l5 3-5 3z" fill={W} />
      <path d="M1 2h14v1H1zM1 13h14v1H1zM1 2h1v12H1zM14 2h1v12h-1z" fill={K} />
      <path d="M1 3h1v1H1zM1 6h1v1H1zM1 9h1v1H1zM14 3h1v1h-1zM14 6h1v1h-1zM14 9h1v1h-1z" fill={W} />
    </>
  ),
  // briefcase
  creations: (
    <>
      <rect x="1" y="5" width="14" height="9" fill={Y} />
      <rect x="1" y="9" width="14" height="1" fill={G} />
      <rect x="7" y="8" width="2" height="3" fill={K} />
      <path d="M5 2h6v1H5zM5 3h1v2H5zM10 3h1v2h-1zM1 5h14v1H1zM1 5h1v9H1zM14 5h1v9h-1zM1 14h14v1H1z" fill={K} />
    </>
  ),
  // arrow up on tray
  upload: (
    <>
      <path d="M8 1l5 5h-3v5H6V6H3z" fill={L} />
      <path d="M8 1l5 5h-3v5H6V6H3zM2 12h12v3H2z" fill="none" stroke={K} strokeWidth="1" />
      <rect x="2" y="12" width="12" height="3" fill={S} />
      <path d="M2 12h12v1H2zM2 14h12v1H2z" fill={K} />
    </>
  ),
  // arrow down on tray
  download: (
    <>
      <path d="M6 1h4v5h3l-5 6-5-6h3z" fill={B} />
      <path d="M6 1h4v5h3l-5 6-5-6h3z" fill="none" stroke={K} strokeWidth="1" />
      <rect x="2" y="12" width="12" height="3" fill={S} />
      <path d="M2 12h12v1H2zM2 14h12v1H2z" fill={K} />
    </>
  ),
  // gear
  preferences: (
    <>
      <path d="M7 1h2v2h1v1h1l1-1 1 1 1 1-1 1v1h1v2h-2v1h1l1 1-1 1-1 1-1-1h-1v1H9v2H7v-2H6v-1H5l-1 1-1-1-1-1 1-1h1V9H2V7h2V6H3L2 5l1-1 1-1 1 1h1V3h1z" fill={G} />
      <rect x="6" y="6" width="4" height="4" fill={S} />
      <path d="M7 1h2v1H7zM7 14h2v1H7zM1 7h1v2H1zM14 7h1v2h-1zM6 6h4v1H6zM6 9h4v1H6zM6 6h1v4H6zM9 6h1v4H9z" fill={K} />
      <rect x="7" y="7" width="2" height="2" fill={T} />
    </>
  ),
};

interface Props {
  name: Name;
  size?: number;
}

export const win95IconForName: Record<string, Name> = {
  earth: "explore",
  "heart-filled": "library",
  video_collection: "collections",
  archive: "creations",
  upload: "upload",
  download: "download",
  cog: "preferences",
};

const Win95Icon = ({ name, size = 24 }: Props) => (
  <svg
    className="win95-icon"
    width={size}
    height={size}
    viewBox="0 0 16 16"
    shapeRendering="crispEdges"
    style={{ imageRendering: "pixelated", flexShrink: 0 }}
    aria-hidden="true"
  >
    {shapes[name]}
  </svg>
);

export default Win95Icon;
