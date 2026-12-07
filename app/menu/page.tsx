import type { Metadata } from "next";
import { Suspense } from "react";
import { MenuBrowser } from "@/components/menu-browser";
import { PageHead } from "@/components/page-head";

export const metadata: Metadata = {
  title: "Menu",
  description:
    "The full Mom's Kitchen menu: thalis, North Indian combos, momos, noodles, fried rice, tawa parathas and drinks. 100% vegetarian, at Unimall, LPU.",
};

export default function MenuPage() {
  return (
    <>
      <PageHead script="the full spread" title={<>Our <em className="text-burgundy">menu</em></>} dishes={["thali", "momos"]}>
        Indian, Chinese, momos and parathas. Every plate is vegetarian.
      </PageHead>
      <Suspense fallback={<div className="h-screen" />}>
        <MenuBrowser />
      </Suspense>
    </>
  );
}
