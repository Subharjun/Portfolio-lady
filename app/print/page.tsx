import type { ReactNode } from "react";
import { img } from "@/lib/images";
import {
  PROFILE,
  projects,
  type Amenity,
  type Figure,
  type LegendItem,
  type Project,
  type Stat,
  type Unit,
} from "@/lib/projects";

/**
 * Print monograph — the whole portfolio laid out as fixed A3-landscape sheets
 * (420 x 297 mm) for `npm run pdf`, which drives headless Chrome over this
 * route and writes masuma-khatun-portfolio.pdf.
 *
 * This is a paper layout, not a second website: no Motion, no lightbox, no
 * next/image (the manifest's full-size JPEGs go straight in at print DPI).
 * Every sheet is exactly one page, so page breaks land where they're composed
 * rather than wherever a scroll happens to fall.
 *
 * The plates keep the site's `perspective(...) rotateX(...)` lean — Chromium's
 * print pipeline rasterizes 3D transforms, so the drawings sit on the page at
 * the same angle they do on screen.
 */

export const metadata = {
  title: `${PROFILE.name} — Architecture Portfolio (Print Edition)`,
};

const PAGE_W = 420; // mm — A3 landscape
const PAGE_H = 297;
const MARGIN = 20;

/**
 * Print palette — a deep brick red on cool grey paper, per the reference
 * monograph. Deliberately scoped to /print: the website keeps its established
 * terracotta-on-cream identity, so these never touch the Tailwind theme.
 */
const ACCENT = "#8B2F28";
const ACCENT_RGB = "139, 47, 40";
const PAPER = "#F0EEE9";
/** Mid grey the drawings sit on — the same stage the site's flipbook uses. */
const STAGE = "#C9CACB";
/** Near-black ground for the section dividers. */
const CHARCOAL = "#232120";

/** One composed page, and the ground it sits on. */
type SheetSpec = { content: ReactNode; background?: string; dark?: boolean };

const YEARS = "2022 — 2026";

// ── page-level chrome ────────────────────────────────────────────────────────

/**
 * One physical page. Fixed to the exact A3 sheet size so Chromium's paginator
 * never has to guess, and every sheet but the last forces a page break after
 * it (a trailing break would emit a blank final page).
 */
function Sheet({
  children,
  folio,
  chapter,
  last = false,
  bleed = false,
  dark = false,
  background = PAPER,
}: {
  children: ReactNode;
  folio: number;
  chapter?: string;
  last?: boolean;
  bleed?: boolean;
  dark?: boolean;
  background?: string;
}) {
  return (
    <section
      className={`sheet${dark ? " sheet-dark" : ""}`}
      style={{
        width: `${PAGE_W}mm`,
        height: `${PAGE_H}mm`,
        background,
        breakAfter: last ? "auto" : "page",
        padding: bleed ? 0 : `${MARGIN}mm`,
        position: "relative",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {!bleed && (
        <header
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "baseline",
            borderBottom: "0.3mm solid rgba(17,17,17,0.16)",
            paddingBottom: "3mm",
            marginBottom: "8mm",
            flex: "0 0 auto",
          }}
        >
          {/* Live link back to the portfolio site — Chromium emits a real PDF
              link annotation for this, so it stays clickable in any reader. */}
          <a href={PROFILE.website} className="label-print pdf-link">
            {PROFILE.websiteLabel}
          </a>
          <span className="label-print">{chapter ?? YEARS}</span>
        </header>
      )}

      <div style={{ flex: "1 1 auto", minHeight: 0, display: "flex", flexDirection: "column" }}>
        {children}
      </div>

      {!bleed && (
        <footer
          style={{
            flex: "0 0 auto",
            paddingTop: "3mm",
            display: "flex",
            justifyContent: "flex-end",
          }}
        >
          <span className="folio">{String(folio).padStart(2, "0")}</span>
        </footer>
      )}
    </section>
  );
}

/**
 * A framed drawing, leaning back on the page the way plates do on the site.
 *
 * `fill` lets the plate absorb whatever vertical space is left on the sheet
 * instead of taking a fixed height — without it the drawings sit in a band at
 * the top and the bottom third of every page prints empty.
 */
function Plate({
  imageKey,
  alt,
  height,
  fill = false,
  tilt = true,
  caption,
}: {
  imageKey: string;
  alt: string;
  height?: number; // mm — ignored when `fill`
  fill?: boolean;
  tilt?: boolean;
  caption?: string;
}) {
  const asset = img(imageKey);
  return (
    <figure
      style={{
        margin: 0,
        minWidth: 0,
        display: "flex",
        flexDirection: "column",
        flex: fill ? "1 1 auto" : "0 0 auto",
        minHeight: 0,
      }}
    >
      <div
        className={`plan-frame${tilt ? " print-tilt" : ""}`}
        style={{
          position: "relative",
          flex: fill ? "1 1 auto" : "0 0 auto",
          height: fill ? "auto" : `${height}mm`,
          minHeight: 0,
        }}
      >
        {/* Absolutely positioned so the drawing's intrinsic height never feeds
            back into layout — a portrait sheet is taller than the page, and in
            flow it would push the plate past the sheet and over the specs. */}
        <img
          src={asset.src}
          alt={alt}
          style={{
            position: "absolute",
            inset: "4mm",
            width: "calc(100% - 8mm)",
            height: "calc(100% - 8mm)",
            objectFit: "contain",
            display: "block",
          }}
        />
      </div>
      {caption && <figcaption className="caption">{caption}</figcaption>}
    </figure>
  );
}

function SheetTitle({ label, note }: { label: string; note?: string }) {
  return (
    <div style={{ marginBottom: "6mm", flex: "0 0 auto" }}>
      <h2
        className="mono-title"
        style={{ fontSize: "26pt", textTransform: "uppercase", letterSpacing: "-0.01em" }}
      >
        {label}
      </h2>
      {note && (
        <p className="note" style={{ marginTop: "2mm", maxWidth: "150mm" }}>
          {note}
        </p>
      )}
    </div>
  );
}

function SpecList({ stats, columns = 1 }: { stats: Stat[]; columns?: number }) {
  return (
    <dl
      style={{
        display: "grid",
        gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
        gap: "4mm 8mm",
        margin: 0,
      }}
    >
      {stats.map((s) => (
        <div key={s.label} style={{ borderTop: "0.3mm solid rgba(17,17,17,0.18)", paddingTop: "2mm" }}>
          <dt className="label-print" style={{ marginBottom: "1.2mm" }}>
            {s.label}
          </dt>
          <dd className="mono-serif" style={{ margin: 0, fontSize: "11.5pt", lineHeight: 1.25 }}>
            {s.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

function Legend({ items }: { items: LegendItem[] }) {
  return (
    <ol style={{ margin: 0, padding: 0, listStyle: "none", display: "grid", gap: "2.4mm" }}>
      {items.map((it) => (
        <li key={it.n} style={{ display: "flex", gap: "3mm", alignItems: "flex-start" }}>
          <span className="numeral">{it.n}</span>
          <span style={{ fontSize: "9pt", lineHeight: 1.4, paddingTop: "0.6mm" }}>{it.label}</span>
        </li>
      ))}
    </ol>
  );
}

function UnitTable({ units, totalArea }: { units: Unit[]; totalArea?: string }) {
  return (
    <div>
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "9pt" }}>
        <thead>
          <tr>
            {["Unit", "Type", "Area"].map((h) => (
              <th
                key={h}
                className="label-print"
                style={{
                  textAlign: "left",
                  paddingBottom: "1.8mm",
                  borderBottom: "0.3mm solid rgba(17,17,17,0.28)",
                }}
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {units.map((u) => (
            <tr key={u.flat}>
              <td style={cell}>{u.flat}</td>
              <td style={{ ...cell, color: "rgba(17,17,17,0.6)" }}>{u.type}</td>
              <td style={{ ...cell, textAlign: "right" }} className="mono-serif">
                {u.area}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {totalArea && (
        <p className="note" style={{ marginTop: "3mm" }}>
          {totalArea}
        </p>
      )}
    </div>
  );
}

const cell: React.CSSProperties = {
  padding: "2mm 0",
  borderBottom: "0.2mm solid rgba(17,17,17,0.12)",
  verticalAlign: "baseline",
};

function AmenityList({ amenities }: { amenities: Amenity[] }) {
  return (
    <ul style={{ margin: 0, padding: 0, listStyle: "none" }}>
      {amenities.map((a) => (
        <li
          key={a.name}
          style={{
            display: "flex",
            justifyContent: "space-between",
            gap: "4mm",
            padding: "1.9mm 0",
            borderBottom: "0.2mm solid rgba(17,17,17,0.12)",
            fontSize: "9pt",
          }}
        >
          <span>{a.name}</span>
          {a.detail && (
            <span className="mono-serif" style={{ whiteSpace: "nowrap", color: "rgba(17,17,17,0.62)" }}>
              {a.detail}
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}

// ── sheet builders ───────────────────────────────────────────────────────────

/** A plate on the left, a titled column of specs on the right. */
function PlateWithColumn({
  figure,
  title,
  column,
}: {
  figure: Figure;
  title: string;
  column: ReactNode;
}) {
  return (
    <>
      {/* The figure's caption is the sheet's standfirst here — rendering it
          again under the plate would print it twice. */}
      <SheetTitle label={title} note={figure.caption} />
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 82mm",
          // An auto row track would size to the drawing's intrinsic height —
          // portrait sheets are far taller than the page — so pin the row to
          // the space the sheet actually has.
          gridTemplateRows: "minmax(0, 1fr)",
          gap: "12mm",
          alignItems: "stretch",
          flex: "1 1 auto",
          minHeight: 0,
        }}
      >
        <Plate imageKey={figure.imageKey} alt={figure.alt} fill />
        <div>{column}</div>
      </div>
    </>
  );
}

function projectSheets(project: Project, index: number): SheetSpec[] {
  const chapterNo = String(index + 1).padStart(2, "0");
  const sheets: SheetSpec[] = [];
  const add = (content: ReactNode, opts: Omit<SheetSpec, "content"> = {}) =>
    sheets.push({ content, ...opts });

  // Chapter opening — title page only. No plate: the master plan follows
  // overleaf, and showing it here printed the same drawing twice in a row.
  add(
    <>
      <div
        style={{
          flex: "1 1 auto",
          minHeight: 0,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
        }}
      >
        <div className="ghost-num" style={{ fontSize: "84pt", marginBottom: "6mm" }}>
          {chapterNo}
        </div>
        <h1
          className="mono-title"
          style={{ fontSize: "62pt", marginBottom: "8mm", letterSpacing: "-0.02em" }}
        >
          {project.name}
        </h1>
        <p
          className="mono-serif"
          style={{ fontSize: "16pt", lineHeight: 1.45, maxWidth: "230mm", marginBottom: "14mm" }}
        >
          {project.positioning}
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, minmax(0,1fr))",
            gap: "6mm 14mm",
            maxWidth: "330mm",
            marginBottom: "12mm",
          }}
        >
          {[
            { label: "Client", value: project.client },
            { label: "Project Type", value: project.segment },
            { label: "Typology", value: project.typology },
            { label: "Location", value: project.location },
            { label: "Year", value: project.year },
            { label: "Architect of Record", value: project.architect },
          ].map((m) => (
            <div key={m.label} style={{ borderTop: "0.3mm solid rgba(17,17,17,0.18)", paddingTop: "2.5mm" }}>
              <div className="label-print" style={{ marginBottom: "1.4mm" }}>
                {m.label}
              </div>
              <div style={{ fontSize: "10.5pt", lineHeight: 1.35 }}>{m.value}</div>
            </div>
          ))}
        </div>

        <div style={{ maxWidth: "230mm" }}>
          <div className="label-print" style={{ marginBottom: "1.4mm" }}>
            My Role
          </div>
          <p style={{ fontSize: "9.6pt", lineHeight: 1.5, color: "rgba(17,17,17,0.7)", margin: 0 }}>
            {PROFILE.role} — sanction &amp; working drawings, OBPAS documentation and 3D
            visualisation, produced at {project.architect}
          </p>
        </div>
      </div>

      <div style={{ flex: "0 0 auto", paddingTop: "4mm" }}>
        <SpecList stats={project.stats} columns={project.stats.length} />
      </div>
    </>
  );

  // Master plan + legend
  add(
    <PlateWithColumn
      title="Master Plan"
      figure={project.masterPlan}
      column={
        project.masterPlan.legend?.length ? (
          <>
            <div className="label-print" style={{ marginBottom: "3.5mm" }}>
              Legend
            </div>
            <Legend items={project.masterPlan.legend} />
          </>
        ) : (
          <SpecList stats={project.stats} />
        )
      }
    />
  );

  // Design options
  if (project.variants?.length) {
    add(
      <>
        <SheetTitle
          label="Design Options"
          note={`${project.variants.length} massing schemes studied for the same plot.`}
        />
        <div
          style={{
            display: "grid",
            gridTemplateColumns: `repeat(${project.variants.length}, minmax(0,1fr))`,
            gridTemplateRows: "minmax(0, 1fr)",
            gap: "10mm",
            flex: "1 1 auto",
            minHeight: 0,
          }}
        >
          {project.variants.map((v) => (
            <div
              key={v.id}
              style={{ display: "flex", flexDirection: "column", minHeight: 0 }}
            >
              <div className="label-print" style={{ marginBottom: "2.5mm" }}>
                {v.label}
              </div>
              <Plate imageKey={v.imageKey} alt={v.alt} fill />
              <h3
                className="mono-serif"
                style={{ fontSize: "12pt", margin: "4mm 0 3mm", lineHeight: 1.25 }}
              >
                {v.title}
              </h3>
              <SpecList stats={v.stats} />
            </div>
          ))}
        </div>
      </>
    );
  }

  // Typical floor + unit schedule
  if (project.typicalFloor) {
    const tf = project.typicalFloor;
    add(
      <PlateWithColumn
        title={tf.eyebrow ?? "Typical Floor"}
        figure={tf}
        column={
          <>
            <div className="label-print" style={{ marginBottom: "3.5mm" }}>
              Unit Schedule
            </div>
            <UnitTable units={tf.units} totalArea={tf.totalArea} />
          </>
        }
      />
    );
  }

  // Clubhouse + amenities
  if (project.clubhouse) {
    const club = project.clubhouse;
    add(
      <PlateWithColumn
        title="Clubhouse & Amenities"
        figure={club}
        column={
          <>
            <div className="label-print" style={{ marginBottom: "3.5mm" }}>
              Schedule of Amenities
            </div>
            <AmenityList amenities={club.amenities} />
          </>
        }
      />
    );
  }

  // Access & circulation
  if (project.circulation) {
    add(
      <>
        <SheetTitle label="Access & Circulation" note={project.circulation.caption} />
        <div style={{ flex: "1 1 auto", minHeight: 0, display: "flex" }}>
          <Plate
            imageKey={project.circulation.imageKey}
            alt={project.circulation.alt}
            fill
          />
        </div>
      </>
    );
  }

  // Remaining plates, two to a sheet
  const gallery = project.gallery ?? [];
  for (let i = 0; i < gallery.length; i += 2) {
    const pair = gallery.slice(i, i + 2);
    add(
      <>
        <SheetTitle
          label="Drawing Set — Plates"
          note={
            gallery.length > 2
              ? `Sheets ${i + 1}–${Math.min(i + 2, gallery.length)} of ${gallery.length}.`
              : undefined
          }
        />
        <div
          style={{
            display: "grid",
            gridTemplateColumns: pair.length === 2 ? "1fr 1fr" : "1fr",
            gridTemplateRows: "minmax(0, 1fr)",
            gap: "12mm",
            flex: "1 1 auto",
            minHeight: 0,
            alignItems: "stretch",
          }}
        >
          {pair.map((f) => (
            <Plate
              key={f.imageKey}
              imageKey={f.imageKey}
              alt={f.alt}
              fill
              caption={f.caption}
            />
          ))}
        </div>
      </>,
      { background: STAGE }
    );
  }

  return sheets;
}

// ── the document ─────────────────────────────────────────────────────────────

export default function PrintPage() {
  type Leaf = SheetSpec & { chapter?: string; bleed?: boolean };
  const leaves: Leaf[] = [];

  // Cover — typographic, with the accent panel carrying the right edge. No
  // drawing here on purpose: the plates start at the first chapter, so the
  // cover shouldn't spend one up front.
  leaves.push({
    bleed: true,
    background: PAPER,
    content: (
      <div style={{ position: "relative", width: "100%", height: "100%" }}>
        {/* Accent panel, bled off the right edge. */}
        <div
          style={{
            position: "absolute",
            top: 0,
            right: 0,
            bottom: 0,
            width: "150mm",
            background: ACCENT,
          }}
        />
        {/* Hairline rule offset into the panel — the drafting-sheet border. */}
        <div
          style={{
            position: "absolute",
            top: "14mm",
            right: "14mm",
            bottom: "14mm",
            width: "122mm",
            border: "0.4mm solid rgba(240,238,233,0.42)",
          }}
        />

        <div
          style={{
            position: "relative",
            height: "100%",
            width: "252mm",
            padding: `${MARGIN}mm ${MARGIN}mm ${MARGIN}mm ${MARGIN + 8}mm`,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div>
            <div className="mono-serif" style={{ fontSize: "13pt", marginBottom: "3mm" }}>
              {PROFILE.name}
            </div>
            <div style={{ width: "42mm", height: "0.5mm", background: "rgba(17,17,17,0.55)" }} />
          </div>

          <div>
            <h1
              className="mono-cover"
              style={{
                fontSize: "86pt",
                letterSpacing: "0.02em",
                textTransform: "uppercase",
                marginBottom: "7mm",
              }}
            >
              Portfolio
            </h1>
            <p className="mono-serif" style={{ fontSize: "12.5pt", lineHeight: 1.5, maxWidth: "150mm" }}>
              {PROFILE.role} — sanction &amp; working drawings, 3D visualisation and OBPAS
              documentation for residential projects across West Bengal.
            </p>
          </div>

          <div>
            <div
              style={{
                width: "42mm",
                height: "0.5mm",
                background: "rgba(17,17,17,0.55)",
                marginBottom: "3.5mm",
              }}
            />
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
              <span className="label-print" style={{ fontSize: "7.4pt" }}>
                Architecture &nbsp;·&nbsp; {YEARS}
              </span>
              <a
                href={PROFILE.website}
                className="label-print pdf-link"
                style={{ fontSize: "7.4pt", paddingRight: "10mm" }}
              >
                {PROFILE.websiteLabel}
              </a>
            </div>
          </div>
        </div>
      </div>
    ),
  });

  // Chapters are composed before the contents page so the index can cite real
  // folio numbers. Front matter is cover / contents / hello / about / the dark
  // Projects divider, so the first chapter opening lands on sheet 6.
  const FRONT_MATTER = 5;
  const chapterLeaves: Leaf[] = [];
  const openingFolio = new Map<string, number>();

  projects.forEach((project, index) => {
    const chapter = `Chapter ${String(index + 1).padStart(2, "0")} — ${project.name}`;
    openingFolio.set(project.slug, chapterLeaves.length + FRONT_MATTER + 1);
    projectSheets(project, index).forEach((spec) => {
      chapterLeaves.push({ ...spec, chapter });
    });
  });

  const cvFolio = chapterLeaves.length + FRONT_MATTER + 1;
  const contactFolio = cvFolio + 1;

  // Front and back matter carry no chapter numeral — only the five project
  // chapters are numbered, so the index numerals match the chapter openings.
  const indexRows = [
    { title: "About Me", meta: "Profile · Practice · Clients", folio: 4 },
    ...projects.map((p, i) => ({
      n: i + 1,
      title: p.name,
      meta: `${p.client} · ${p.location} · ${p.year}`,
      folio: openingFolio.get(p.slug)!,
    })),
    { title: "Curriculum Vitae", meta: "Experience · Skills · Education", folio: cvFolio },
    { title: "Contact", meta: "Email · Phone · LinkedIn", folio: contactFolio },
  ] as { n?: number; title: string; meta: string; folio: number }[];

  // Contents
  leaves.push({
    chapter: "Contents",
    content: (
      <>
        <SheetTitle label="Contents" />
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            flex: "1 1 auto",
            minHeight: 0,
            paddingRight: "34mm",
          }}
        >
          {indexRows.map((row) => (
            <div
              key={row.title}
              style={{
                display: "flex",
                alignItems: "baseline",
                gap: "6mm",
                flex: "1 1 auto",
                borderBottom: "0.3mm solid rgba(17,17,17,0.16)",
              }}
            >
              {row.n ? (
                <span className="numeral">{row.n}</span>
              ) : (
                <span style={{ width: "6.5mm", flex: "0 0 auto" }} />
              )}
              <div style={{ flex: "1 1 auto", minWidth: 0 }}>
                <div className="mono-title" style={{ fontSize: "19pt", marginBottom: "1.6mm" }}>
                  {row.title}
                </div>
                <div className="label-print">{row.meta}</div>
              </div>
              <span className="folio" style={{ fontSize: "11pt" }}>
                {String(row.folio).padStart(2, "0")}
              </span>
            </div>
          ))}
        </div>
        {/* Accent panel bled off the right edge, echoing the cover. */}
        <div
          style={{
            position: "absolute",
            top: "62mm",
            right: 0,
            width: "26mm",
            height: "150mm",
            background: ACCENT,
          }}
        />
      </>
    ),
  });

  // Hello — the one photograph in the document.
  leaves.push({
    chapter: "About Me",
    content: (
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 118mm",
          gap: "18mm",
          flex: "1 1 auto",
          minHeight: 0,
          alignItems: "center",
        }}
      >
        <div>
          <h2 className="mono-title" style={{ fontSize: "52pt", marginBottom: "6mm" }}>
            Hello!
          </h2>
          <div
            style={{
              width: "42mm",
              height: "0.5mm",
              background: ACCENT,
              marginBottom: "7mm",
            }}
          />
          <p
            className="mono-serif"
            style={{ fontSize: "13pt", lineHeight: 1.55, marginBottom: "6mm", maxWidth: "155mm" }}
          >
            I&rsquo;m {PROFILE.name}, an {PROFILE.role} based in {PROFILE.location}.
          </p>
          <p className="note" style={{ fontSize: "9.6pt", maxWidth: "155mm", marginBottom: "4mm" }}>
            {PROFILE.summary}
          </p>
          <p className="note" style={{ fontSize: "9.6pt", maxWidth: "155mm" }}>
            The drawings collected here were produced at {PROFILE.currentFirm}, where I work on
            sanction and working drawings, fire &amp; life safety documentation, OBPAS submissions
            and 3D visualisation for residential and mixed-use complexes across West Bengal and
            Jharkhand.
          </p>
        </div>

        {/* Accent block top-left, portrait offset over it bottom-right — the
            interlocking pair from the reference layout. */}
        <div style={{ position: "relative", height: "188mm", width: "118mm" }}>
          <div
            style={{
              position: "absolute",
              left: 0,
              top: 0,
              width: "86mm",
              height: "152mm",
              background: ACCENT,
            }}
          />
          <img
            src="/masuma-khatun-portrait.jpg"
            alt={`${PROFILE.name}, ${PROFILE.role}`}
            style={{
              position: "absolute",
              right: 0,
              bottom: 0,
              width: "100mm",
              height: "166mm",
              objectFit: "cover",
              objectPosition: "center 26%",
              filter: "grayscale(1) contrast(1.06)",
              boxShadow: "0 6mm 14mm -6mm rgba(17,17,17,0.42)",
            }}
          />
        </div>
      </div>
    ),
  });

  // About Me — practice and the client roster behind the drawings.
  leaves.push({
    chapter: "About Me",
    content: (
      <>
        <SheetTitle
          label="About Me"
          note="What I do, and the clients the work in this portfolio was drawn for."
        />
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1.25fr",
            gap: "16mm",
            flex: "1 1 auto",
            minHeight: 0,
            alignItems: "stretch",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div className="label-print" style={{ marginBottom: "4mm" }}>
              Practice
            </div>
            {[
              {
                title: "Sanction & Working Drawings",
                body: "Corporation sanction sets for KMC and NKDA approval, and full working drawing packages — plans, sections, elevations and construction details.",
              },
              {
                title: "Statutory Documentation",
                body: "OBPAS documentation and online submissions, plus Fire & Life Safety drawings prepared post-sanction as per statutory norms.",
              },
              {
                title: "Visualisation",
                body: "3D models in SketchUp and Photoshop renderings for client presentations, proposals and marketing material.",
              },
            ].map((item) => (
              <div key={item.title} style={{ flex: "1 1 auto", paddingBottom: "4mm" }}>
                <div className="mono-serif" style={{ fontSize: "13pt", marginBottom: "2mm" }}>
                  {item.title}
                </div>
                <p className="note" style={{ fontSize: "9.6pt" }}>
                  {item.body}
                </p>
              </div>
            ))}
          </div>

          <div style={{ display: "flex", flexDirection: "column" }}>
            <div className="label-print" style={{ marginBottom: "4mm" }}>
              Clients &amp; Project Types
            </div>
            {projects.map((p) => (
              <div
                key={p.slug}
                style={{
                  display: "grid",
                  gridTemplateColumns: "58mm 1fr",
                  gap: "6mm",
                  alignItems: "center",
                  flex: "1 1 auto",
                  borderBottom: "0.2mm solid rgba(17,17,17,0.14)",
                }}
              >
                <div>
                  <div className="mono-serif" style={{ fontSize: "12.5pt", lineHeight: 1.2 }}>
                    {p.name}
                  </div>
                  <div className="label-print" style={{ fontSize: "6.1pt", marginTop: "1.2mm" }}>
                    {p.location}
                  </div>
                </div>
                <div>
                  <div style={{ fontSize: "10.5pt", marginBottom: "1.2mm" }}>{p.client}</div>
                  <div className="note" style={{ fontSize: "9pt" }}>
                    {p.segment}
                  </div>
                </div>
              </div>
            ))}
            <p className="note" style={{ fontSize: "8.6pt", paddingTop: "4mm" }}>
              All projects credited to {PROFILE.currentFirm} as architect of record.
            </p>
          </div>
        </div>
      </>
    ),
  });

  // Dark section divider — the tonal break between front matter and the work,
  // standing in for the reference deck's full-bleed photographic dividers.
  leaves.push({
    bleed: true,
    dark: true,
    background: CHARCOAL,
    content: (
      <div style={{ position: "relative", width: "100%", height: "100%" }}>
        <div
          style={{
            position: "absolute",
            right: 0,
            top: "58mm",
            width: "34mm",
            height: "120mm",
            background: ACCENT,
          }}
        />
        <div
          style={{
            position: "relative",
            height: "100%",
            padding: `${MARGIN}mm ${MARGIN + 34}mm ${MARGIN}mm ${MARGIN + 8}mm`,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <span className="label-print">{PROFILE.websiteLabel}</span>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1.1fr", gap: "20mm", alignItems: "center" }}>
            <div>
              <h2
                className="mono-cover"
                style={{ fontSize: "68pt", textTransform: "uppercase", letterSpacing: "0.02em" }}
              >
                Projects
              </h2>
              <div
                style={{ width: "42mm", height: "0.5mm", background: ACCENT, margin: "8mm 0 6mm" }}
              />
              <p className="note" style={{ fontSize: "10pt", maxWidth: "120mm" }}>
                Five residential and mixed-use complexes across West Bengal and Jharkhand,
                documented from sanction stage through working drawings.
              </p>
            </div>

            <div>
              {projects.map((p, i) => (
                <div
                  key={p.slug}
                  style={{
                    display: "flex",
                    alignItems: "baseline",
                    gap: "6mm",
                    padding: "4mm 0",
                    borderBottom: "0.2mm solid rgba(240,238,233,0.18)",
                  }}
                >
                  <span className="mono-serif" style={{ fontSize: "13pt", opacity: 0.5, width: "10mm" }}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="mono-title" style={{ fontSize: "17pt", flex: "1 1 auto" }}>
                    {p.name}
                  </span>
                  <span className="label-print">{p.year}</span>
                </div>
              ))}
            </div>
          </div>

          <span className="label-print">Chapters 01 — 05</span>
        </div>
      </div>
    ),
  });

  leaves.push(...chapterLeaves);

  // Curriculum vitae
  leaves.push({
    chapter: "Curriculum Vitae",
    content: (
      <>
        <SheetTitle label="Curriculum Vitae" note={PROFILE.summary} />
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1.35fr 1fr 0.85fr",
            gap: "12mm",
            flex: "1 1 auto",
            minHeight: 0,
          }}
        >
          <div>
            <div className="label-print" style={{ marginBottom: "4mm" }}>
              Experience
            </div>
            {PROFILE.experience.map((job) => (
              <div key={job.org} style={{ marginBottom: "7mm" }}>
                <div className="mono-serif" style={{ fontSize: "12pt", marginBottom: "1mm" }}>
                  
                </div>
                <div className="label-print" style={{ marginBottom: "2.5mm" }}>
                  {job.org} · {job.period}
                </div>
                <ul style={{ margin: 0, paddingLeft: "4mm" }}>
                  {job.points.map((pt) => (
                    <li
                      key={pt}
                      style={{
                        fontSize: "9.2pt",
                        lineHeight: 1.5,
                        marginBottom: "2mm",
                        color: "rgba(17,17,17,0.72)",
                      }}
                    >
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div>
            <div className="label-print" style={{ marginBottom: "4mm" }}>
              Skills
            </div>
            {PROFILE.skills.map((s) => (
              <div key={s.name} style={{ marginBottom: "3.5mm" }}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontSize: "9pt",
                    marginBottom: "1.4mm",
                  }}
                >
                  <span>{s.name}</span>
                  <span style={{ color: "rgba(17,17,17,0.5)" }}>{s.level}%</span>
                </div>
                <div style={{ height: "0.9mm", background: "rgba(17,17,17,0.12)" }}>
                  <div
                    style={{ width: `${s.level}%`, height: "100%", background: ACCENT }}
                  />
                </div>
              </div>
            ))}

            <div className="label-print" style={{ margin: "7mm 0 3mm" }}>
              Education
            </div>
            {PROFILE.education.map((e) => (
              <div key={e.title} style={{ marginBottom: "3mm" }}>
                <div className="mono-serif" style={{ fontSize: "10.5pt" }}>
                  {e.title}
                </div>
                <div style={{ fontSize: "8.4pt", color: "rgba(17,17,17,0.65)", lineHeight: 1.4 }}>
                  {e.org}
                  <br />
                  {e.meta} · {e.years}
                </div>
              </div>
            ))}
          </div>

          <div>
            <div className="label-print" style={{ marginBottom: "4mm" }}>
              Languages
            </div>
            {PROFILE.languages.map((l) => (
              <div
                key={l.name}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: "9pt",
                  padding: "1.8mm 0",
                  borderBottom: "0.2mm solid rgba(17,17,17,0.12)",
                }}
              >
                <span>{l.name}</span>
                <span style={{ color: "rgba(17,17,17,0.55)" }}>{l.level}</span>
              </div>
            ))}

            <div className="label-print" style={{ margin: "7mm 0 3mm" }}>
              Interests
            </div>
            <p style={{ fontSize: "8.6pt", lineHeight: 1.55, color: "rgba(17,17,17,0.7)" }}>
              {PROFILE.hobbies.join(" · ")}
            </p>
          </div>
        </div>
      </>
    ),
  });

  // Colophon
  leaves.push({
    chapter: "Contact",
    content: (
      <div
        style={{
          flex: "1 1 auto",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
        }}
      >
        <h2 className="mono-title" style={{ fontSize: "40pt", marginBottom: "8mm" }}>
          {PROFILE.name}
        </h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(5, minmax(0,1fr))",
            gap: "10mm",
            marginBottom: "12mm",
          }}
        >
          {[
            { label: "Portfolio", value: PROFILE.websiteLabel, href: PROFILE.website },
            { label: "Email", value: PROFILE.email, href: `mailto:${PROFILE.email}` },
            {
              label: "Phone",
              value: PROFILE.phone,
              href: `tel:${PROFILE.phone.replace(/\s/g, "")}`,
            },
            { label: "LinkedIn", value: PROFILE.linkedinLabel, href: PROFILE.linkedin },
            { label: "Address", value: PROFILE.address.join(", ") },
          ].map((c) => (
            <div key={c.label} style={{ borderTop: "0.3mm solid rgba(17,17,17,0.18)", paddingTop: "2.5mm" }}>
              <div className="label-print" style={{ marginBottom: "1.5mm" }}>
                {c.label}
              </div>
              <div style={{ fontSize: "9.6pt", lineHeight: 1.4 }}>
                {c.href ? (
                  <a href={c.href} className="pdf-link">
                    {c.value}
                  </a>
                ) : (
                  c.value
                )}
              </div>
            </div>
          ))}
        </div>
        <p className="note" style={{ maxWidth: "185mm" }}>
          All drawings in this portfolio were produced by {PROFILE.name} as {PROFILE.role} at{" "}
          {PROFILE.currentFirm}, which is credited as architect of record on every project shown.
          Figures are transcribed from the original drawing title blocks.
        </p>
      </div>
    ),
  });

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: PRINT_CSS }} />
      <div className="print-root">
        {leaves.map((leaf, i) => (
          <Sheet
            key={i}
            folio={i + 1}
            chapter={leaf.chapter}
            bleed={leaf.bleed}
            dark={leaf.dark}
            background={leaf.background}
            last={i === leaves.length - 1}
          >
            {leaf.content}
          </Sheet>
        ))}
      </div>
    </>
  );
}

const PRINT_CSS = `
  @page { size: ${PAGE_W}mm ${PAGE_H}mm; margin: 0; }

  /* The print route is a document, not a page of the site: drop the fixed
     site header, the blueprint-grid body ground, and all page padding. */
  body > header { display: none !important; }
  body {
    background: #ffffff !important;
    background-image: none !important;
  }
  main#main { padding: 0 !important; }

  .print-root {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8mm;
    background: #8f9091;
    padding: 8mm 0;
  }

  .sheet {
    color: #111111;
    /* Backgrounds and the terracotta rules are content here, not decoration. */
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }

  /* Screen preview shows the sheets stacked with a shadow; in print each one
     is a page and the shadow/gap would be wrong. */
  @media screen {
    .sheet { box-shadow: 0 10px 40px -12px rgba(0,0,0,0.5); }
  }
  @media print {
    .print-root { gap: 0; padding: 0; background: none; }
    .sheet { box-shadow: none; }
  }

  .label-print {
    font-family: var(--font-sans), system-ui, sans-serif;
    font-size: 6.4pt;
    font-weight: 500;
    text-transform: uppercase;
    letter-spacing: 0.22em;
    color: rgba(17,17,17,0.62);
    line-height: 1.3;
  }

  /* Divider sheets invert: paper-coloured type on the charcoal ground. */
  .sheet-dark { color: ${PAPER}; }
  .sheet-dark .label-print { color: rgba(240, 238, 233, 0.7); }
  .sheet-dark .note { color: rgba(240, 238, 233, 0.72); }
  .sheet-dark .folio { color: rgba(240, 238, 233, 0.5); }
  .sheet-dark .ghost-num { color: ${PAPER}; }

  /* Links stay clickable in the PDF but read as ordinary type — no browser
     blue, no underline. The terracotta underline on the contact page is the
     only visible cue. */
  .pdf-link {
    color: inherit;
    text-decoration: none;
  }
  a.pdf-link:not(.label-print) {
    border-bottom: 0.25mm solid rgba(${ACCENT_RGB}, 0.55);
    padding-bottom: 0.6mm;
  }

  /* The plate corner marks are terracotta site-wide; restate the last two
     gradients in the print accent so the registration marks match the
     monograph palette rather than the website's. */
  .print-root .plan-frame::after {
    background-image:
      linear-gradient(rgba(17, 17, 17, 0.4), rgba(17, 17, 17, 0.4)),
      linear-gradient(rgba(17, 17, 17, 0.4), rgba(17, 17, 17, 0.4)),
      linear-gradient(rgba(17, 17, 17, 0.4), rgba(17, 17, 17, 0.4)),
      linear-gradient(rgba(17, 17, 17, 0.4), rgba(17, 17, 17, 0.4)),
      linear-gradient(rgba(17, 17, 17, 0.4), rgba(17, 17, 17, 0.4)),
      linear-gradient(rgba(17, 17, 17, 0.4), rgba(17, 17, 17, 0.4)),
      linear-gradient(rgba(${ACCENT_RGB}, 0.9), rgba(${ACCENT_RGB}, 0.9)),
      linear-gradient(rgba(${ACCENT_RGB}, 0.9), rgba(${ACCENT_RGB}, 0.9));
  }

  .folio {
    font-family: var(--font-display), Georgia, serif;
    font-size: 9pt;
    letter-spacing: 0.1em;
    color: rgba(17,17,17,0.45);
  }

  .note {
    font-family: var(--font-sans), system-ui, sans-serif;
    font-size: 8.6pt;
    line-height: 1.5;
    color: rgba(17,17,17,0.62);
    margin: 0;
  }

  .caption {
    font-family: var(--font-sans), system-ui, sans-serif;
    font-size: 8pt;
    line-height: 1.45;
    color: rgba(17,17,17,0.55);
    margin: 3mm 0 0;
    max-width: 165mm;
  }

  .numeral {
    font-family: var(--font-display), Georgia, serif;
    font-size: 9pt;
    width: 6.5mm;
    height: 6.5mm;
    flex: 0 0 auto;
    border: 0.3mm solid rgba(17,17,17,0.35);
    border-radius: 50%;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    color: rgba(17,17,17,0.75);
  }

  /* The site's plate lean, held at a fixed angle (no hover state on paper).
     Chromium carries the 3D transform through to the PDF as real geometry —
     the top edge foreshortens — so the drawings sit back on the page the way
     they do on screen. Pitched a little steeper than the site's 3deg and given
     a cast shadow, because at screen angle the lean reads as a printing error
     rather than a deliberate one. */
  .print-tilt {
    transform: perspective(1500px) rotateX(4.5deg);
    transform-style: preserve-3d;
    box-shadow:
      0 1mm 1mm rgba(17, 17, 17, 0.04),
      0 7mm 14mm -5mm rgba(17, 17, 17, 0.34);
  }

  /* Keep every sheet whole. */
  .sheet, .plan-frame, figure, table, ul, ol, dl {
    break-inside: avoid;
  }
`;
