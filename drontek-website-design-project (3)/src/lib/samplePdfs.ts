type SampleId = "catalogue" | "report" | "brochure";

const cache = new Map<SampleId, string>();

/**
 * Built-in sample PDFs for the Vercel-hosted design preview.
 *
 * They remove the dependency on /public PDF files for the placeholder content,
 * which makes the flip-book work reliably on static deployments. Once the real
 * PDFs are available, just switch `src` back to a normal /pdf/... URL and this
 * helper is bypassed.
 */
export async function getSamplePdfUrl(src: string): Promise<string | null> {
  const id = src.startsWith("sample:") ? (src.slice(7) as SampleId) : null;
  if (!id || !["catalogue", "report", "brochure"].includes(id)) return null;
  const hit = cache.get(id);
  if (hit) return hit;
  const { PDFDocument, StandardFonts, rgb } = await import("pdf-lib");
  const pdf = await PDFDocument.create();
  const bold = await pdf.embedFont(StandardFonts.HelveticaBold);
  const reg = await pdf.embedFont(StandardFonts.Helvetica);
  const W = 595;
  const H = 842;
  const NAVY = rgb(0.04, 0.07, 0.12);
  const INK = rgb(0.08, 0.11, 0.18);
  const ORANGE = rgb(0.95, 0.42, 0.13);
  const PAPER = rgb(0.97, 0.97, 0.96);
  const STEEL = rgb(0.42, 0.48, 0.56);
  const WHITE = rgb(1, 1, 1);

  const titles: Record<SampleId, { lines: string[]; subtitle: string; pages: number }> = {
    catalogue: {
      lines: ["2026 Archive", "Official Catalogue"],
      subtitle: "Sample placeholder – replace with the full BSDA / DronTek catalogue PDF",
      pages: 20,
    },
    report: {
      lines: ["2026 Edition", "Post-Show Report"],
      subtitle: "Sample placeholder – replace with the real post-show report PDF",
      pages: 8,
    },
    brochure: {
      lines: ["2028 Edition", "Exhibitor Brochure"],
      subtitle: "Sample placeholder – replace with the final DronTek 2028 brochure PDF",
      pages: 10,
    },
  };
  const meta = titles[id];
  const sections = ["Welcome", "Highlights", "Programme", "Directory", "National Pavilions", "Conference", "Live Demos", "Partners"];
  const companies = ["Aerostrat Systems", "Black Sea Robotics", "Carpathian UAV", "Danube Dynamics", "Falcon Optronics", "Helios Aerospace", "Lynx Counter-UAS", "Sentinel C2", "Vector Payloads", "Zenith SATCOM"];

  const grid = (page: import("pdf-lib").PDFPage, step = 28, alpha = 0.06) => {
    for (let x = 0; x <= W; x += step) page.drawLine({ start: { x, y: 0 }, end: { x, y: H }, thickness: 0.5, color: WHITE, opacity: alpha });
    for (let y = 0; y <= H; y += step) page.drawLine({ start: { x: 0, y }, end: { x: W, y }, thickness: 0.5, color: WHITE, opacity: alpha });
  };
  const drone = (page: import("pdf-lib").PDFPage, cx: number, cy: number, s: number, color = WHITE) => {
    const d = s * 0.72;
    for (const [dx, dy] of [[-d, d], [d, d], [-d, -d], [d, -d]]) {
      page.drawLine({ start: { x: cx, y: cy }, end: { x: cx + dx, y: cy + dy }, thickness: 4, color, opacity: 0.9 });
      page.drawCircle({ x: cx + dx, y: cy + dy, size: s * 0.42, borderColor: color, borderWidth: 2.5, opacity: 0, borderOpacity: 0.9 });
    }
    page.drawRectangle({ x: cx - s * 0.18, y: cy - s * 0.18, width: s * 0.36, height: s * 0.36, color: ORANGE });
  };

  // cover
  {
    const p = pdf.addPage([W, H]);
    p.drawRectangle({ x: 0, y: 0, width: W, height: H, color: NAVY });
    grid(p);
    drone(p, W / 2, 520, 74);
    p.drawRectangle({ x: 46, y: 331, width: 62, height: 5, color: ORANGE });
    p.drawText("DRONTEK ROMANIA", { x: 46, y: 301, size: 14, font: bold, color: ORANGE });
    meta.lines.forEach((line, i) => {
      p.drawText(line, { x: 46, y: 248 - i * 46, size: 40, font: bold, color: WHITE });
    });
    p.drawText(meta.subtitle, { x: 46, y: 150, size: 12, font: reg, color: rgb(0.75, 0.79, 0.84) });
    p.drawText("Bucharest · International UAS, Counter-UAS & Aerospace Exhibition", { x: 46, y: 44, size: 10, font: reg, color: rgb(0.75, 0.79, 0.84) });
  }

  for (let n = 2; n <= meta.pages; n++) {
    const p = pdf.addPage([W, H]);
    const divider = n % 5 === 0;
    if (divider) {
      p.drawRectangle({ x: 0, y: 0, width: W, height: H, color: NAVY });
      grid(p);
      p.drawText(String(n - 1).padStart(2, "0"), { x: 46, y: 642, size: 120, font: bold, color: ORANGE });
      p.drawText(sections[(n - 2) % sections.length], { x: 46, y: 580, size: 29, font: bold, color: WHITE });
      p.drawText("Section divider", { x: 46, y: 555, size: 12, font: reg, color: rgb(0.75, 0.79, 0.84) });
      drone(p, 438, 214, 46);
      continue;
    }
    p.drawRectangle({ x: 0, y: 0, width: W, height: H, color: PAPER });
    p.drawRectangle({ x: 0, y: H - 56, width: W, height: 56, color: NAVY });
    p.drawRectangle({ x: 0, y: H - 60, width: W, height: 4, color: ORANGE });
    p.drawText("DRONTEK ROMANIA", { x: 40, y: H - 35, size: 11, font: bold, color: WHITE });
    p.drawText(id === "report" ? "POST-SHOW REPORT" : id === "brochure" ? "EXHIBITOR BROCHURE" : "OFFICIAL CATALOGUE", { x: W - 188, y: H - 35, size: 9, font: reg, color: rgb(0.75, 0.79, 0.84) });
    p.drawText(sections[(n - 2) % sections.length], { x: 40, y: H - 108, size: 27, font: bold, color: INK });
    p.drawRectangle({ x: 40, y: H - 122, width: 48, height: 4, color: ORANGE });

    if (id === "report") {
      const stats = [["650+", "Exhibiting companies"], ["36", "Countries"], ["30,000", "Visitors"], ["100+", "UAS / C-UAS brands"]] as const;
      stats.forEach(([v, l], i) => {
        const x = 40 + (i % 2) * 260;
        const y = H - 232 - Math.floor(i / 2) * 112;
        p.drawRectangle({ x, y, width: 240, height: 92, color: WHITE, borderColor: rgb(0.88, 0.89, 0.91), borderWidth: 1 });
        p.drawText(v, { x: x + 18, y: y + 40, size: 31, font: bold, color: ORANGE });
        p.drawText(l, { x: x + 18, y: y + 18, size: 11, font: reg, color: STEEL });
      });
      p.drawRectangle({ x: 40, y: 250, width: W - 80, height: 150, color: INK });
      grid(p, 20, 0.08);
      for (let i = 0; i < 12; i++) p.drawRectangle({ x: 70 + i * 40, y: 270, width: 24, height: 20 + ((i * 37 + n * 11) % 92), color: ORANGE, opacity: 0.85 });
      p.drawText("Placeholder chart – visitors per day", { x: 40, y: 232, size: 9, font: reg, color: STEEL });
    } else {
      p.drawRectangle({ x: 40, y: H - 360, width: W - 80, height: 200, color: INK });
      grid(p, 20, 0.08);
      drone(p, W / 2, H - 260, 36);
      p.drawText("Placeholder photography", { x: 48, y: H - 352, size: 8, font: reg, color: rgb(0.75, 0.79, 0.84) });
      let y = H - 394;
      p.drawText("EXHIBITOR", { x: 40, y, size: 9, font: bold, color: STEEL });
      p.drawText("COUNTRY", { x: 318, y, size: 9, font: bold, color: STEEL });
      p.drawText("STAND", { x: 500, y, size: 9, font: bold, color: STEEL });
      y -= 10;
      for (let i = 0; i < 12; i++) {
        y -= 24;
        p.drawLine({ start: { x: 40, y: y + 16 }, end: { x: W - 40, y: y + 16 }, thickness: 0.5, color: rgb(0.85, 0.86, 0.88) });
        p.drawText(companies[(n * 3 + i) % companies.length], { x: 40, y, size: 11, font: bold, color: INK });
        p.drawText(["Romania", "Germany", "France", "Türkiye", "United States"][i % 5], { x: 318, y, size: 11, font: reg, color: STEEL });
        p.drawText(`${"ABCDE"[(n + i) % 5]}${100 + ((n * 41 + i * 67) % 900)}`, { x: 500, y, size: 11, font: reg, color: ORANGE });
      }
    }
    p.drawText(`${n}`, { x: n % 2 ? W - 56 : 40, y: 28, size: 10, font: bold, color: STEEL });
    p.drawText("drontek.ro", { x: n % 2 ? 40 : W - 100, y: 28, size: 10, font: reg, color: STEEL });
  }

  const bytes = await pdf.save();
  const buffer = new Uint8Array(bytes).buffer;
  const url = URL.createObjectURL(new Blob([buffer], { type: "application/pdf" }));
  cache.set(id, url);
  return url;
}
