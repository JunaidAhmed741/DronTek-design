// Generates placeholder PDFs used by the flip-book viewer.
// Replace the output files in /public/pdf with the real BSDA-derived catalogue / report PDFs.
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import { writeFile, mkdir } from "node:fs/promises";

const W = 595;
const H = 842;
const NAVY = rgb(0.04, 0.07, 0.12);
const INK = rgb(0.09, 0.12, 0.18);
const ORANGE = rgb(0.95, 0.42, 0.13);
const SLATE = rgb(0.4, 0.45, 0.52);
const PAPER = rgb(0.97, 0.97, 0.96);
const WHITE = rgb(1, 1, 1);

const companies = [
  "Aerostrat Systems", "Black Sea Robotics", "Carpathian UAV", "Danube Dynamics", "Eagle Optronics",
  "FalconEye Labs", "Gryphon Avionics", "Helios Aerospace", "Ion Shield Defence", "Jupiter Radar",
  "Kestrel Autonomy", "Lynx Counter-UAS", "Meridian Sensors", "Nimbus Aero", "Orion Tactical",
  "Polaris Datalink", "Quasar Photonics", "Raptor Mobility", "Sentinel C2", "Talon Propulsion",
  "Umbra Stealth", "Vector Payloads", "Wasp Micro-UAV", "Xenon Power", "Zenith SATCOM",
];
const countries = ["Romania", "Germany", "France", "Türkiye", "United States", "Italy", "Poland", "Israel", "United Kingdom", "South Korea"];
const sections = ["Welcome Message", "Show Highlights", "Floor Plan", "Exhibitor Directory", "Conference Programme", "Live Demonstrations", "Partners & Patrons", "Visitor Information"];

function grid(page, x, y, w, h, step = 24, color = rgb(1, 1, 1), opacity = 0.06) {
  for (let gx = x; gx <= x + w; gx += step) page.drawLine({ start: { x: gx, y }, end: { x: gx, y: y + h }, thickness: 0.5, color, opacity });
  for (let gy = y; gy <= y + h; gy += step) page.drawLine({ start: { x, y: gy }, end: { x: x + w, y: gy }, thickness: 0.5, color, opacity });
}

function rotor(page, cx, cy, r, color, opacity = 1) {
  page.drawCircle({ x: cx, y: cy, size: r, borderColor: color, borderWidth: 3, opacity: 0, borderOpacity: opacity });
  page.drawCircle({ x: cx, y: cy, size: r * 0.18, color, opacity });
}

function drone(page, cx, cy, s, color) {
  const d = s * 0.7;
  for (const [dx, dy] of [[-d, d], [d, d], [-d, -d], [d, -d]]) {
    page.drawLine({ start: { x: cx, y: cy }, end: { x: cx + dx, y: cy + dy }, thickness: 4, color, opacity: 0.9 });
    rotor(page, cx + dx, cy + dy, s * 0.42, color, 0.9);
  }
  page.drawCircle({ x: cx, y: cy, size: s * 0.3, color: ORANGE });
}

async function build({ file, title, subtitle, pages, kind }) {
  const pdf = await PDFDocument.create();
  pdf.setTitle(title);
  pdf.setAuthor("DronTek Romania");
  const bold = await pdf.embedFont(StandardFonts.HelveticaBold);
  const reg = await pdf.embedFont(StandardFonts.Helvetica);

  // Cover
  {
    const p = pdf.addPage([W, H]);
    p.drawRectangle({ x: 0, y: 0, width: W, height: H, color: NAVY });
    grid(p, 0, 0, W, H, 28);
    drone(p, W / 2, 520, 70, WHITE);
    p.drawRectangle({ x: 48, y: 330, width: 60, height: 5, color: ORANGE });
    p.drawText("DRONTEK ROMANIA", { x: 48, y: 300, size: 14, font: bold, color: ORANGE });
    const lines = title.split("\n");
    lines.forEach((l, i) => p.drawText(l, { x: 48, y: 250 - i * 46, size: 40, font: bold, color: WHITE }));
    p.drawText(subtitle, { x: 48, y: 250 - lines.length * 46 - 10, size: 13, font: reg, color: rgb(0.7, 0.75, 0.82) });
    p.drawText("Bucharest  |  International UAS, Counter-UAS & Aerospace Exhibition", { x: 48, y: 48, size: 10, font: reg, color: rgb(0.7, 0.75, 0.82) });
  }

  for (let n = 2; n <= pages; n++) {
    const p = pdf.addPage([W, H]);
    p.drawRectangle({ x: 0, y: 0, width: W, height: H, color: PAPER });
    const sec = sections[(n - 2) % sections.length];
    const dark = n % 7 === 0;
    if (dark) {
      p.drawRectangle({ x: 0, y: 0, width: W, height: H, color: NAVY });
      grid(p, 0, 0, W, H, 28);
      p.drawText(String(n - 1).padStart(2, "0"), { x: 48, y: 640, size: 120, font: bold, color: ORANGE });
      p.drawText(sec, { x: 48, y: 580, size: 30, font: bold, color: WHITE });
      p.drawText("Section divider", { x: 48, y: 555, size: 12, font: reg, color: rgb(0.7, 0.75, 0.82) });
      drone(p, 440, 220, 46, WHITE);
    } else {
      p.drawRectangle({ x: 0, y: H - 56, width: W, height: 56, color: NAVY });
      p.drawRectangle({ x: 0, y: H - 60, width: W, height: 4, color: ORANGE });
      p.drawText("DRONTEK ROMANIA", { x: 40, y: H - 35, size: 11, font: bold, color: WHITE });
      p.drawText(kind === "report" ? "POST-SHOW REPORT" : "OFFICIAL CATALOGUE", { x: W - 190, y: H - 35, size: 9, font: reg, color: rgb(0.7, 0.75, 0.82) });
      p.drawText(sec, { x: 40, y: H - 110, size: 28, font: bold, color: INK });
      p.drawRectangle({ x: 40, y: H - 124, width: 48, height: 4, color: ORANGE });

      if (kind === "report") {
        const stats = [["650+", "Exhibiting companies"], ["36", "Countries"], ["30,000", "Visitors"], ["100+", "UAS & C-UAS exhibitors"]];
        stats.forEach(([v, l], i) => {
          const x = 40 + (i % 2) * 260;
          const y = H - 230 - Math.floor(i / 2) * 110;
          p.drawRectangle({ x, y, width: 240, height: 92, color: WHITE, borderColor: rgb(0.88, 0.89, 0.91), borderWidth: 1 });
          p.drawText(v, { x: x + 18, y: y + 40, size: 32, font: bold, color: ORANGE });
          p.drawText(l, { x: x + 18, y: y + 18, size: 11, font: reg, color: SLATE });
        });
        p.drawRectangle({ x: 40, y: 250, width: W - 80, height: 150, color: INK });
        grid(p, 40, 250, W - 80, 150, 20);
        for (let i = 0; i < 12; i++) p.drawRectangle({ x: 70 + i * 40, y: 270, width: 24, height: 20 + ((i * 37 + n * 13) % 90), color: ORANGE, opacity: 0.85 });
        p.drawText("Placeholder chart - visitors per day", { x: 40, y: 232, size: 9, font: reg, color: SLATE });
      } else {
        // image block
        p.drawRectangle({ x: 40, y: H - 360, width: W - 80, height: 200, color: INK });
        grid(p, 40, H - 360, W - 80, 200, 20);
        drone(p, W / 2, H - 260, 36, WHITE);
        p.drawText("Placeholder photography", { x: 48, y: H - 352, size: 8, font: reg, color: rgb(0.7, 0.75, 0.82) });
        // listing
        let y = H - 395;
        p.drawText("EXHIBITOR", { x: 40, y, size: 9, font: bold, color: SLATE });
        p.drawText("COUNTRY", { x: 300, y, size: 9, font: bold, color: SLATE });
        p.drawText("STAND", { x: 500, y, size: 9, font: bold, color: SLATE });
        y -= 10;
        for (let i = 0; i < 14; i++) {
          y -= 24;
          const c = companies[(n * 3 + i) % companies.length];
          p.drawLine({ start: { x: 40, y: y + 16 }, end: { x: W - 40, y: y + 16 }, thickness: 0.5, color: rgb(0.85, 0.86, 0.88) });
          p.drawText(c, { x: 40, y, size: 11, font: bold, color: INK });
          p.drawText(countries[(n + i) % countries.length], { x: 300, y, size: 11, font: reg, color: SLATE });
          p.drawText(`${"ABCDE"[(n + i) % 5]}${100 + ((n * 41 + i * 67) % 900)}`, { x: 500, y, size: 11, font: reg, color: ORANGE });
        }
      }
      p.drawText(`${n}`, { x: n % 2 ? W - 56 : 40, y: 28, size: 10, font: bold, color: SLATE });
      p.drawText("drontek.ro", { x: n % 2 ? 40 : W - 100, y: 28, size: 10, font: reg, color: SLATE });
    }
  }
  await writeFile(file, await pdf.save());
  console.log("wrote", file, pages, "pages");
}

await mkdir("public/pdf", { recursive: true });
await build({ file: "public/pdf/drontek-2026-catalogue-sample.pdf", title: "2026 Archive\nOfficial Catalogue", subtitle: "Sample placeholder - replace with the full 500+ page BSDA 2026 catalogue PDF", pages: 32, kind: "catalogue" });
await build({ file: "public/pdf/drontek-2026-post-show-report-sample.pdf", title: "2026 Edition\nPost-Show Report", subtitle: "Sample placeholder - replace with the BSDA 2026 post-show report PDF", pages: 12, kind: "report" });
await build({ file: "public/pdf/drontek-2028-brochure-sample.pdf", title: "2028 Edition\nExhibitor Brochure", subtitle: "Sample placeholder - replace with the DronTek 2028 brochure PDF", pages: 10, kind: "catalogue" });
