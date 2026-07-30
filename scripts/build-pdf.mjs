// Renders the /print route of the exported static site into an A3-landscape
// PDF monograph.
//
// Uses puppeteer-core against the Chrome already installed on the machine, so
// no 150MB Chromium download and nothing extra for Render to install — this is
// a local authoring step, never part of the deploy build.
//
//   npm run pdf              # build the site if needed, then render
//   npm run pdf -- --serve   # leave the preview server up to eyeball /print
//
// Point PUPPETEER_EXECUTABLE_PATH at a binary to override browser discovery.

import { createServer } from "node:http";
import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import { extname, join, normalize, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(fileURLToPath(new URL("..", import.meta.url)));
const OUT_DIR = join(ROOT, "out");
// Written into public/ so it ships with the site and is downloadable from the
// live URL. It lands there after the build that precedes it, so it reaches
// out/ on the *next* build — which is what Render runs from the committed file.
const PDF_PATH = join(ROOT, "public", "masuma-khatun-portfolio.pdf");

const PAGE_WIDTH = "420mm"; // A3 landscape
const PAGE_HEIGHT = "297mm";

const CHROME_CANDIDATES = [
  process.env.PUPPETEER_EXECUTABLE_PATH,
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/Applications/Chromium.app/Contents/MacOS/Chromium",
  "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
  "/usr/bin/chromium-browser",
].filter(Boolean);

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".ico": "image/x-icon",
  ".pdf": "application/pdf",
};

/** Minimal static server over ./out, with directory -> index.html. */
function serve(dir) {
  const server = createServer(async (req, res) => {
    try {
      const url = new URL(req.url, "http://localhost");
      // normalize() collapses any ../ before we join, so requests stay in dir.
      let filePath = join(dir, normalize(decodeURIComponent(url.pathname)));
      if (!filePath.startsWith(dir)) {
        res.writeHead(403).end("Forbidden");
        return;
      }

      let info = await stat(filePath).catch(() => null);
      if (info?.isDirectory()) {
        filePath = join(filePath, "index.html");
        info = await stat(filePath).catch(() => null);
      }
      if (!info) {
        res.writeHead(404).end("Not found");
        return;
      }

      res.writeHead(200, {
        "Content-Type": MIME[extname(filePath).toLowerCase()] ?? "application/octet-stream",
        "Content-Length": info.size,
        "Cache-Control": "no-store",
      });
      createReadStream(filePath).pipe(res);
    } catch (err) {
      res.writeHead(500).end(String(err));
    }
  });

  return new Promise((res) => {
    server.listen(0, "127.0.0.1", () => res({ server, port: server.address().port }));
  });
}

async function findChrome() {
  for (const candidate of CHROME_CANDIDATES) {
    if (await stat(candidate).then(() => true, () => false)) return candidate;
  }
  throw new Error(
    "No Chrome/Chromium found. Install Google Chrome, or set PUPPETEER_EXECUTABLE_PATH " +
      "to a Chromium binary.\nLooked in:\n  " + CHROME_CANDIDATES.join("\n  ")
  );
}

async function main() {
  const keepServing = process.argv.includes("--serve");

  if (!(await stat(join(OUT_DIR, "print", "index.html")).catch(() => null))) {
    throw new Error(
      "out/print/index.html is missing — run `npm run build` first (npm run pdf does this for you)."
    );
  }

  const [{ default: puppeteer }, executablePath] = await Promise.all([
    import("puppeteer-core"),
    findChrome(),
  ]);

  const { server, port } = await serve(OUT_DIR);
  const url = `http://127.0.0.1:${port}/print/`;
  console.log(`· serving out/ at ${url}`);

  if (keepServing) {
    console.log("· --serve: preview in a browser, Ctrl-C to stop. No PDF written.");
    return; // leave the server running
  }

  const browser = await puppeteer.launch({
    executablePath,
    headless: "new",
    args: ["--no-sandbox", "--font-render-hinting=none", "--disable-lcd-text"],
  });

  try {
    const page = await browser.newPage();
    await page.setViewport({ width: 1587, height: 1123 }); // A3 landscape @ ~96dpi
    page.on("pageerror", (e) => console.warn("  ! page error:", e.message));

    console.log("· rendering /print");
    await page.goto(url, { waitUntil: "networkidle0", timeout: 120_000 });

    // networkidle0 covers fetches, but not decode or webfont swap — a plate
    // that hasn't decoded yet prints as a blank frame.
    const imageCount = await page.evaluate(async () => {
      await document.fonts.ready;
      const images = Array.from(document.images);
      await Promise.all(
        images.map((im) =>
          im.complete && im.naturalWidth > 0
            ? im.decode().catch(() => {})
            : new Promise((done) => {
                im.addEventListener("load", () => im.decode().then(done, done), { once: true });
                im.addEventListener("error", done, { once: true });
              })
        )
      );
      return images.length;
    });

    const sheetCount = await page.evaluate(() => document.querySelectorAll(".sheet").length);
    console.log(`· ${sheetCount} sheets, ${imageCount} drawings loaded`);

    await page.pdf({
      path: PDF_PATH,
      width: PAGE_WIDTH,
      height: PAGE_HEIGHT,
      printBackground: true,
      preferCSSPageSize: true,
      margin: { top: 0, right: 0, bottom: 0, left: 0 },
      timeout: 180_000,
    });

    const { size } = await stat(PDF_PATH);
    console.log(
      `✓ ${PDF_PATH.replace(ROOT + "/", "")} — ${sheetCount} pages, ${(size / 1e6).toFixed(1)} MB`
    );
  } finally {
    await browser.close();
    server.close();
  }
}

main().catch((err) => {
  console.error("\n✗ PDF build failed:", err.message);
  process.exit(1);
});
