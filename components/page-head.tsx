import type { ReactNode } from "react";
import { Reveal } from "./reveal";
import { Dish, type DishKind } from "./dish";

export function PageHead({ script, title, dishes, children }: { script: string; title: ReactNode; dishes?: [DishKind, DishKind]; children?: ReactNode }) {
  return (
    <section className="relative overflow-clip pb-14 pt-36 text-center md:pb-20 md:pt-44">
      {dishes && (
        <>
          <Dish kind={dishes[0]} className="pointer-events-none absolute -left-24 top-28 hidden w-72 rotate-12 md:block lg:-left-10" />
          <Dish kind={dishes[1]} className="pointer-events-none absolute -right-24 top-44 hidden w-64 -rotate-12 md:block lg:-right-8" />
        </>
      )}
      <Reveal className="relative mx-auto max-w-3xl px-5">
        <p className="eyebrow text-saffron-deep">{script}</p>
        <h1 className="display mt-5 text-[clamp(3rem,7vw,6rem)] text-espresso">{title}</h1>
        {children && <div className="mx-auto mt-6 max-w-xl text-[1.05rem] leading-relaxed text-cocoa">{children}</div>}
      </Reveal>
    </section>
  );
}
