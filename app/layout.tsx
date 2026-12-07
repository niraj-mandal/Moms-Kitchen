import type { Metadata, Viewport } from "next";
import { Caveat, DM_Sans, Fraunces } from "next/font/google";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { site } from "@/lib/site";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  axes: ["SOFT", "opsz"],
  style: ["normal", "italic"],
  display: "swap",
});

const dmSans = DM_Sans({ variable: "--font-dmsans", subsets: ["latin"], display: "swap" });

// Used only for small "mom notes", like a note left on the fridge.
const caveat = Caveat({ variable: "--font-caveat", subsets: ["latin"], weight: ["500", "600"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Mom's Kitchen — Meals Made With Love · LPU Unimall",
    template: "%s · Mom's Kitchen, LPU",
  },
  description:
    "A 100% vegetarian campus café at Unimall, Lovely Professional University. Thalis, momos, noodles, parathas and more, with hostel delivery till 11 PM.",
  openGraph: { type: "website", siteName: "Mom's Kitchen", locale: "en_IN" },
};

export const viewport: Viewport = { themeColor: "#f6f0e5" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: site.name,
  slogan: site.tagline,
  servesCuisine: ["Indian", "Chinese", "Vegetarian"],
  telephone: "+91 94651 51501",
  priceRange: "₹",
  address: {
    "@type": "PostalAddress",
    streetAddress: `${site.addressLine}, ${site.campus}`,
    addressLocality: "Phagwara",
    addressRegion: "Punjab",
    postalCode: "144411",
    addressCountry: "IN",
  },
  sameAs: [site.instagramUrl],
  menu: `${site.url}/menu`,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${fraunces.variable} ${dmSans.variable} ${caveat.variable}`}>
      <body className="paper min-h-dvh">
        <a
          href="#main"
          className="sr-only z-[70] rounded-full bg-burgundy px-4 py-2 text-cream focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <Nav />
        <main id="main">{children}</main>
        <Footer />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
