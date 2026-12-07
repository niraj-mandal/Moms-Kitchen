import Link from "next/link";
import { ArrowUp, ArrowUpRight, Phone } from "lucide-react";
import { Instagram } from "./icons";
import { Reveal } from "./reveal";
import { nav, site } from "@/lib/site";

const label = "mb-4 text-[0.65rem] font-semibold uppercase tracking-[0.28em] text-cream/45";
const link = "transition-colors hover:text-saffron-soft";

export function Footer() {
  return (
    <footer className="relative overflow-clip bg-espresso text-cream/75">
      <div className="mx-auto max-w-[1280px] px-5 pt-20 md:px-8 md:pt-28">
        {/* Closing call to action */}
        <Reveal className="flex flex-col gap-8 border-b border-cream/10 pb-14 md:flex-row md:items-end md:justify-between">
          <div>
            <p lang="hi-Latn" className="hand text-[1.8rem] text-saffron-soft">Khana kha ke jaana!</p>
            <h2 className="display mt-2 text-[clamp(2.8rem,6.5vw,5.5rem)] text-cream">
              Hungry <em className="text-saffron-soft">already?</em>
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href={site.phoneHref} className="inline-flex items-center gap-2.5 rounded-full bg-saffron px-7 py-4 text-sm font-semibold text-espresso transition-colors hover:bg-saffron-soft">
              <Phone className="h-4 w-4" /> Call {site.phoneDisplay}
            </a>
            <a
              href={site.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full px-7 py-4 text-sm font-semibold text-cream ring-1 ring-cream/25 transition-colors hover:bg-cream/5"
            >
              Get directions <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </Reveal>

        {/* Ruled info columns */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 py-14 text-sm leading-relaxed md:grid-cols-4">
          <div>
            <p className={label}>Find us</p>
            <address className="not-italic">
              {site.addressLine}
              <br />
              {site.campus}
              <br />
              {site.city}
            </address>
          </div>
          <div>
            <p className={label}>Hours</p>
            <p>{site.servicesNote}</p>
            <p>Hostel delivery till {site.deliveryUntil}</p>
            <p className="mt-2 text-cream/45">
              {site.deliveryApp}, {site.platforms.join(" & ")}
            </p>
          </div>
          <div>
            <p className={label}>Explore</p>
            <ul className="space-y-1.5">
              {nav.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className={link}>
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className={label}>Say hello</p>
            <ul className="space-y-1.5">
              <li>
                <a href={site.phoneHref} className={link}>
                  {site.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={site.instagramUrl} target="_blank" rel="noreferrer" className={`inline-flex items-center gap-1.5 ${link}`}>
                  <Instagram className="h-4 w-4" /> @{site.instagram}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-cream/10 py-6 text-xs text-cream/45 md:flex-row md:items-center md:justify-between">
          <p>© 2026 Mom&rsquo;s Kitchen, LPU · 100% vegetarian</p>
          <p>Food photos are representative, not taken at the café.</p>
          <a href="#main" className={`inline-flex items-center gap-1.5 ${link}`}>
            Back to top <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      {/* Signature: the name set huge, cropped by the bottom edge */}
      <p aria-hidden className="display pointer-events-none -mb-[0.22em] select-none whitespace-nowrap text-center text-[17.5vw] leading-[0.8] text-cream/[0.07]">
        Mom&rsquo;s <em>Kitchen</em>
      </p>
    </footer>
  );
}
