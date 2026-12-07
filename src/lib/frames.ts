import fs from "node:fs";
import path from "node:path";

export interface SampledBackdrop {
  base: string;
  topLeft: string;
  topRight: string;
  bottomLeft: string;
  bottomRight: string;
  accentCrimson: string;
}

/**
 * Colors sampled directly from the supplied animation frames:
 * - base: perimeter studio linen mean rgb(219, 203, 186) -> #DBCBBA
 * - corners: natural daylight studio falloff across the 1920x1080 surface
 * - accentCrimson: deep silk crimson sampled from embroidered textile -> #741B14
 */
export const SAMPLED_BACKDROP: SampledBackdrop = {
  base: "#DBCBBA",
  topLeft: "#EDE2D4",
  topRight: "#CDBCA8",
  bottomLeft: "#E3D5C4",
  bottomRight: "#D8C7B4",
  accentCrimson: "#741B14",
};

const SUPPORTED_FRAME_EXTENSIONS = /\.(jpe?g|png|webp|avif)$/i;

function extractNumericTokens(filename: string): number[] {
  const matches = filename.match(/\d+/g);
  return matches ? matches.map((token) => Number.parseInt(token, 10)) : [];
}

function compareFramesNumerically(a: string, b: string): number {
  const numsA = extractNumericTokens(a);
  const numsB = extractNumericTokens(b);
  const len = Math.min(numsA.length, numsB.length);

  for (let i = 0; i < len; i++) {
    if (numsA[i] !== numsB[i]) {
      return numsA[i] - numsB[i];
    }
  }

  if (numsA.length !== numsB.length) {
    return numsA.length - numsB.length;
  }

  return a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" });
}

/**
 * Dynamically reads all animation frame files from `public/frames`,
 * sorts them numerically in chronological order, and returns public URLs.
 */
export function getFramePaths(): string[] {
  const framesDir = path.join(process.cwd(), "public", "frames");
  if (!fs.existsSync(framesDir)) {
    return [];
  }

  const files = fs
    .readdirSync(framesDir, { withFileTypes: true })
    .filter((entry) => entry.isFile() && SUPPORTED_FRAME_EXTENSIONS.test(entry.name))
    .map((entry) => entry.name)
    .sort(compareFramesNumerically);

  return files.map((filename) => `/frames/${filename}`);
}
