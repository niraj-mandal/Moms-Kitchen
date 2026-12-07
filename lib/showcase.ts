import type { DishKind } from "@/components/dish";
import { findItem, priceLabel } from "./menu";

// Dishes featured on the homepage. Names must match lib/menu.ts exactly;
// prices always come from the menu so they can't drift.
// tip: a "mom's tip" that only points to items that are really on the menu.
const picks: { name: string; dish: DishKind; blurb: string; tip: string }[] = [
  { name: "Steam Veg Momos", dish: "momos", blurb: "Eight soft, pleated momos with a fiery red chutney on the side.", tip: "Too spicy? A masala lassi fixes it." },
  { name: "Premium Thali", dish: "thali", blurb: "Dal makhani, mutter paneer, sabji, raita, rice, salad and three rotis.", tip: "Still hungry? An extra butter roti is just ₹10." },
  { name: "Veg Hakka Noodles", dish: "noodles", blurb: "Wok-tossed noodles with crunchy veg. Half plate or full.", tip: "Get a honey chilli potato on the side. Classic." },
  { name: "Aloo Paratha", dish: "paratha", blurb: "Hot off the tawa. Add an Amul butter tikki for ₹10.", tip: "Add the Amul butter and a bowl of curd. Trust me." },
  { name: "Honey Chilli Potato", dish: "potato", blurb: "Crisp potato fingers in a sticky, sweet-and-spicy glaze.", tip: "Order a full plate. You will end up sharing." },
  { name: "Paneer Tikka Roll", dish: "roll", blurb: "Paneer tikka rolled in a warm paratha wrap.", tip: "Take a lassi with you. Thank me later." },
  { name: "Mix Veg Fried Rice", dish: "rice", blurb: "Fluffy wok-fried rice with peas, carrot and corn.", tip: "Pair it with Manchurian gravy, beta." },
  { name: "Masala Lassi", dish: "lassi", blurb: "Punjabi lassi with a little masala.", tip: "Best after a spicy plate of momos." },
];

export const showcase = picks.map((p) => {
  const { item, section } = findItem(p.name);
  return {
    ...p,
    group: section.group,
    section: section.title,
    price: priceLabel(item),
    from: `₹${item.half ?? item.price ?? item.full}`,
    halfFull: !!(item.half && item.full),
  };
});

export type Showcase = (typeof showcase)[number];

export const pick = (name: string) => {
  const s = showcase.find((d) => d.name === name);
  if (!s) throw new Error(`Not in showcase: ${name}`);
  return s;
};
