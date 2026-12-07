"use client";

import { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Search, X } from "lucide-react";
import { groups, menu, type Group, type Item } from "@/lib/menu";
import { VegMark } from "./brand";
import { Dish, type DishKind } from "./dish";

const DEV = process.env.NODE_ENV === "development";
type Filter = "All" | Group;

const groupDish: Record<Group, DishKind> = {
  Indian: "thali",
  Chinese: "noodles",
  Momos: "momos",
  Rolls: "roll",
  Parathas: "paratha",
  Drinks: "lassi",
};
const sectionDish: Record<string, DishKind> = { "fried-rice": "rice", "chinese-snacks": "potato", "rice-combos": "rice" };

function Price({ item, halfFull }: { item: Item; halfFull?: boolean }) {
  if (item.mrp) return <span className="font-semibold text-burgundy">MRP</span>;
  if (halfFull) {
    return (
      <span className="grid grid-cols-2 gap-3 text-right font-semibold tabular-nums text-burgundy">
        <span className={`w-11 ${item.half ? "" : "text-cocoa/30"}`}>{item.half ? `₹${item.half}` : "—"}</span>
        <span className="w-11">₹{item.full ?? item.price}</span>
      </span>
    );
  }
  return <span className="font-semibold tabular-nums text-burgundy">₹{item.price ?? item.full}</span>;
}

// Handwritten margin notes, like Mom scribbled on her own menu. Feelings, not facts.
const momNote: Record<string, string> = {
  thali: "Ghar jaisa khana.",
  momos: "Share karo, beta!",
  parathas: "Garam garam, seedha tawa se.",
  drinks: "Paani bhi peete raho!",
};

export function MenuBrowser() {
  const params = useSearchParams();
  const router = useRouter();
  const initial = (groups as readonly string[]).includes(params.get("c") ?? "") ? (params.get("c") as Group) : "All";
  const [filter, setFilter] = useState<Filter>(initial);
  const [q, setQ] = useState("");

  const choose = (f: Filter) => {
    setFilter(f);
    router.replace(f === "All" ? "/menu" : `/menu?c=${f}`, { scroll: false });
  };

  const sections = useMemo(() => {
    const term = q.trim().toLowerCase();
    return menu
      .filter((s) => filter === "All" || s.group === filter)
      .map((s) => ({
        ...s,
        items: term ? s.items.filter((i) => `${i.name} ${i.desc ?? ""} ${s.title}`.toLowerCase().includes(term)) : s.items,
      }))
      .filter((s) => s.items.length);
  }, [filter, q]);

  return (
    <>
      <div className="sticky top-[68px] z-30 px-3 py-3">
        <div className="glass mx-auto flex max-w-[1100px] flex-col gap-2 rounded-[1.75rem] p-2 md:flex-row md:items-center md:rounded-full">
          <div className="no-scrollbar flex gap-1 overflow-x-auto" role="tablist" aria-label="Menu categories">
            {(["All", ...groups] as Filter[]).map((g) => (
              <button
                key={g}
                role="tab"
                aria-selected={filter === g}
                onClick={() => choose(g)}
                className={`relative shrink-0 rounded-full px-4 py-2.5 text-sm font-medium transition-colors ${filter === g ? "text-cream" : "text-cocoa hover:text-burgundy"}`}
              >
                {filter === g && <motion.span layoutId="menu-pill" className="absolute inset-0 rounded-full bg-burgundy" transition={{ type: "spring", bounce: 0.15, duration: 0.5 }} />}
                <span className="relative">{g}</span>
              </button>
            ))}
          </div>
          <label className="flex flex-1 items-center gap-2 rounded-full bg-white/70 px-4 py-2.5 ring-1 ring-white md:ml-auto md:max-w-xs">
            <Search className="h-4 w-4 text-cocoa/60" aria-hidden />
            <span className="sr-only">Search the menu</span>
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search paneer, momos, lassi…"
              className="w-full bg-transparent text-sm text-espresso placeholder:text-cocoa/50 focus:outline-none"
            />
            {q && (
              <button onClick={() => setQ("")} aria-label="Clear search" className="text-cocoa/60 hover:text-burgundy">
                <X className="h-4 w-4" />
              </button>
            )}
          </label>
        </div>
      </div>

      <div className="mx-auto max-w-[1280px] px-5 pb-28 pt-10 md:px-8">
        {sections.length === 0 && (
          <p className="py-24 text-center">
            <span lang="hi-Latn" className="hand block text-[2rem] text-burgundy">Yeh nahi hai, beta.</span>
            <span className="display mt-2 block text-3xl">Nothing matches &ldquo;{q}&rdquo;</span>
            <span className="mt-3 block text-sm text-cocoa">Kuch aur try karo? Momos, paratha, lassi…</span>
          </p>
        )}

        <div className={sections.length > 1 ? "columns-1 gap-6 lg:columns-2" : "mx-auto max-w-2xl"}>
          <AnimatePresence mode="popLayout">
            {sections.map((s) => (
              <motion.section
                key={s.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="notebook relative mb-6 break-inside-avoid overflow-hidden rounded-[2rem] ring-1 ring-espresso/[0.06] shadow-[0_30px_60px_-44px_rgba(36,21,16,.5)] p-6 md:p-8"
                aria-labelledby={s.id}
              >
                <Dish kind={sectionDish[s.id] ?? groupDish[s.group]} className="pointer-events-none absolute -right-10 -top-10 w-36 opacity-90" />
                <header className="relative mb-6 pr-24">
                  <p className="eyebrow text-saffron-deep">{s.group}</p>
                  <h2 id={s.id} className="display mt-3 text-[2rem] text-espresso">
                    {s.title}
                  </h2>
                  {s.note && <p className="mt-1 text-sm text-cocoa/80">{s.note}</p>}
                  {momNote[s.id] && (
                    <p lang="hi-Latn" className="hand mt-2 -rotate-1 text-[1.35rem] text-burgundy">
                      {momNote[s.id]}
                    </p>
                  )}
                </header>
                {s.halfFull && (
                  <p className="mb-2 flex justify-end gap-3 text-[0.65rem] font-semibold uppercase tracking-[0.15em] text-cocoa/60">
                    <span className="w-11 text-right">Half</span>
                    <span className="w-11 text-right">Full</span>
                  </p>
                )}
                <ul className="space-y-3.5">
                  {s.items.map((i) => (
                    <li key={i.name}>
                      <div className="flex items-baseline gap-3">
                        <VegMark className="translate-y-[2px] self-start" />
                        <span className="text-[0.98rem] font-medium text-espresso">
                          {i.name}
                          {i.signature && <span className="ml-2 rounded-full bg-saffron-soft px-2 py-0.5 align-middle text-[0.6rem] font-semibold uppercase tracking-wider text-burgundy">Our pick</span>}
                          {DEV && i.check && (
                            <span title="Price hard to read on the board photo — confirm" className="ml-2 align-middle text-[0.6rem] text-[#c0561c]">
                              [confirm]
                            </span>
                          )}
                        </span>
                        <span className="flex-1 translate-y-[-0.3em] border-b border-dotted border-cocoa/25" aria-hidden />
                        <Price item={i} halfFull={s.halfFull} />
                      </div>
                      {i.desc && <p className="ml-[1.65rem] mt-0.5 text-sm text-cocoa/70">{i.desc}</p>}
                    </li>
                  ))}
                </ul>
              </motion.section>
            ))}
          </AnimatePresence>
        </div>

        <p className="mt-10 text-center text-xs leading-relaxed text-cocoa/70">
          100% vegetarian · Prices in ₹ as listed at the café and may change · Packing charges ₹5–10 extra on takeaway
        </p>
      </div>
    </>
  );
}
