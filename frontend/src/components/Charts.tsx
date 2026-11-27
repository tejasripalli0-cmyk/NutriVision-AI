import { Bar, BarChart, CartesianGrid, Cell, LabelList, Legend, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import type { Macros, Nutrients } from "../types";
import { fmt } from "../utils/nutrition";

export const COLORS = { protein: "#66754A", carbs: "#D9A441", fat: "#C96B45", fiber: "#8A9A6B", sugar: "#795548" };
const tipStyle = { background: "#fff", border: "1px solid #E6D9C3", borderRadius: 8, fontSize: 13, boxShadow: "none" };

/** Chart 1: share of macronutrient CALORIES (4/4/9 kcal per gram), not grams. */
export function MacroDonut({ macros }: { macros: Macros }) {
  const data = [
    { name: "Protein", value: macros.protein_kcal, pct: macros.protein_pct, color: COLORS.protein },
    { name: "Carbohydrates", value: macros.carbs_kcal, pct: macros.carbs_pct, color: COLORS.carbs },
    { name: "Fat", value: macros.fat_kcal, pct: macros.fat_pct, color: COLORS.fat },
  ];
  return (
    <figure>
      <figcaption className="mb-1 text-base font-semibold">Where the calories come from</figcaption>
      <p className="mb-2 text-xs text-cocoa">Share of macronutrient calories (protein 4, carbs 4, fat 9 kcal per gram), not weight.</p>
      <div className="relative" style={{ height: 230 }}>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={data} dataKey="value" innerRadius={60} outerRadius={88} paddingAngle={2} stroke="#fff" strokeWidth={2} isAnimationActive={false}>
              {data.map((d) => <Cell key={d.name} fill={d.color} />)}
            </Pie>
            <Tooltip contentStyle={tipStyle} formatter={(_v, _n, p) => [`${fmt(p.payload.value)} kcal (${p.payload.pct}%)`, p.payload.name]} />
          </PieChart>
        </ResponsiveContainer>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-display text-2xl font-semibold">{fmt(macros.total_kcal_from_macros, 0)}</span>
          <span className="text-xs text-cocoa">kcal from macros</span>
        </div>
      </div>
      <ul className="mt-1 flex flex-wrap justify-center gap-x-4 gap-y-1 text-xs text-cocoa">
        {data.map((d) => <li key={d.name} className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-sm" style={{ background: d.color }} />{d.name} {Math.round(d.pct)}%</li>)}
      </ul>
    </figure>
  );
}

/** Chart 2: grams of each nutrient (all the same unit, so the bars are comparable). */
export function NutritionBars({ n }: { n: Nutrients }) {
  const data = [
    { name: "Protein", value: n.protein_g, color: COLORS.protein },
    { name: "Carbs", value: n.carbs_g, color: COLORS.carbs },
    { name: "Fat", value: n.fat_g, color: COLORS.fat },
    { name: "Fiber", value: n.fiber_g ?? 0, color: COLORS.fiber },
    { name: "Sugar", value: n.sugar_g ?? 0, color: COLORS.sugar },
  ];
  return (
    <figure>
      <figcaption className="mb-1 text-base font-semibold">Nutrition composition</figcaption>
      <p className="mb-2 text-xs text-cocoa">Grams per serving. Sugar is part of carbohydrates. Sodium and cholesterol are in mg and listed separately.</p>
      <div style={{ height: 230 }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} layout="vertical" margin={{ top: 4, right: 40, left: 8, bottom: 4 }}>
            <CartesianGrid horizontal={false} stroke="#EFE5D2" />
            <XAxis type="number" tick={{ fontSize: 11, fill: "#795548" }} axisLine={false} tickLine={false} unit=" g" />
            <YAxis type="category" dataKey="name" width={58} tick={{ fontSize: 12, fill: "#4E342E" }} axisLine={false} tickLine={false} />
            <Tooltip cursor={{ fill: "#F8F1E5" }} contentStyle={tipStyle} formatter={(v) => [`${fmt(Number(v))} g`, "Amount"]} />
            <Bar dataKey="value" radius={[0, 4, 4, 0]} isAnimationActive={false}>
              {data.map((d) => <Cell key={d.name} fill={d.color} />)}
              <LabelList dataKey="value" position="right" formatter={(v: number) => `${fmt(v)} g`} style={{ fontSize: 11, fill: "#4E342E" }} />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </figure>
  );
}

/** Chart 3: absolute kcal contributed by each macro in one stacked bar, reconciled with the listed calories. */
export function CalorieBreakdown({ macros, listedKcal }: { macros: Macros; listedKcal: number }) {
  const data = [{ name: "This serving", protein: macros.protein_kcal, carbs: macros.carbs_kcal, fat: macros.fat_kcal }];
  const max = Math.ceil(Math.max(macros.total_kcal_from_macros, listedKcal, 1) / 50) * 50;
  const gap = Math.abs(macros.total_kcal_from_macros - listedKcal);
  return (
    <figure>
      <figcaption className="mb-1 text-base font-semibold">Calorie breakdown</figcaption>
      <p className="mb-2 text-xs text-cocoa">Calories contributed by each macronutrient in this serving.</p>
      <div style={{ height: 150 }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} layout="vertical" margin={{ top: 10, right: 16, left: 0, bottom: 0 }}>
            <XAxis type="number" domain={[0, max]} allowDecimals={false} tickCount={5} tick={{ fontSize: 11, fill: "#795548" }} axisLine={false} tickLine={false} unit=" kcal" />
            <YAxis type="category" dataKey="name" hide />
            <Tooltip cursor={{ fill: "#F8F1E5" }} contentStyle={tipStyle} formatter={(v, name) => [`${fmt(Number(v))} kcal`, String(name)]} />
            <Legend iconType="square" wrapperStyle={{ fontSize: 12 }} />
            <Bar dataKey="protein" name="Protein" stackId="k" fill={COLORS.protein} isAnimationActive={false} />
            <Bar dataKey="carbs" name="Carbohydrates" stackId="k" fill={COLORS.carbs} isAnimationActive={false} />
            <Bar dataKey="fat" name="Fat" stackId="k" fill={COLORS.fat} radius={[0, 4, 4, 0]} isAnimationActive={false} />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <p className="mt-1 text-xs leading-relaxed text-cocoa">
        Macros add up to about {fmt(macros.total_kcal_from_macros, 0)} kcal; the table lists {fmt(listedKcal, 0)} kcal
        {gap > 0.1 * listedKcal ? " (the difference comes from rounding, fiber and other components)" : ""}.
      </p>
    </figure>
  );
}
