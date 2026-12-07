import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHead } from "@/components/page-head";
import { Reveal } from "@/components/reveal";
import { Dish, type DishKind } from "@/components/dish";

export const metadata: Metadata = {
  title: "Our Story",
  description: "Mom's Kitchen is a little taste of home on the LPU campus: 100% vegetarian meals made with love.",
};

// Founding details (year, founders, how it started) aren't known yet — add them once the café shares them.
const chapters: { script: string; title: string; body: string; dish: DishKind }[] = [
  {
    script: "the feeling",
    title: "A little taste of home",
    body: "Hostel life is a lot of things. Home-cooked usually isn't one of them. A thali with dal makhani and three butter rotis won't fix a bad exam, but it helps more than you'd expect.",
    dish: "thali",
  },
  {
    script: "the food",
    title: "Vegetarian, never boring",
    body: "Amritsari chole, paneer lababdar, kurkure momos, Singapoori noodles, aloo paratha. Indian, Chinese, momos and parathas on one menu, and every plate on it is vegetarian.",
    dish: "momos",
  },
  {
    script: "the campus",
    title: "Your corner of Unimall",
    body: "Mom's Kitchen sits in Unimall, in the middle of the LPU campus. Come by for lunch or dinner, or order to your hostel till 11 PM.",
    dish: "noodles",
  },
];

export default function StoryPage() {
  return (
    <>
      <PageHead script="our story" title={<>More than a café. <em className="text-burgundy">It&rsquo;s a feeling.</em></>} />

      <section className="pb-24">
        <div className="mx-auto max-w-[1100px] space-y-24 px-5 md:space-y-32 md:px-8">
          {chapters.map((c, i) => (
            <div key={c.title} className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
              <Reveal className={i % 2 ? "md:order-2" : ""}>
                <div className="relative mx-auto max-w-sm">
                  <Dish kind={c.dish} label={c.title} className="relative w-full" />
                </div>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="eyebrow text-saffron-deep">{c.script}</p>
                <h2 className="display mt-4 text-[clamp(2.4rem,4.4vw,3.6rem)] text-espresso">{c.title}</h2>
                <p className="mt-5 max-w-md text-[1.05rem] leading-relaxed text-cocoa">{c.body}</p>
              </Reveal>
            </div>
          ))}
        </div>
      </section>

      <section className="px-5 pb-28 md:px-8">
        <Reveal className="relative mx-auto max-w-[1100px] overflow-clip rounded-[2.5rem] bg-gradient-to-br from-burgundy to-burgundy-deep px-6 py-20 text-center text-cream md:py-28">
          <div aria-hidden className="aura left-1/2 top-0 h-[22rem] w-[36rem] -translate-x-1/2 bg-saffron/25" />
          <p className="eyebrow relative text-saffron-soft">the philosophy</p>
          <p className="display relative mt-5 text-[clamp(3rem,8vw,6.5rem)]">Meals made with love.</p>
          <p className="relative mx-auto mt-6 max-w-md text-cream/75">It has always been the tagline. It&rsquo;s also how the food is made.</p>
          <Link href="/menu" className="group relative mt-10 inline-flex items-center gap-2.5 rounded-full bg-saffron px-8 py-4 text-sm font-semibold text-espresso">
            See what&rsquo;s cooking <ArrowRight className="h-4 w-4" />
          </Link>
        </Reveal>
      </section>
    </>
  );
}
