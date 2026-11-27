import { FoodArt, type FoodArtName } from "./FoodArt";

interface Item { art: FoodArtName; size: number; pos: string; rot: number; delay: number; opacity: number; wideOnly?: boolean }

const HERO: Item[] = [
  { art: "dosa", size: 112, pos: "left-[1%] top-[2%]", rot: -8, delay: 0, opacity: 0.85, wideOnly: true },
  { art: "jalebi", size: 92, pos: "left-[1%] bottom-[3%]", rot: 6, delay: 5, opacity: 0.8, wideOnly: true },
  { art: "samosa", size: 80, pos: "left-[40%] top-[3%]", rot: 10, delay: 3, opacity: 0.8 },
  { art: "idli", size: 92, pos: "left-[38%] bottom-[2%]", rot: -4, delay: 7, opacity: 0.75 },
  { art: "ladoo", size: 88, pos: "right-[1%] top-[4%]", rot: 8, delay: 2, opacity: 0.85 },
  { art: "paniPuri", size: 84, pos: "right-[22%] top-[1%]", rot: -6, delay: 6, opacity: 0.8 },
  { art: "pavBhaji", size: 100, pos: "right-[0%] bottom-[3%]", rot: -5, delay: 4, opacity: 0.85 },
  { art: "chole", size: 88, pos: "right-[24%] bottom-[1%]", rot: 7, delay: 9, opacity: 0.8 },
];

// Inner pages: decorations sit only in the right margin, clear of headings and forms.
const SECTION: Record<string, Item[]> = {
  analyze: [
    { art: "roti", size: 86, pos: "right-[1%] top-3", rot: 6, delay: 1, opacity: 0.8, wideOnly: true },
    { art: "gulabJamun", size: 80, pos: "right-[1%] top-[100px]", rot: -6, delay: 4, opacity: 0.75, wideOnly: true },
  ],
  insights: [
    { art: "vada", size: 84, pos: "right-[1%] top-3", rot: -6, delay: 2, opacity: 0.8, wideOnly: true },
    { art: "paneer", size: 84, pos: "right-[1%] top-[100px]", rot: 6, delay: 5, opacity: 0.75, wideOnly: true },
  ],
  about: [
    { art: "biryani", size: 96, pos: "right-[2%] top-4", rot: 5, delay: 0, opacity: 0.85, wideOnly: true },
    { art: "thali", size: 100, pos: "right-[1%] top-[190px]", rot: -4, delay: 3, opacity: 0.75, wideOnly: true },
  ],
};

/** Purely decorative. Hidden below `lg`, ignored by assistive tech and pointer events. */
export default function FloatingFoods({ variant }: { variant: "hero" | "analyze" | "insights" | "about" }) {
  const items = variant === "hero" ? HERO : SECTION[variant];
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden overflow-hidden lg:block">
      {items.map((it, i) => (
        <div key={i} className={`float-food ${it.pos} ${it.wideOnly ? "max-xl:hidden" : ""}`}
          style={{ ["--r" as string]: `${it.rot}deg`, animationDelay: `-${it.delay}s`, opacity: it.opacity, transform: `rotate(${it.rot}deg)` }}>
          <FoodArt name={it.art} size={it.size} />
        </div>
      ))}
    </div>
  );
}
