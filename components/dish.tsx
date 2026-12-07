import Image from "next/image";

// Top-down cut-out dish photos (AI-generated, representative only, not shot at the café).
// shortcut: stock AI plates, swap each file in public/dishes for the café's own photo once shot.

export type DishKind = "momos" | "thali" | "noodles" | "paratha" | "roll" | "lassi" | "rice" | "potato";

export function Dish({ kind, className = "", label }: { kind: DishKind; className?: string; label?: string }) {
  return (
    <Image
      src={`/dishes/${kind}.png`}
      alt={label ?? ""}
      width={640}
      height={640}
      draggable={false}
      className={`food-shadow aspect-square h-auto select-none object-contain ${className}`}
    />
  );
}
