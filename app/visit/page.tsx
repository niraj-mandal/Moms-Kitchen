import type { Metadata } from "next";
import { PageHead } from "@/components/page-head";
import { Visit } from "@/components/home";

export const metadata: Metadata = {
  title: "Visit Us",
  description: "Find Mom's Kitchen at Unimall, Lovely Professional University, Phagwara. Lunch & dinner, hostel delivery till 11 PM.",
};

export default function VisitPage() {
  return (
    <>
      <PageHead script="pull up a chair" title={<>We&rsquo;re at <em className="text-burgundy">Unimall</em></>} dishes={["paratha", "lassi"]}>
        Lunch and dinner on campus, or delivered to your hostel till 11 PM. Exact opening hours coming soon.
      </PageHead>
      <div className="-mt-16">
        <Visit />
      </div>
    </>
  );
}
