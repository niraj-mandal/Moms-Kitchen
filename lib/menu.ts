// Transcribed from the menu board photo (Nov 2026).
// Items struck out on the board (Special Tandoor Se, Combo Special, Soup, the chaap
// rolls, Chole Bhature, Chilli Baby Corn, Mushroom Duplex, Fresh Lime Soda/Water)
// are left out on purpose.
// `check: true` = hard to read on the photo; confirm with the café before launch.

export type Item = {
  name: string;
  desc?: string;
  price?: number; // single price
  half?: number;
  full?: number;
  mrp?: boolean;
  check?: boolean;
  signature?: boolean;
};

export type Section = {
  id: string;
  title: string;
  group: Group;
  note?: string;
  halfFull?: boolean;
  items: Item[];
};

export const groups = ["Indian", "Chinese", "Momos", "Rolls", "Parathas", "Drinks"] as const;
export type Group = (typeof groups)[number];

export const menu: Section[] = [
  {
    id: "thali",
    title: "Khali Pet Ke Liye Thali",
    group: "Indian",
    note: "For an empty stomach — the full spread.",
    items: [
      {
        name: "Simple Thali",
        desc: "Dal makhani, sabji, raita, plain rice, salad, 3 roti",
        price: 99,
      },
      {
        name: "Premium Thali",
        desc: "Dal makhani, mutter paneer, sabji, raita, plain rice, salad, 3 roti",
        price: 129,
        signature: true,
      },
    ],
  },
  {
    id: "roti-combos",
    title: "Indian Special Roti Combos",
    group: "Indian",
    items: [
      { name: "Mix Veg", desc: "With 3 butter roti & salad", price: 59 },
      { name: "Chhole / Rajma / Yellow Dal", desc: "With 3 butter tawa roti & salad", price: 69 },
      { name: "Dal Makhani / Mutter Paneer", desc: "With 3 butter tawa roti & salad", price: 79 },
    ],
  },
  {
    id: "rice-combos",
    title: "Indian Special Rice Combos",
    group: "Indian",
    halfFull: true,
    items: [
      { name: "Plain Rice", price: 59, check: true },
      { name: "Chhole / Rajma / Yellow Dal", desc: "With plain rice & salad", half: 49, full: 69 },
      { name: "Dal Makhani / Mutter Paneer", desc: "With plain rice & salad", half: 59, full: 79 },
      { name: "Veg Biryani", half: 69, full: 89 },
    ],
  },
  {
    id: "main-course",
    title: "Main Course",
    group: "Indian",
    halfFull: true,
    items: [
      { name: "Chhole", half: 50, full: 90 },
      { name: "Rajma", half: 50, full: 90 },
      { name: "Yellow Dal Tadka", half: 50, full: 90 },
      { name: "Mix Veg", half: 50, full: 90 },
      { name: "Dal Makhani", half: 50, full: 90 },
      { name: "Mutter Paneer", half: 70, full: 130 },
      { name: "Kadai Paneer", half: 80, full: 149 },
      { name: "Paneer Lababdar", half: 80, full: 149 },
      { name: "Paneer Butter Masala", half: 80, full: 149 },
      { name: "Paneer Bhurji", half: 99, full: 179 },
    ],
  },
  {
    id: "special-mk",
    title: "Special MK",
    group: "Indian",
    items: [{ name: "Puri Chole", desc: "Special Amritsari chole", price: 89, check: true }],
  },
  {
    id: "raita",
    title: "Raita",
    group: "Indian",
    halfFull: true,
    items: [
      { name: "Plain Curd", half: 20, full: 40 },
      { name: "Boondi Raita", half: 30, full: 50 },
      { name: "Mix Raita", half: 30, full: 50 },
    ],
  },
  {
    id: "breads",
    title: "Indian Breads",
    group: "Indian",
    items: [
      { name: "Butter Tawa Roti", price: 10 },
      { name: "Rumali Roti", price: 15 },
      { name: "Puri", price: 15 },
      { name: "Bhatura", price: 15 },
      { name: "Lachha Paratha", price: 30 },
      { name: "Butter Naan", price: 30 },
    ],
  },
  {
    id: "chinese-snacks",
    title: "Sparkling Chinese",
    group: "Chinese",
    halfFull: true,
    items: [
      { name: "Salted Fries", full: 59 },
      { name: "Masala Fries", full: 69 },
      { name: "Peri Peri Fries", full: 79 },
      { name: "Crispy Corn", full: 79 },
      { name: "Golden Fried Chaap", full: 79 },
      { name: "Gobhi Manchurian", full: 99 },
      { name: "Chilli Potato", half: 59, full: 99 },
      { name: "Honey Chilli Potato", half: 59, full: 99, signature: true },
      { name: "Veg Manchurian Dry", desc: "6–12 pcs", half: 59, full: 99 },
      { name: "Veg Manchurian Gravy", desc: "6–12 pcs", half: 59, full: 99 },
      { name: "Chilli Mushroom", full: 109, check: true },
      { name: "Cheese Chilli Paneer Dry", desc: "6–12 pcs", half: 89, full: 149 },
      { name: "Cheese Chilli Paneer Gravy", desc: "6–12 pcs", half: 89, full: 149 },
    ],
  },
  {
    id: "noodles",
    title: "Noodles",
    group: "Chinese",
    halfFull: true,
    items: [
      { name: "Veg Noodles", half: 59, full: 99 },
      { name: "Veg Hakka Noodles", half: 59, full: 99, signature: true },
      { name: "Chilli Garlic Noodles", half: 59, full: 99 },
      { name: "Singapoori Noodles", half: 79, full: 119 },
      { name: "Paneer Noodles", half: 79, full: 119 },
    ],
  },
  {
    id: "fried-rice",
    title: "Fried Rice",
    group: "Chinese",
    halfFull: true,
    items: [
      { name: "Mix Veg Fried Rice", half: 59, full: 99 },
      { name: "Corn & Veg Rice Bowl", half: 59, full: 99 },
      { name: "Veg Chilli Garlic Fried Rice", half: 59, full: 99 },
      { name: "Singapoori Fried Rice", half: 79, full: 119 },
      { name: "Paneer Fried Rice", half: 79, full: 119 },
    ],
  },
  {
    id: "chinese-combo",
    title: "Chinese Combo",
    group: "Chinese",
    items: [
      { name: "Noodles + Fries", price: 99 },
      { name: "Manchurian + Noodles / Fried Rice", price: 99 },
      { name: "Noodles + Honey Chilli Potato", price: 109 },
      { name: "Noodles + Chilli Potato", price: 109 },
      { name: "Chilli Paneer + Noodles / Fried Rice", price: 119 },
    ],
  },
  {
    id: "momos",
    title: "Momos",
    group: "Momos",
    note: "8 pieces a plate.",
    items: [
      { name: "Steam Veg Momos", price: 59, signature: true },
      { name: "Steam Paneer Momos", price: 79 },
      { name: "Fried Veg Momos", price: 69 },
      { name: "Fried Paneer Momos", price: 89 },
      { name: "Tandoori Veg Momos", price: 99 },
      { name: "Tandoori Paneer Momos", price: 119 },
      { name: "Afghani Veg Momos", price: 109 },
      { name: "Afghani Paneer Momos", price: 109, check: true },
      { name: "Chilli Paneer Momos", price: 109 },
      { name: "Veg Kurkure Momos", price: 109 },
      { name: "Paneer Kurkure Momos", price: 109 },
    ],
  },
  {
    id: "rolls",
    title: "Rocking Roll",
    group: "Rolls",
    note: "The chaap rolls are off the board for now.",
    items: [
      { name: "Paneer Tikka Roll", price: 99, check: true, signature: true },
      { name: "Paneer Malai Roll", price: 99, check: true },
    ],
  },
  {
    id: "parathas",
    title: "Tawa Parathas",
    group: "Parathas",
    items: [
      { name: "Simple Paratha", price: 20 },
      { name: "Green Chilli Masala Paratha", price: 25 },
      { name: "Aloo Paratha", price: 35, signature: true },
      { name: "Onion Paratha", price: 40 },
      { name: "Mix Paratha", price: 45 },
      { name: "Paneer Paratha", price: 50 },
      { name: "Amul Butter Tikki", desc: "Extra", price: 10 },
    ],
  },
  {
    id: "paratha-combo",
    title: "Paratha Combo",
    group: "Parathas",
    note: "Every combo comes with curd & chole.",
    items: [
      { name: "Aloo Paratha Combo", price: 55 },
      { name: "Onion Paratha Combo", price: 60 },
      { name: "Mix Paratha Combo", price: 70, check: true },
      { name: "Paneer Paratha Combo", price: 80, check: true },
    ],
  },
  {
    id: "drinks",
    title: "Drinks",
    group: "Drinks",
    items: [
      { name: "Water", mrp: true },
      { name: "Cold Drinks", mrp: true },
      { name: "Masala Lassi", price: 50 },
      { name: "Sweet Lassi", price: 50 },
      { name: "Special Masala Soda", price: 50, check: true },
    ],
  },
];

export function findItem(name: string) {
  for (const section of menu) {
    const item = section.items.find((i) => i.name === name);
    if (item) return { item, section };
  }
  throw new Error(`Menu item not found: ${name}`); // fail the build if a featured dish is renamed
}

export function priceLabel(i: Item) {
  if (i.mrp) return "MRP";
  if (i.half && i.full) return `₹${i.half} / ₹${i.full}`;
  return `₹${i.price ?? i.full}`;
}
