// Every business fact the site shows lives here, so it can be checked in one place.
// Source: the printed menu board in the café (photo, Nov 2026) and the brand brief.

export const site = {
  name: "Mom's Kitchen",
  tagline: "Meals Made With Love",
  url: "https://momskitchen-lpu.vercel.app", // TODO: replace once the real domain is set

  // Board reads "Block-15A, Unimall"; brief says "Block 1A". Confirm before launch.
  addressLine: "Block 1A, Unimall",
  campus: "Lovely Professional University",
  city: "Phagwara, Punjab 144411",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Mom%27s+Kitchen+Unimall+Lovely+Professional+University+Phagwara",

  // From the board: "Lunch & Dinner — 94651-51501"
  phoneDisplay: "94651 51501",
  phoneHref: "tel:+919465151501",

  instagram: "momskitchen_lpu",
  instagramUrl: "https://www.instagram.com/momskitchen_lpu/",

  // Exact opening hours are not confirmed yet — only what the board says.
  servicesNote: "Lunch & Dinner",
  deliveryUntil: "11 PM",
  deliveryApp: "Lazy Eats",
  platforms: ["Zomato", "Swiggy"],
  packingNote: "Packing charges ₹5–10 extra on takeaway",
} as const;

export const nav = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/story", label: "Our Story" },
  { href: "/visit", label: "Visit Us" },
] as const;
