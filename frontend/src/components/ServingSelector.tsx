import { useState } from "react";

interface Props { grams: number; typicalGrams: number; typicalLabel: string; onChange: (g: number) => void }
const PRESETS = [100, 150, 200];

export default function ServingSelector({ grams, typicalGrams, typicalLabel, onChange }: Props) {
  const [custom, setCustom] = useState("");
  const [err, setErr] = useState<string | null>(null);

  const applyCustom = (v: string) => {
    setCustom(v);
    if (v === "") { setErr(null); return; }
    const g = Number(v);
    if (!Number.isFinite(g) || g < 1 || g > 2000) { setErr("Enter a serving between 1 and 2000 g."); return; }
    setErr(null); onChange(g);
  };
  const preset = (g: number) => { setCustom(""); setErr(null); onChange(g); };
  const isTypical = grams === typicalGrams && custom === "";
  const btn = (active: boolean) => `rounded-md border px-3 py-1.5 text-sm font-medium transition-colors ${active ? "border-olive bg-olive text-white" : "border-line bg-white text-cocoa hover:border-olive"}`;

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Serving size">
        {PRESETS.map((g) => <button key={g} type="button" className={btn(grams === g && custom === "" && !(g === typicalGrams && isTypical))} onClick={() => preset(g)}>{g} g</button>)}
        <button type="button" className={btn(isTypical)} onClick={() => preset(typicalGrams)}>1 serving ({typicalLabel}, {typicalGrams} g)</button>
        <label className="flex items-center gap-1.5 text-sm text-cocoa">
          <span className="sr-only">Custom serving in grams</span>
          <input type="number" inputMode="decimal" min={1} max={2000} placeholder="Custom" value={custom} onChange={(e) => applyCustom(e.target.value)}
            aria-invalid={!!err} className="w-24 rounded-md border border-line bg-white px-2 py-1.5 text-sm" /> g
        </label>
      </div>
      {err && <p role="alert" className="mt-1.5 text-xs text-terracotta-dark">{err}</p>}
    </div>
  );
}
