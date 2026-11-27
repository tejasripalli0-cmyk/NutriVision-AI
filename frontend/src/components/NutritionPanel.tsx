import { Candy, Droplet, Dumbbell, Flame, Leaf, Wheat, type LucideIcon } from "lucide-react";
import { useMemo, useState } from "react";
import type { NutritionPayload } from "../types";
import { fmt, interpret, macrosOf, scaleNutrients } from "../utils/nutrition";
import { CalorieBreakdown, MacroDonut, NutritionBars } from "./Charts";
import ServingSelector from "./ServingSelector";

function Card({ icon: Icon, label, value, unit, hint, tint }: { icon: LucideIcon; label: string; value: number | null; unit: string; hint: string; tint: string }) {
  return (
    <div className="card p-4">
      <div className="flex items-center gap-2 text-sm font-medium text-cocoa">
        <span className="flex h-7 w-7 items-center justify-center rounded-md" style={{ background: `${tint}22`, color: tint }}><Icon size={16} /></span>
        {label}
      </div>
      <p className="mt-3 font-display text-2xl font-semibold leading-none">{fmt(value)}<span className="ml-1 font-sans text-sm font-medium text-cocoa">{unit}</span></p>
      <p className="mt-1.5 text-xs text-cocoa">{hint}</p>
    </div>
  );
}

/** Serving selector + summary cards + charts + interpretation for one food. */
export default function NutritionPanel({ nutrition, compact = false }: { nutrition: NutritionPayload; compact?: boolean }) {
  const [grams, setGrams] = useState(nutrition.serving.grams);
  const typical = nutrition.serving;
  const n = useMemo(() => scaleNutrients(nutrition.per_100g, grams), [nutrition, grams]);
  const m = useMemo(() => macrosOf(n), [n]);
  const isTypical = grams === typical.grams;

  return (
    <div>
      <div className="mb-4">
        <h3 className="text-base font-semibold">Serving size</h3>
        <p className="mb-2 mt-0.5 text-sm text-cocoa">
          Showing {isTypical ? `1 serving (${typical.label}), about ${grams} g` : `${grams} g`}. This is an estimate: the model can&rsquo;t weigh food from a photo.
        </p>
        <ServingSelector grams={grams} typicalGrams={typical.grams} typicalLabel={typical.label} onChange={setGrams} />
      </div>

      <div className={`grid grid-cols-2 gap-3 ${compact ? "sm:grid-cols-3" : "sm:grid-cols-3 lg:grid-cols-6"}`}>
        <Card icon={Flame} label="Calories" value={n.calories} unit="kcal" hint="Energy in this serving" tint="#C96B45" />
        <Card icon={Dumbbell} label="Protein" value={n.protein_g} unit="g" hint={`${Math.round(m.protein_pct)}% of macro calories`} tint="#66754A" />
        <Card icon={Wheat} label="Carbohydrates" value={n.carbs_g} unit="g" hint={`${Math.round(m.carbs_pct)}% of macro calories`} tint="#B8862B" />
        <Card icon={Droplet} label="Total fat" value={n.fat_g} unit="g" hint={`${Math.round(m.fat_pct)}% of macro calories`} tint="#C96B45" />
        <Card icon={Leaf} label="Fiber" value={n.fiber_g} unit="g" hint="Dietary fiber" tint="#8A9A6B" />
        <Card icon={Candy} label="Sugar" value={n.sugar_g} unit="g" hint="Total sugars" tint="#795548" />
      </div>
      <dl className="mt-3 grid grid-cols-3 gap-3 text-sm">
        {[["Saturated fat", n.saturated_fat_g, "g"], ["Sodium", n.sodium_mg, "mg"], ["Cholesterol", n.cholesterol_mg, "mg"]].map(([l, v, u]) => (
          <div key={l as string} className="card-ivory px-3 py-2"><dt className="text-xs text-cocoa">{l}</dt><dd className="font-semibold">{fmt(v as number | null)} {u}</dd></div>
        ))}
      </dl>

      {!compact && (
        <>
          <div className="mt-6 grid gap-5 lg:grid-cols-3">
            <div className="card p-5"><MacroDonut macros={m} /></div>
            <div className="card p-5"><NutritionBars n={n} /></div>
            <div className="card p-5"><CalorieBreakdown macros={m} listedKcal={n.calories} /></div>
          </div>
          <div className="card-ivory mt-5 p-5">
            <h3 className="text-base font-semibold">What the numbers say</h3>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-relaxed text-cocoa">
              {interpret(n, m, grams, nutrition.display_name).map((s) => <li key={s}>{s}</li>)}
            </ul>
          </div>
        </>
      )}
      {compact && <div className="card mt-4 max-w-sm p-5"><MacroDonut macros={m} /></div>}
      <p className="mt-4 text-xs leading-relaxed text-cocoa">{nutrition.source_note} {nutrition.notes.find((x) => x.startsWith("USDA lookup"))}</p>
    </div>
  );
}
