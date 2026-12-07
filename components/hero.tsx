"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, Phone } from "lucide-react";
import { Dish } from "./dish";
import { PriceStamp, VegMark } from "./brand";
import { showcase } from "@/lib/showcase";
import { site } from "@/lib/site";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const [i, setI] = useState(0);
  const reduce = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const d = showcase[i];
  const go = (n: number) => setI((n + showcase.length) % showcase.length);
  const hold = { onMouseEnter: () => setPaused(true), onMouseLeave: () => setPaused(false), onFocus: () => setPaused(true), onBlur: () => setPaused(false) };

  return (
    <section className="relative overflow-clip pb-10 pt-28 md:pt-32">
      {/* warm ambient light for the glass to pick up */}
      <div aria-hidden className="aura -right-40 -top-32 h-[44rem] w-[44rem] bg-saffron-soft/70" />
      <div aria-hidden className="aura right-[20%] top-[45%] h-[22rem] w-[22rem] bg-burgundy/20" />

      <div className="relative mx-auto grid max-w-[1280px] items-center gap-6 px-5 md:px-8 lg:grid-cols-12">
        {/* Copy */}
        <div className="relative z-10 lg:col-span-5">
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease }}
            className="glass inline-flex items-center gap-2.5 rounded-full px-4 py-2 text-xs font-semibold text-cocoa"
          >
            <VegMark /> 100% Vegetarian · Unimall, LPU
          </motion.p>

          <motion.p
            lang="hi-Latn"
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.05, ease }}
            className="hand mt-7 text-[1.9rem] text-burgundy"
          >
            Khana kha liya? <span className="font-sans text-sm font-normal text-cocoa/60">(eaten yet?)</span>
          </motion.p>

          <motion.h1
            initial={reduce ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.1, ease }}
            className="display mt-2 text-[clamp(3.6rem,8vw,7.2rem)] text-espresso"
          >
            Made with <em className="text-burgundy">love.</em>
          </motion.h1>
          <motion.p
            initial={reduce ? false : { opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.3, ease }}
            className="display mt-3 text-[clamp(1.7rem,3.2vw,2.6rem)] text-cocoa"
          >
            <em>served with soul.</em>
          </motion.p>

          <p className="mt-7 max-w-md text-[1.05rem] leading-relaxed text-cocoa">
            From comforting Indian classics to your favourite campus cravings. Mom&rsquo;s Kitchen brings you meals that feel
            like home, at Unimall, LPU.
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <Link
              href="/menu"
              className="group inline-flex items-center gap-2.5 rounded-full bg-burgundy px-7 py-4 text-sm font-semibold text-cream shadow-[0_14px_30px_-12px_rgba(99,31,43,.7)] transition-transform duration-300 hover:-translate-y-0.5"
            >
              Explore the menu <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={site.phoneHref}
              className="glass inline-flex items-center gap-2.5 rounded-full px-7 py-4 text-sm font-semibold text-burgundy transition-transform duration-300 hover:-translate-y-0.5"
            >
              <Phone className="h-4 w-4" /> Call to order
            </a>
          </div>
        </div>

        {/* Dish showcase */}
        <div className="relative lg:col-span-7" {...hold}>
          <div className="group/plate relative mx-auto aspect-square w-full max-w-[600px] lg:mr-0">
            {/* frosted disc the plate rests on */}
            <div aria-hidden className="glass absolute inset-[1%] rounded-full transition-transform duration-700 ease-[var(--ease-soft)] group-hover/plate:scale-[1.02]" />
            <div aria-hidden className="absolute inset-[9%] rounded-full border border-white/60" />

            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div
                key={d.name}
                className="absolute inset-[6%]"
                initial={reduce ? { opacity: 0 } : { opacity: 0, rotate: -30, scale: 0.9, x: 40 }}
                animate={{ opacity: 1, rotate: 0, scale: 1, x: 0 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, rotate: 30, scale: 0.9, x: -40 }}
                transition={{ duration: 0.8, ease }}
              >
                {/* hover: the plate lifts and turns a little, like it's being picked up */}
                <div className="h-full w-full transition-transform duration-700 ease-[var(--ease-soft)] group-hover/plate:-translate-y-2 group-hover/plate:rotate-[8deg] group-hover/plate:scale-[1.04]">
                  <Dish kind={d.dish} label={d.name} className="h-full w-full transition-[filter] duration-700 group-hover/plate:drop-shadow-[0_40px_40px_rgba(36,21,16,.28)]" />
                </div>
              </motion.div>
            </AnimatePresence>

            {/* steam rising off the plate */}
            <svg aria-hidden viewBox="0 0 120 160" className="steam pointer-events-none absolute left-1/2 -top-[6%] md:-top-[16%] z-10 w-[26%] -translate-x-1/2">
              <path d="M40 150c-14-22 14-34 0-58s14-36 2-60" />
              <path d="M62 150c-14-22 14-34 0-58s14-36 2-60" />
              <path d="M84 150c-14-22 14-34 0-58s14-36 2-60" />
            </svg>

            <PriceStamp price={d.from} note={d.halfFull ? "half plate" : undefined} className="absolute right-[2%] top-[6%]" />
          </div>

          {/* Info card */}
          <div className="glass relative z-10 -mt-10 mx-auto max-w-md rounded-[1.75rem] p-6 md:absolute md:-left-4 md:bottom-0 md:mt-0 md:w-72">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={d.name} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.3 }}>
                <p className="eyebrow text-saffron-deep">{d.section}</p>
                <p className="display mt-1 text-[2rem] text-espresso">{d.name}</p>
                <p className="mt-2 text-sm leading-relaxed text-cocoa">{d.blurb}</p>
                <p className="mt-3 text-sm font-semibold text-burgundy">{d.price}</p>
                <p className="hand mt-3 -rotate-1 text-[1.35rem] text-cocoa">
                  <span className="text-burgundy">Mom&rsquo;s tip:</span> {d.tip}
                </p>
              </motion.div>
            </AnimatePresence>
            <div className="mt-4 flex items-center justify-between gap-4">
              {/* autoplay timer: when the line fills, the next dish comes in. Hover/focus pauses it. */}
              <span className="relative h-px flex-1 overflow-hidden bg-espresso/10" aria-hidden>
                {!reduce && (
                  <span
                    key={i}
                    onAnimationEnd={() => go(i + 1)}
                    className="absolute inset-0 origin-left bg-burgundy"
                    style={{ animation: "mk-progress 4.5s linear forwards", animationPlayState: paused ? "paused" : "running" }}
                  />
                )}
              </span>
              <span className="flex gap-2">
                <button onClick={() => go(i - 1)} aria-label="Previous dish" className="grid h-10 w-10 place-items-center rounded-full ring-1 ring-espresso/15 transition-colors hover:bg-burgundy hover:text-cream">
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button onClick={() => go(i + 1)} aria-label="Next dish" className="grid h-10 w-10 place-items-center rounded-full bg-burgundy text-cream transition-transform hover:scale-105">
                  <ArrowRight className="h-4 w-4" />
                </button>
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Dish picker */}
      <div className="relative mx-auto mt-10 max-w-[1280px] px-5 md:px-8" {...hold}>
        <ul className="no-scrollbar -mx-5 flex snap-x gap-2 overflow-x-auto px-5 md:mx-0 md:justify-between md:px-0" aria-label="Choose a dish">
          {showcase.map((s, n) => (
            <li key={s.name} className="snap-start">
              <button
                onClick={() => setI(n)}
                onMouseEnter={() => setI(n)}
                aria-pressed={n === i}
                className={`group flex w-28 flex-col items-center gap-2 rounded-3xl px-2 py-3 transition-colors md:w-32 ${n === i ? "glass" : "border border-transparent hover:bg-paper/50"}`}
              >
                <Dish kind={s.dish} className="h-16 w-16 transition-transform duration-500 group-hover:scale-105 md:h-20 md:w-20" />
                <span className={`text-center text-xs font-medium leading-tight ${n === i ? "text-burgundy" : "text-cocoa"}`}>{s.name}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
