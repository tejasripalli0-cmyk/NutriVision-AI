import { CircleAlert, Info } from "lucide-react";
import type { AnalyzeResponse } from "../types";
import NutritionPanel from "./NutritionPanel";
import Recommendations from "./Recommendations";

function confidenceColor(p: number) { return p >= 70 ? "#66754A" : p >= 50 ? "#D9A441" : "#C96B45"; }

export default function ResultsDashboard({ result, imageUrl }: { result: AnalyzeResponse; imageUrl: string }) {
  const { prediction: top, top_predictions: list, nutrition, food, warnings } = result;
  return (
    <div>
      <section className="card grid gap-6 p-5 sm:p-6 md:grid-cols-[280px_1fr]" aria-label="Identification result">
        <img src={imageUrl} alt="Your analyzed food" className="h-56 w-full rounded-md border border-line object-cover md:h-full md:max-h-[320px]" />
        <div>
          <p className="text-sm font-medium text-cocoa">Identified as</p>
          <h2 className="mt-0.5 text-3xl font-semibold sm:text-4xl">{top.display_name}</h2>
          {food && <div className="mt-2 flex flex-wrap gap-1.5"><span className="chip">{food.cuisine}</span><span className="chip">{food.category.replace(/_/g, " ")}</span></div>}
          <div className="mt-4 max-w-md">
            <div className="flex items-baseline justify-between text-sm"><span className="font-medium">Confidence</span><span className="font-semibold">{top.confidence_percent}%</span></div>
            <div className="mt-1 h-2.5 overflow-hidden rounded-full bg-ivory" role="progressbar" aria-valuenow={top.confidence_percent} aria-valuemin={0} aria-valuemax={100} aria-label="Prediction confidence">
              <div className="h-full rounded-full" style={{ width: `${top.confidence_percent}%`, background: confidenceColor(top.confidence_percent) }} />
            </div>
          </div>
          {food && <p className="mt-4 max-w-xl text-sm leading-relaxed text-cocoa">{food.description}</p>}
          {nutrition && <p className="mt-2 text-sm text-cocoa">Estimated serving: <span className="font-semibold text-cocoa-dark">{nutrition.serving.label} (about {nutrition.serving.grams} g)</span></p>}
          {warnings.map((w) => (
            <p key={w} role="alert" className="mt-3 flex items-start gap-2 rounded-md border border-mustard/60 bg-mustard/10 px-3 py-2 text-sm text-cocoa-dark">
              <CircleAlert size={16} className="mt-0.5 shrink-0 text-mustard" /> {w}
            </p>
          ))}
          <h3 className="mt-5 text-base font-semibold">Top 5 predictions</h3>
          <ol className="mt-2 space-y-1.5">
            {list.map((p, i) => (
              <li key={p.label} className="grid grid-cols-[1.25rem_8.5rem_1fr_3rem] items-center gap-2 text-sm sm:grid-cols-[1.25rem_11rem_1fr_3.5rem]">
                <span className="text-cocoa">{i + 1}</span>
                <span className={`truncate ${i === 0 ? "font-semibold" : ""}`}>{p.display_name}</span>
                <span className="h-2 overflow-hidden rounded-full bg-ivory"><span className="block h-full rounded-full" style={{ width: `${Math.max(p.confidence_percent, 1)}%`, background: i === 0 ? confidenceColor(top.confidence_percent) : "#C9B99A" }} /></span>
                <span className="text-right tabular-nums text-cocoa">{p.confidence_percent}%</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mt-8" aria-labelledby="nutrition-title">
        <h2 id="nutrition-title" className="section-title">Nutrition dashboard</h2>
        {nutrition ? (
          <div className="mt-4"><NutritionPanel key={nutrition.food_key} nutrition={nutrition} /></div>
        ) : (
          <p className="card-ivory mt-4 flex items-start gap-2 p-4 text-sm text-cocoa"><Info size={17} className="mt-0.5 shrink-0" /> Nutrition data isn&rsquo;t available for this food, so no values are shown rather than guessing.</p>
        )}
      </section>

      <Recommendations recs={result.recommendations} baseName={top.display_name} />
    </div>
  );
}
