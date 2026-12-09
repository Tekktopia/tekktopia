import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import PRODUCTS from "@/lib/products";

/** Home page: short cards for Tekktopia's own products, each linking to its site (or, before its
 * site is up, to its entry on /products). */
export default function ProductsSection() {
  return (
    <section className="bg-background px-4 py-24 text-foreground sm:px-6">
      <div className="mx-auto max-w-6xl">
        <p className="mb-4 font-mono text-xs uppercase tracking-[0.26em] text-orange">Our products</p>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-display text-3xl font-black tracking-tight sm:text-5xl">Software we build and run</h2>
          <Link href="/products" className="text-sm font-semibold text-orange hover:underline">
            See all products →
          </Link>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {PRODUCTS.map(p => {
            const live = p.live !== false;
            return (
            <a
              key={p.name}
              href={live ? p.url : `/products#${p.slug}`}
              {...(live ? { target: "_blank", rel: "noopener" } : {})}
              className="group flex flex-col rounded-2xl border border-border bg-white/70 p-6 transition hover:border-orange dark:border-white/10 dark:bg-white/[0.03]"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500 dark:text-white/50">{p.category}</p>
              <h3 className="mt-2 flex items-center justify-between font-display text-2xl font-bold">
                {p.name}
                <ArrowUpRight className="h-5 w-5 opacity-50 transition group-hover:rotate-45 group-hover:text-orange group-hover:opacity-100" />
              </h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600 dark:text-white/60">{p.summary}</p>
              <p className="mt-5 text-sm font-semibold text-orange">{live ? p.domain : "Request a demo"}</p>
            </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
