export const dynamic = "force-static";

/**
 * Static health probe. This deliberately has no database or runtime imports:
 * the design-preview deployment is fully static apart from this tiny JSON
 * endpoint, which keeps local preview health checks working.
 */
export function GET() {
  return Response.json({ ok: true, mode: "preview" });
}
