import type { Macros, Nutrients } from "../types";

export const scaleNutrients = (n: Nutrients, grams: number): Nutrients => {
  const f = grams / 100;
  const r = (v: number | null) => (v === null ? null : Math.round(v * f * 10) / 10);
  return {
    calories: r(n.calories)!, protein_g: r(n.protein_g)!, carbs_g: r(n.carbs_g)!, fat_g: r(n.fat_g)!,
    saturated_fat_g: r(n.saturated_fat_g), fiber_g: r(n.fiber_g), sugar_g: r(n.sugar_g),
    sodium_mg: r(n.sodium_mg), cholesterol_mg: r(n.cholesterol_mg),
  };
};

const round1 = (x: number) => Math.round(x * 10) / 10;

/** Calories from macros using 4 / 4 / 9 kcal per gram. */
export const macrosOf = (n: Nutrients): Macros => {
  const p = n.protein_g * 4, c = n.carbs_g * 4, f = n.fat_g * 9, t = p + c + f;
  const pct = (x: number) => (t > 0 ? Math.round((x / t) * 1000) / 10 : 0);
  return { protein_kcal: round1(p), carbs_kcal: round1(c), fat_kcal: round1(f), total_kcal_from_macros: round1(t),
    protein_pct: pct(p), carbs_pct: pct(c), fat_pct: pct(f) };
};

export const fmt = (v: number | null | undefined, digits = 1) =>
  v === null || v === undefined ? "–" : Number.isInteger(v) ? String(v) : v.toFixed(digits).replace(/\.0$/, "");

/** Short, factual sentences derived only from the numbers shown. No medical claims. */
export function interpret(n: Nutrients, m: Macros, grams: number, name: string): string[] {
  const out: string[] = [];
  out.push(`A ${Math.round(grams)} g serving of ${name} provides about ${fmt(n.calories, 0)} kcal.`);
  const lead = ([["carbohydrates", m.carbs_pct], ["fat", m.fat_pct], ["protein", m.protein_pct]] as [string, number][])
    .sort((a, b) => b[1] - a[1])[0];
  out.push(`Most of the macronutrient energy comes from ${lead[0]} (about ${Math.round(lead[1])}%).`);
  out.push(`This serving contains approximately ${fmt(n.protein_g)} g of protein, ${fmt(n.carbs_g)} g of carbohydrates and ${fmt(n.fat_g)} g of fat.`);
  if (n.sugar_g !== null) out.push(`The estimated sugar content is ${fmt(n.sugar_g)} g${n.fiber_g !== null ? `, alongside ${fmt(n.fiber_g)} g of fiber` : ""}.`);
  if (n.sodium_mg !== null && n.sodium_mg > 0) out.push(`Estimated sodium is ${fmt(n.sodium_mg, 0)} mg.`);
  return out;
}
