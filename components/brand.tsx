import Link from "next/link";

export function Wordmark({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="group inline-flex items-center gap-3" aria-label="Mom's Kitchen — home">
      <span
        className={`grid h-11 w-11 place-items-center rounded-full ring-1 transition-colors duration-500 ${
          light ? "text-cream ring-cream/30 group-hover:bg-cream/10" : "text-burgundy ring-burgundy/25 group-hover:bg-burgundy/5"
        }`}
        aria-hidden
      >
        {/* shortcut: line-drawn stand-in for the café's chef-hat logo; swap in the real logo file when we get it */}
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" className="h-[22px] w-[22px]">
          <path d="M7 14.5a3.6 3.6 0 0 1-.6-7.1 4.2 4.2 0 0 1 7.6-2.1 3.9 3.9 0 0 1 5.4 3.5A3.2 3.2 0 0 1 17 14.5" />
          <path d="M7.5 14v4.5h9V14" />
          <path d="M7.5 16.4h9" />
        </svg>
      </span>
      <span className="leading-none">
        <span className={`display block text-[1.4rem] ${light ? "text-cream" : "text-espresso"}`}>Mom&rsquo;s Kitchen</span>
        <span className={`mt-1.5 block text-[0.6rem] font-semibold uppercase tracking-[0.3em] ${light ? "text-cream/55" : "text-cocoa/70"}`}>Meals made with love</span>
      </span>
    </Link>
  );
}

/** Green-dot-in-square vegetarian mark used on Indian menus. */
export function VegMark({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-grid h-3.5 w-3.5 shrink-0 place-items-center rounded-[3px] border-[1.5px] border-leaf ${className}`} role="img" aria-label="Vegetarian">
      <span className="h-1.5 w-1.5 rounded-full bg-leaf" />
    </span>
  );
}

/** Frosted price chip that floats over a dish photo. */
export function PriceStamp({ price, note, className = "" }: { price: string; note?: string; className?: string }) {
  return (
    <span className={`glass inline-flex flex-col rounded-2xl px-4 py-3 text-left ${className}`}>
      <span className="text-[0.58rem] font-semibold uppercase tracking-[0.26em] text-cocoa/75">{note ?? "From"}</span>
      <span className="display mt-1 text-[1.7rem] leading-none text-espresso">{price}</span>
    </span>
  );
}
