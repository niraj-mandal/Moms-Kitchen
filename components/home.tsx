import Link from "next/link";
import { ArrowRight, ArrowUpRight, Clock, MapPin, Phone } from "lucide-react";
import { Reveal } from "./reveal";
import { Dish } from "./dish";
import { PriceStamp } from "./brand";
import { groups } from "@/lib/menu";
import { pick } from "@/lib/showcase";
import { site } from "@/lib/site";

const wrap = "mx-auto max-w-[1280px] px-5 md:px-8";

function Heading({ script, title, center = false }: { script?: string; title: React.ReactNode; center?: boolean }) {
  return (
    <div className={center ? "text-center" : ""}>
      {script && <p className="eyebrow mb-4 text-saffron-deep">{script}</p>}
      <h2 className="display text-[clamp(2.6rem,5vw,4.4rem)] text-espresso">{title}</h2>
    </div>
  );
}

/* ── Ribbon (from the brief: a narrow uppercase line, not a feature grid) ─ */
const ribbon = ["100% vegetarian", "Indian", "Chinese", "Momos & rolls", `Hostel delivery till ${site.deliveryUntil}`, "Meals made with love"];

export function Promises() {
  return (
    <section className={`${wrap} relative z-10`}>
      <p className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 border-y border-espresso/10 py-5 text-center text-[0.68rem] font-semibold uppercase tracking-[0.28em] text-cocoa">
        {ribbon.map((r, n) => (
          <span key={r} className="inline-flex items-center gap-4">
            {n > 0 && <span aria-hidden className="text-gold">✦</span>}
            {r}
          </span>
        ))}
      </p>
    </section>
  );
}

/* ── Campus favourites (big cards, plate breaking the top) ─ */
const favourites = [{ name: "Premium Thali" }, { name: "Steam Veg Momos" }, { name: "Veg Hakka Noodles" }];

export function Favourites() {
  return (
    <section className="relative overflow-clip py-24 md:py-32">
      <div className={`${wrap} flex flex-wrap items-end justify-between gap-6`}>
        <Reveal>
          <Heading script="most loved" title="Campus favourites" />
        </Reveal>
        <Reveal delay={0.1}>
          <p className="max-w-xs text-cocoa">A few of our picks from the menu, from the thali to the momos.</p>
        </Reveal>
      </div>

      <ul className={`${wrap} no-scrollbar mt-6 flex snap-x snap-mandatory scroll-px-5 gap-5 overflow-x-auto pb-4 pt-36 md:grid md:grid-cols-3 md:gap-7 md:overflow-visible`}>
        {favourites.map((f, n) => {
          const d = pick(f.name);
          return (
            <Reveal as="li" key={f.name} delay={n * 0.1} className="relative w-[82%] shrink-0 snap-start md:w-auto">
              <Link href={`/menu?c=${d.group}`} className="group relative flex h-full flex-col rounded-[2.25rem] bg-paper ring-1 ring-espresso/[0.06] shadow-[0_30px_60px_-44px_rgba(36,21,16,.5)] px-7 pb-7 pt-44 text-espresso">
                <Dish kind={d.dish} label={d.name} className="absolute -top-32 left-1/2 w-[17rem] -translate-x-1/2 transition-transform duration-700 ease-[var(--ease-soft)] group-hover:-translate-y-2 group-hover:scale-[1.03] md:w-[19rem]" />
                <PriceStamp price={d.from} className="absolute -top-4 right-5" />
                <span className="eyebrow text-saffron-deep">{d.section}</span>
                <span className="display mt-3 text-[2.3rem]">{d.name}</span>
                <span className="mt-3 text-sm leading-relaxed text-cocoa">{d.blurb}</span>
                <span className="hand mt-4 flex-1 -rotate-1 text-[1.3rem] text-cocoa">
                  <span className="text-burgundy">Mom&rsquo;s tip:</span> {d.tip}
                </span>
                <span className="mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-espresso px-5 py-2.5 text-sm font-semibold text-cream transition-colors group-hover:bg-burgundy">
                  See on menu <ArrowRight className="h-4 w-4" />
                </span>
              </Link>
            </Reveal>
          );
        })}
      </ul>
    </section>
  );
}

/* ── Story band ─────────────────────────────────────────── */
export function StoryBand() {
  return (
    <section className="relative overflow-clip bg-paper py-24 md:py-32">
      <div className={`${wrap} grid items-center gap-14 lg:grid-cols-12`}>
        <Reveal className="relative order-2 mx-auto w-full max-w-md lg:order-1 lg:col-span-5">
          <Dish kind="paratha" className="relative w-[78%]" />
          <Dish kind="lassi" className="absolute -bottom-6 right-0 w-[48%]" />
        </Reveal>
        <Reveal className="order-1 lg:order-2 lg:col-span-6 lg:col-start-7" delay={0.1}>
          <p className="eyebrow text-saffron-deep">our story</p>
          <h2 className="display mt-4 text-[clamp(2.4rem,4.6vw,4rem)] text-espresso">
            Some places serve food. <em className="text-burgundy">Others make you feel at home.</em>
          </h2>
          <p className="mt-6 max-w-lg text-[1.05rem] leading-relaxed text-cocoa">
            Hostel life is a lot of things. Home-cooked usually isn&rsquo;t one of them. Mom&rsquo;s Kitchen is a vegetarian
            café at Unimall serving thalis, combos, parathas and Chinese, with the tagline it has always had: meals made with love.
          </p>
          <Link href="/story" className="group mt-8 inline-flex items-center gap-2 font-semibold text-burgundy">
            Read our story <ArrowRight className="h-4 w-4" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

/* ── Menu picks (compact cards) ─────────────────────────── */
const menuPicks = ["Aloo Paratha", "Paneer Tikka Roll", "Honey Chilli Potato", "Mix Veg Fried Rice", "Masala Lassi", "Premium Thali"];

export function MenuPicks() {
  return (
    <section className="relative overflow-clip py-24 md:py-32">
      <div className={`${wrap} relative`}>
        <Reveal>
          <Heading center title="Explore the menu" />
        </Reveal>

        <Reveal delay={0.1}>
          <ul className="mt-10 flex flex-wrap justify-center gap-2">
            {groups.map((g) => (
              <li key={g}>
                <Link href={`/menu?c=${g}`} className="block rounded-full bg-paper px-5 py-2.5 text-sm font-medium text-cocoa ring-1 ring-espresso/10 transition-colors hover:bg-burgundy hover:text-cream">
                  {g}
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>

        <ul className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {menuPicks.map((name, n) => {
            const d = pick(name);
            return (
              <Reveal as="li" key={name} delay={(n % 3) * 0.08}>
                <Link href={`/menu?c=${d.group}`} className="group flex items-center gap-4 rounded-[1.75rem] bg-paper ring-1 ring-espresso/[0.06] shadow-[0_30px_60px_-44px_rgba(36,21,16,.5)] p-4 pr-5 transition-transform duration-500 hover:-translate-y-1">
                  <Dish kind={d.dish} className="h-24 w-24 shrink-0 transition-transform duration-700 group-hover:scale-105" />
                  <span className="min-w-0 flex-1">
                    <span className="display block text-xl text-espresso">{d.name}</span>
                    <span className="mt-1 line-clamp-2 block text-xs leading-relaxed text-cocoa/80">{d.blurb}</span>
                    <span className="mt-2 block text-sm font-semibold text-burgundy">{d.price}</span>
                  </span>
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white/70 text-burgundy ring-1 ring-white transition-colors group-hover:bg-burgundy group-hover:text-cream">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </ul>

        <div className="mt-12 text-center">
          <Link href="/menu" className="group inline-flex items-center gap-2.5 rounded-full bg-burgundy px-8 py-4 text-sm font-semibold text-cream transition-transform hover:-translate-y-0.5">
            View the full menu <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ── Hostel delivery (flat brand burgundy, ruled list like a menu board) ─ */
export function Delivery() {
  const ways = [
    { title: `${site.deliveryApp} app`, body: "Order to your hostel" },
    { title: site.platforms.join(" & "), body: "Find us on both" },
    { title: `Call ${site.phoneDisplay}`, body: "Orders by phone", href: site.phoneHref },
  ];
  return (
    <section className={wrap}>
      <div className="grid items-center gap-12 overflow-clip rounded-[2.5rem] bg-burgundy px-7 py-14 text-cream md:px-14 md:py-20 lg:grid-cols-2">
        <Reveal>
          <p className="eyebrow text-saffron-soft">Late night cravings?</p>
          <h2 className="display mt-4 text-[clamp(2.8rem,6vw,5rem)]">
            Hostel delivery till <em className="whitespace-nowrap text-saffron-soft">{site.deliveryUntil}.</em>
          </h2>
          <p className="mt-5 max-w-md text-cream/75">The same menu, delivered to your hostel. Order on an app, or just call.</p>
          <p lang="hi-Latn" className="hand mt-6 text-[1.7rem] text-saffron-soft">Hostel mein ho? Hum bhej dete hain.</p>
          <ul className="mt-6 max-w-lg border-t border-cream/15">
            {ways.map(({ title, body, href }) => {
              const row = (
                <>
                  <span className="font-semibold">{title}</span>
                  <span className="flex items-center gap-2 text-sm text-cream/60">
                    {body}
                    {href && <ArrowUpRight className="h-4 w-4" />}
                  </span>
                </>
              );
              return (
                <li key={title} className="border-b border-cream/15">
                  {href ? (
                    <a href={href} className="flex items-center justify-between gap-4 py-4 transition-colors hover:text-saffron-soft">
                      {row}
                    </a>
                  ) : (
                    <div className="flex items-center justify-between gap-4 py-4">{row}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </Reveal>
        <Reveal delay={0.1} className="relative mx-auto w-full max-w-md lg:max-w-lg">
          <Dish kind="noodles" className="w-full" />
        </Reveal>
      </div>
    </section>
  );
}

/* ── Visit ──────────────────────────────────────────────── */
export function Visit() {
  return (
    <section className="relative overflow-clip py-24 md:py-32">
      <div className={`${wrap} relative`}>
        <Reveal>
          <div className="grid overflow-hidden rounded-[2.5rem] bg-paper ring-1 ring-espresso/[0.06] shadow-[0_30px_60px_-44px_rgba(36,21,16,.5)] lg:grid-cols-2">
            <div className="p-8 md:p-12">
              <Heading title="Find us easily" />
              <ul className="mt-8 space-y-5">
                <li className="flex gap-4">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-burgundy" />
                  <span className="text-cocoa">
                    {site.addressLine}, {site.campus}, {site.city}
                  </span>
                </li>
                <li className="flex gap-4">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-burgundy" />
                  <span className="text-cocoa">
                    {site.servicesNote} · hostel delivery till {site.deliveryUntil}
                  </span>
                </li>
                <li className="flex gap-4">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-burgundy" />
                  <a href={site.phoneHref} className="text-cocoa hover:text-burgundy">
                    {site.phoneDisplay}
                  </a>
                </li>
              </ul>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a href={site.mapsUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-burgundy px-6 py-3.5 text-sm font-semibold text-cream">
                  Get directions <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
            <iframe
              title="Map to Mom's Kitchen, Unimall, LPU"
              src="https://www.google.com/maps?q=Unimall+Lovely+Professional+University+Phagwara&output=embed"
              className="h-80 w-full sepia-[.35] lg:h-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
