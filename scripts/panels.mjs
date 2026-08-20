#!/usr/bin/env node
/**
 * Rezbajka panel asset pipeline.
 *
 * Source: a private PDF mockup of the "Ograda" fence commission — laser-cut
 * panel designs shown as a white papercut silhouette over garden photography
 * (measured white-shape / photo-cutout separation documented in PLAN.md).
 * This script never touches the client's name or address: page 7 (which
 * carries an address plaque cut into the panel) is excluded outright rather
 * than pixel-cropped, and the source PDF itself lives outside the repo
 * (private/, gitignored) and is never read for anything but this script.
 *
 * For each page: render at high resolution, crop to the panel's own frame
 * (a fixed rect measured once from the PDF's own clip path, stable across
 * pages since every page shares one export template), turn the white
 * silhouette into a straight alpha channel via a brightness matte, then
 * recolor the opaque body as dark powder-coated steel. The same alpha shape
 * is traced (potrace) into a stroke-only outline SVG, reused both as the
 * hero cut-reveal animation path and as a light edge highlight composited
 * onto every panel image.
 *
 * Usage: npm run panels
 * Source override: OGRADA_PDF=/path/to/file.pdf npm run panels
 */

import { execFileSync } from "node:child_process";
import { mkdtemp, rm, mkdir, readdir, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import sharp from "sharp";
import { Potrace } from "potrace";

const ROOT = path.resolve(import.meta.dirname, "..");
const SOURCE_PDF = process.env.OGRADA_PDF ?? path.join(ROOT, "private/ograda-source.pdf");
const OUT_DIR = path.join(ROOT, "public/panels");

// Measured once via `pdftocairo -svg` on pages 2, 3, 7, 11 — identical
// (88, 0, 1734, 983) on every page, confirming one shared export template.
const PAGE_W_PT = 1920;
const FRAME_PT = { x: 88, y: 0, w: 1734, h: 983 };

// Page 7 (sleeping hedgehog) carries a cut-out address plaque — excluded.
const HERO_PAGE = 6; // the gate: two cats nose to nose, crossed broom + bow
const STRIP_PAGES = [2, 3, 4, 5, 6, 8, 9, 10, 11];

const RENDER_WIDTH_PX = 2800; // full-page render width before crop
const WIDTHS = [700, 1400];

// Brightness matte: pixels at/above WHITE_POINT (per-channel min) are the
// opaque metal body; at/below BLACK_POINT they're the photo showing through
// a cutout. Values in between ease across the antialiased edge.
const BLACK_POINT = 190;
const WHITE_POINT = 245;

// Metal fill: graphite-700 -> graphite-900 (matches app/globals.css tokens).
const GRADIENT_TOP = [44, 36, 29];
const GRADIENT_BOTTOM = [23, 19, 15];
const EDGE_STROKE = "#e2954a"; // copper-glow

function log(msg) {
  process.stdout.write(`${msg}\n`);
}

async function renderPageCrop(pageNumber, tmpDir) {
  const prefix = path.join(tmpDir, `page-${pageNumber}`);
  execFileSync(
    "pdftoppm",
    [
      "-png",
      "-scale-to-x",
      String(RENDER_WIDTH_PX),
      "-scale-to-y",
      "-1",
      "-f",
      String(pageNumber),
      "-l",
      String(pageNumber),
      SOURCE_PDF,
      prefix,
    ],
    { stdio: "inherit" },
  );

  const files = await readdir(tmpDir);
  const rendered = files.find((f) => f.startsWith(`page-${pageNumber}-`) || f === `page-${pageNumber}.png`);
  if (!rendered) throw new Error(`pdftoppm produced no output for page ${pageNumber}`);

  const fullImg = sharp(path.join(tmpDir, rendered));
  const meta = await fullImg.metadata();
  const scale = meta.width / PAGE_W_PT;

  const crop = {
    left: Math.round(FRAME_PT.x * scale),
    top: Math.round(FRAME_PT.y * scale),
    width: Math.round(FRAME_PT.w * scale),
    height: Math.round(FRAME_PT.h * scale),
  };

  const { data, info } = await fullImg
    .extract(crop)
    .raw()
    .toBuffer({ resolveWithObject: true });

  return { data, width: info.width, height: info.height, channels: info.channels };
}

/**
 * Brightness matte -> straight alpha (0-255), min(r,g,b) as the whiteness
 * signal. The source mockup renders a soft drop shadow under the white
 * shape (a near-uniform light-grey halo, ~30 points dimmer than true white,
 * essentially unsaturated) to suggest the panel sitting above the photo.
 * A plain ramp turns that halo into a muddy translucent smear once
 * recolored, so the raw alpha gets one light blur pass afterward (see
 * caller) to fold the halo into its nearest neighbor rather than rendering
 * it as its own in-between tone.
 */
function buildAlpha({ data, width, height, channels }) {
  const alpha = new Uint8Array(width * height);
  for (let i = 0; i < width * height; i++) {
    const o = i * channels;
    const r = data[o];
    const g = data[o + 1];
    const b = data[o + 2];
    const minC = Math.min(r, g, b);
    const t = (minC - BLACK_POINT) / (WHITE_POINT - BLACK_POINT);
    alpha[i] = Math.max(0, Math.min(255, Math.round(t * 255)));
  }
  return alpha;
}

/** Soften the matte just enough to fold the drop-shadow halo into its neighbor. */
async function smoothAlpha(alpha, width, height) {
  const blurred = await sharp(Buffer.from(alpha), { raw: { width, height, channels: 1 } })
    .blur(1.6)
    // sharp upconverts a 1-channel raw buffer to 3 channels through .raw()
    // unless the colourspace is pinned back to greyscale after processing.
    .toColourspace("b-w")
    .raw()
    .toBuffer();
  const out = new Uint8Array(width * height);
  for (let i = 0; i < width * height; i++) {
    // mild single-pass steepening around the midpoint — enough to crisp the
    // blur back up without the moire double-smoothstep produces.
    const a = blurred[i] / 255;
    out[i] = Math.round(a * a * (3 - 2 * a) * 255);
  }
  return out;
}

/** Recolor the opaque body as a vertical graphite gradient, alpha from the matte. */
function buildMetalRGBA(alpha, width, height) {
  const out = Buffer.alloc(width * height * 4);
  for (let y = 0; y < height; y++) {
    const t = y / Math.max(1, height - 1);
    const r = Math.round(GRADIENT_TOP[0] + (GRADIENT_BOTTOM[0] - GRADIENT_TOP[0]) * t);
    const g = Math.round(GRADIENT_TOP[1] + (GRADIENT_BOTTOM[1] - GRADIENT_TOP[1]) * t);
    const b = Math.round(GRADIENT_TOP[2] + (GRADIENT_BOTTOM[2] - GRADIENT_TOP[2]) * t);
    for (let x = 0; x < width; x++) {
      const i = y * width + x;
      const o = i * 4;
      out[o] = r;
      out[o + 1] = g;
      out[o + 2] = b;
      out[o + 3] = alpha[i];
    }
  }
  return out;
}

// The full-resolution alpha carries every star point and swirl fillet — far
// more detail than a one-shot cut-reveal stroke needs. Tracing a smaller
// version merges fine detail into the "main silhouettes" the plan calls
// for. Pushed narrower than this (tried down to 220px), the cats and stars
// collapse into unrecognizable blobs before the path gets meaningfully
// lighter — the filigree's complexity is real, not speckle to prune. Traced
// against the hero's own trimmed vertical crop (not the full landscape
// frame), 340px is the point where simplification stops paying for itself;
// the ~54KB result is plain text and gzips to ~23KB over the wire.
const OUTLINE_TRACE_WIDTH = 340;

/** Trace a simplified version of the alpha shape into a stroke-only outline SVG. */
async function traceOutline(alpha, width, height) {
  const traceHeight = Math.round((OUTLINE_TRACE_WIDTH * height) / width);
  const small = await sharp(Buffer.from(alpha), { raw: { width, height, channels: 1 } })
    .resize(OUTLINE_TRACE_WIDTH, traceHeight, { kernel: sharp.kernel.lanczos3 })
    .blur(1)
    .toColourspace("b-w") // see smoothAlpha: raw output silently upconverts otherwise
    .raw()
    .toBuffer();

  const inverted = Buffer.alloc(OUTLINE_TRACE_WIDTH * traceHeight);
  for (let i = 0; i < inverted.length; i++) {
    inverted[i] = 255 - small[i]; // opaque body -> dark (traced foreground)
  }
  const bitmapPng = await sharp(inverted, {
    raw: { width: OUTLINE_TRACE_WIDTH, height: traceHeight, channels: 1 },
  })
    .png()
    .toBuffer();

  const tracer = new Potrace();
  tracer.setParameters({
    threshold: 128,
    turdSize: 20,
    alphaMax: 1,
    optCurve: true,
    optTolerance: 0.7,
    color: "#000000",
    background: "transparent",
  });

  const svg = await new Promise((resolve, reject) => {
    tracer.loadImage(bitmapPng, (err) => {
      if (err) return reject(err);
      resolve(tracer.getSVG());
    });
  });

  const pathMatch = svg.match(/<path[^>]*\sd="([^"]+)"/);
  if (!pathMatch) throw new Error("potrace produced no path");
  return { d: pathMatch[1], width: OUTLINE_TRACE_WIDTH, height: traceHeight };
}

/**
 * The shared page template is a landscape mockup frame; most panels' art
 * fills it, but the gate (hero source) is a narrower vertical composition
 * sitting centered in it with dark flanking padding. That padding is fine
 * for the story strip (keeps every panel the same frame), but the hero
 * wants the actual vertical panel, tightly cropped. Auto-detects the
 * content bbox from alpha and re-extracts it from the ORIGINAL buffer with
 * a margin, rather than just trimming, so a bit of breathing room survives
 * around the shape for the glow to read against.
 */
async function trimToContent(alpha, width, height, marginFraction = 0.06) {
  const { info: trimInfo } = await sharp(Buffer.from(alpha), { raw: { width, height, channels: 1 } })
    .trim({ threshold: 10 })
    .toColourspace("b-w")
    .raw()
    .toBuffer({ resolveWithObject: true });

  const contentLeft = -trimInfo.trimOffsetLeft;
  const contentTop = -trimInfo.trimOffsetTop;
  const marginX = Math.round(trimInfo.width * marginFraction);
  const marginY = Math.round(trimInfo.height * marginFraction);

  const left = Math.max(0, contentLeft - marginX);
  const top = Math.max(0, contentTop - marginY);
  const cropWidth = Math.min(width - left, trimInfo.width + marginX * 2);
  const cropHeight = Math.min(height - top, trimInfo.height + marginY * 2);

  const { data, info } = await sharp(Buffer.from(alpha), { raw: { width, height, channels: 1 } })
    .extract({ left, top, width: cropWidth, height: cropHeight })
    .toColourspace("b-w")
    .raw()
    .toBuffer({ resolveWithObject: true });

  return { alpha: new Uint8Array(data), width: info.width, height: info.height };
}

async function exportSizes(rgba, width, height, slug) {
  for (const w of WIDTHS) {
    const h = Math.round((h_from_w(width, height, w)));
    const resized = sharp(rgba, { raw: { width, height, channels: 4 } }).resize(w, h, {
      kernel: sharp.kernel.lanczos3,
    });
    await resized.clone().avif({ quality: 55 }).toFile(path.join(OUT_DIR, `${slug}-${w}.avif`));
    await resized.clone().webp({ quality: 80 }).toFile(path.join(OUT_DIR, `${slug}-${w}.webp`));
  }
}

function h_from_w(width, height, targetW) {
  return Math.round((targetW * height) / width);
}

function slugFor(pageNumber) {
  return `panel-${String(pageNumber).padStart(2, "0")}`;
}

async function main() {
  if (!existsSync(SOURCE_PDF)) {
    console.error(
      `Source PDF not found at ${SOURCE_PDF}.\n` +
        `Place the private Ograda PDF at private/ograda-source.pdf (gitignored), ` +
        `or point OGRADA_PDF at it.`,
    );
    process.exit(1);
  }

  await mkdir(OUT_DIR, { recursive: true });
  const tmpDir = await mkdtemp(path.join(tmpdir(), "rezbajka-panels-"));

  try {
    const pages = Array.from(new Set([...STRIP_PAGES, HERO_PAGE])).sort((a, b) => a - b);

    for (const pageNumber of pages) {
      const slug = slugFor(pageNumber);
      log(`→ page ${pageNumber} (${slug})`);

      const crop = await renderPageCrop(pageNumber, tmpDir);
      const rawAlpha = buildAlpha(crop);
      const alpha = await smoothAlpha(rawAlpha, crop.width, crop.height);
      const rgba = buildMetalRGBA(alpha, crop.width, crop.height);

      await exportSizes(rgba, crop.width, crop.height, slug);

      if (pageNumber === HERO_PAGE) {
        const trimmed = await trimToContent(alpha, crop.width, crop.height);
        const heroRgba = buildMetalRGBA(trimmed.alpha, trimmed.width, trimmed.height);
        await exportSizes(heroRgba, trimmed.width, trimmed.height, "hero-panel");
        log(`  hero panel trimmed: ${trimmed.width}×${trimmed.height} (aspect ${(trimmed.width / trimmed.height).toFixed(3)})`);

        const outline = await traceOutline(trimmed.alpha, trimmed.width, trimmed.height);
        const outlineSvg =
          `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${outline.width} ${outline.height}">\n` +
          `  <path id="cut-path" d="${outline.d}" fill="none" stroke="${EDGE_STROKE}" stroke-width="3" ` +
          `stroke-linejoin="round" vector-effect="non-scaling-stroke"/>\n` +
          `</svg>\n`;
        await writeFile(path.join(OUT_DIR, "hero-outline.svg"), outlineSvg, "utf8");
        log(`  hero outline: ${outline.width}×${outline.height}, ${outline.d.length} path chars`);
      }
    }

    log(`\nDone. ${pages.length} panels written to ${path.relative(ROOT, OUT_DIR)}/`);
    log("Frame aspect ratio (all panels): " + (FRAME_PT.w / FRAME_PT.h).toFixed(4));
  } finally {
    await rm(tmpDir, { recursive: true, force: true });
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
