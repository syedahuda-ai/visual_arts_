import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function NotFound() {
  return (
    <section className="shell flex min-h-[100svh] flex-col justify-center py-32">
      <p className="mono text-lime">Error 404 / Off the index</p>
      <h1 className="display mt-6 max-w-[16ch] text-[clamp(3rem,10vw,9rem)]">
        This page is not in the archive.
      </h1>
      <p className="mt-6 max-w-md text-[0.95rem] leading-relaxed text-paper/60">
        The page you were looking for may have been moved, archived or never existed. The
        collection, however, is still here.
      </p>
      <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:gap-4">
        <Link href="/collections" className="btn btn-solid group">
          Explore collections
          <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={1.6} />
        </Link>
        <Link href="/" className="btn">
          Return home
        </Link>
      </div>
    </section>
  );
}
