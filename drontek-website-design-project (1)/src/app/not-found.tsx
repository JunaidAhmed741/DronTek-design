import Link from "next/link";
import { LogoMark } from "@/components/Logo";

export default function NotFound() {
  return (
    <section className="relative overflow-hidden bg-ink-950 py-32 text-center text-white">
      <div className="bg-grid absolute inset-0 opacity-40" />
      <div className="wrap relative">
        <div className="floaty mx-auto w-fit text-white"><LogoMark size={88} spin /></div>
        <p className="eyebrow mt-8 justify-center">Error 404</p>
        <h1 className="h-display mt-3 text-6xl sm:text-8xl">Off course</h1>
        <p className="mx-auto mt-4 max-w-md text-steel-300">The page you are looking for has left the airspace. Let&apos;s get you back on route.</p>
        <Link href="/" className="btn btn-primary mt-8">Return home</Link>
      </div>
    </section>
  );
}
