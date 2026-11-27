import { Loader2, X } from "lucide-react";
import { useEffect, useState } from "react";
import { ApiError, getNutrition } from "../services/api";
import type { NutritionPayload, Recommendation } from "../types";
import FoodTile from "./FoodTile";
import NutritionPanel from "./NutritionPanel";

const relationStyle: Record<string, string> = {
  "Similar Dish": "bg-olive/10 text-olive-dark border-olive/30",
  "Same Cuisine": "bg-mustard/15 text-cocoa-dark border-mustard/50",
  Alternative: "bg-peach/50 text-terracotta-dark border-terracotta/30",
};

export default function Recommendations({ recs, baseName }: { recs: Recommendation[]; baseName: string }) {
  const [selected, setSelected] = useState<Recommendation | null>(null);
  const [data, setData] = useState<NutritionPayload | null>(null);
  const [state, setState] = useState<"idle" | "loading" | "error">("idle");
  const [msg, setMsg] = useState("");

  useEffect(() => { setSelected(null); setData(null); }, [baseName]);

  const open = async (r: Recommendation) => {
    setSelected(r); setData(null); setState("loading");
    try { setData(await getNutrition(r.food.key)); setState("idle"); }
    catch (e) { setMsg(e instanceof ApiError ? e.message : "Nutrition details aren't available right now."); setState("error"); }
  };

  if (!recs.length) return null;
  return (
    <section aria-labelledby="rec-title" className="mt-10">
      <h2 id="rec-title" className="section-title">If you like {baseName}, try these</h2>
      <p className="mt-1 text-sm text-cocoa">Related by dish type, cuisine, ingredients and nutrition profile. Select a dish to see its nutrition.</p>
      <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {recs.map((r) => (
          <li key={r.food.key}>
            <button type="button" onClick={() => open(r)} aria-pressed={selected?.food.key === r.food.key}
              className={`card flex h-full w-full flex-col overflow-hidden text-left transition-colors hover:border-olive ${selected?.food.key === r.food.key ? "!border-olive ring-1 ring-olive" : ""}`}>
              <FoodTile food={r.food} />
              <div className="flex flex-1 flex-col p-4">
                <h3 className="text-lg font-semibold leading-snug">{r.food.display_name}</h3>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  <span className={`chip ${relationStyle[r.relation] ?? ""}`}>{r.relation}</span>
                  {r.nutrition_tags.map((t) => <span key={t} className="chip border-terracotta/30 bg-white text-terracotta-dark">{t}</span>)}
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-cocoa">{r.food.description}</p>
                <p className="mt-2 text-xs leading-relaxed text-cocoa"><span className="font-semibold text-cocoa-dark">Why: </span>{r.reason}</p>
                {r.calories_per_serving !== null && (
                  <p className="mt-auto pt-3 text-sm font-semibold">
                    ~{r.calories_per_serving} kcal <span className="font-normal text-cocoa">· {r.protein_g_per_serving} g protein · {r.serving_label}</span>
                  </p>
                )}
              </div>
            </button>
          </li>
        ))}
      </ul>

      {selected && (
        <div className="card mt-6 p-5 sm:p-6" aria-live="polite">
          <div className="mb-4 flex items-start justify-between gap-3">
            <div>
              <h3 className="text-xl font-semibold">{selected.food.display_name}: nutrition</h3>
              <p className="mt-0.5 text-sm text-cocoa">{selected.food.cuisine} · {selected.food.category.replace(/_/g, " ")} · {selected.food.ingredients.join(", ")}</p>
            </div>
            <button className="btn-ghost !p-2" onClick={() => setSelected(null)} aria-label="Close details"><X size={18} /></button>
          </div>
          {state === "loading" && <p className="flex items-center gap-2 text-sm text-cocoa"><Loader2 className="animate-spin" size={16} /> Loading nutrition…</p>}
          {state === "error" && <p role="alert" className="text-sm text-terracotta-dark">{msg}</p>}
          {data && state === "idle" && <NutritionPanel key={data.food_key} nutrition={data} compact />}
        </div>
      )}
    </section>
  );
}
