import { Beef, Cake, Cookie, Egg, Fish, IceCream, Pizza, Salad, Sandwich, Soup, UtensilsCrossed, Wheat, type LucideIcon } from "lucide-react";
import type { FoodInfo } from "../types";
import { ART_FOR_KEY, FoodArt } from "./FoodArt";

const BY_CATEGORY: Record<string, LucideIcon> = {
  frozen_dessert: IceCream, sandwich: Sandwich, pizza: Pizza, raw_seafood: Fish, cooked_seafood: Fish, grilled_meat: Beef,
  soup: Soup, salad: Salad, egg_dish: Egg, indian_bread: Wheat, breakfast_griddle: Egg,
};
const BY_ROLE: Record<string, LucideIcon> = { dessert: Cake, soup: Soup, salad: Salad, breakfast: Egg, snack: Cookie, starter: Cookie, side: Wheat, main: UtensilsCrossed };
const TINTS = ["#F2D4B8", "#E4E9D6", "#F6E7BD", "#EBD9CF", "#E9EFE0"];

/** No photographs are bundled (licensing), so dishes get an illustration or a tinted category tile. */
export default function FoodTile({ food, size = 96 }: { food: FoodInfo; size?: number }) {
  const art = ART_FOR_KEY[food.key];
  if (art) return <div className="flex items-center justify-center bg-ivory" style={{ height: size }}><FoodArt name={art} size={size - 12} /></div>;
  const Icon = BY_CATEGORY[food.category] ?? BY_ROLE[food.role] ?? UtensilsCrossed;
  const tint = TINTS[[...food.category].reduce((a, c) => a + c.charCodeAt(0), 0) % TINTS.length];
  return (
    <div className="flex items-center justify-center" style={{ height: size, background: tint }} aria-hidden="true">
      <Icon size={size * 0.38} className="text-cocoa" strokeWidth={1.4} />
    </div>
  );
}
