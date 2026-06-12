#!/usr/bin/env node
/**
 * Extracts inline base64-encoded images from a Markdown file, writes them to disk,
 * and replaces the data URIs in the Markdown with file links.
 *
 * Usage:
 *   node scripts/extract_base64_images.js samples/templatev2.md
 *
 * Notes:
 * - Matches any `data:image/*;base64,...` occurrences (Markdown images, HTML img tags, etc.).
 * - Writes images to `samples/` by default (configurable via --outDir).
 */

const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

function usageAndExit(message) {
  if (message) console.error(message);
  console.error(
    "Usage: node scripts/extract_base64_images.js <markdownFile> [--outDir <dir>] [--linkPrefix <prefix>]"
  );
  console.error("Example: node scripts/extract_base64_images.js samples/templatev2.md");
  process.exit(1);
}

function parseArgs(argv) {
  const args = { markdownFile: null, outDir: "samples", linkPrefix: "/samples/" };
  const rest = argv.slice(2);
  if (rest.length === 0) usageAndExit();

  args.markdownFile = rest[0];
  for (let i = 1; i < rest.length; i++) {
    const token = rest[i];
    if (token === "--outDir") {
      args.outDir = rest[++i];
      if (!args.outDir) usageAndExit("Missing value for --outDir");
      continue;
    }
    if (token === "--linkPrefix") {
      args.linkPrefix = rest[++i];
      if (args.linkPrefix == null) usageAndExit("Missing value for --linkPrefix");
      continue;
    }
    usageAndExit(`Unknown arg: ${token}`);
  }
  return args;
}

function extFromMime(mime) {
  const m = String(mime).toLowerCase();
  if (m === "jpeg" || m === "jpg") return "jpg";
  if (m === "png") return "png";
  if (m === "gif") return "gif";
  if (m === "webp") return "webp";
  if (m === "svg+xml") return "svg";
  if (m === "bmp") return "bmp";
  if (m === "tiff" || m === "tif") return "tif";
  if (m === "x-icon" || m === "vnd.microsoft.icon") return "ico";
  return "bin";
}

function ensureDir(dirPath) {
  fs.mkdirSync(dirPath, { recursive: true });
}

function main() {
  const { markdownFile, outDir, linkPrefix } = parseArgs(process.argv);

  const mdPath = path.resolve(markdownFile);
  if (!fs.existsSync(mdPath)) usageAndExit(`File not found: ${markdownFile}`);

  // Resolve output relative to where you run the command (repo root is typical),
  // not relative to the markdown file's folder.
  const outDirAbs = path.isAbsolute(outDir) ? outDir : path.resolve(process.cwd(), outDir);
  ensureDir(outDirAbs);

  let text = fs.readFileSync(mdPath, "utf8");

  // Matches: data:image/<mime>;base64,<payload>
  // - mime: e.g. png, jpeg, svg+xml
  // - payload: base64 chars possibly with newlines/whitespace
  const dataUriRe = /data:image\/([a-zA-Z0-9.+-]+);base64,([a-zA-Z0-9+/=\r\n]+?)(?=[)\s"'`>]|$)/g;

  let extractedCount = 0;
  const hashToFile = new Map(); // de-dupe identical images

  text = text.replace(dataUriRe, (full, mime, payload) => {
    const cleaned = String(payload).replace(/\s+/g, "");
    let buf;
    try {
      buf = Buffer.from(cleaned, "base64");
    } catch {
      return full;
    }
    if (!buf || buf.length === 0) return full;

    const hash = crypto.createHash("sha256").update(buf).digest("hex");
    const ext = extFromMime(mime);

    let filename = hashToFile.get(hash);
    if (!filename) {
      extractedCount += 1;
      const hash12 = hash.slice(0, 12);
      filename = `image-${String(extractedCount).padStart(3, "0")}-${hash12}.${ext}`;
      hashToFile.set(hash, filename);

      const outPath = path.join(outDirAbs, filename);
      if (!fs.existsSync(outPath)) {
        fs.writeFileSync(outPath, buf);
      }
    }

    const normalizedPrefix = linkPrefix.endsWith("/") ? linkPrefix : `${linkPrefix}/`;
    return `${normalizedPrefix}${filename}`;
  });

  fs.writeFileSync(mdPath, text, "utf8");
  console.log(`Updated: ${path.relative(process.cwd(), mdPath)}`);
  console.log(`Extracted images: ${extractedCount}`);
  console.log(`Output dir: ${path.relative(process.cwd(), outDirAbs)}`);
}

main();
