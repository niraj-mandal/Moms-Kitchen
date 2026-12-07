import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Dish } from "@/components/dish";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[80dvh] max-w-xl flex-col items-center justify-center px-5 pb-20 pt-36 text-center">
      <Dish kind="thali" className="w-48 opacity-90" />
      <p lang="hi-Latn" className="hand mt-8 text-[2.2rem] text-burgundy">
        Kahan kho gaye?
      </p>
      <h1 className="display mt-2 text-[clamp(2.6rem,6vw,4rem)] text-espresso">This page isn&rsquo;t on the menu.</h1>
      <p className="mt-4 text-cocoa">Chalo, come back to the food.</p>
      <Link href="/menu" className="mt-8 inline-flex items-center gap-2.5 rounded-full bg-burgundy px-7 py-4 text-sm font-semibold text-cream">
        See the menu <ArrowRight className="h-4 w-4" />
      </Link>
    </section>
  );
}
