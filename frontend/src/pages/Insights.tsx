import { Search } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import FloatingFoods from "../components/FloatingFoods";
import NutritionPanel from "../components/NutritionPanel";
import { ApiError, getFoods, getNutrition } from "../services/api";
import type { FoodListItem, NutritionPayload } from "../types";

const GLOSSARY = [
  ["Calories", "A measure of the energy a food provides. Your needs depend on age, size and activity."],
  ["Protein", "Made of amino acids, the building blocks the body uses for muscle and tissue. Provides 4 kcal per gram."],
  ["Carbohydrates", "The body's main fuel source: starches, sugars and fiber. Provides 4 kcal per gram."],
  ["Fat", "A concentrated energy source that also carries fat-soluble vitamins. Provides 9 kcal per gram."],
  ["Fiber", "The part of plant foods the body doesn't digest. It adds bulk and is counted within carbohydrates."],
  ["Sugar", "Simple carbohydrates that occur naturally or are added. They are included in the carbohydrate total."],
];

export default function Insights() {
  const [foods, setFoods] = useState<FoodListItem[]>([]);
  const [query, setQuery] = useState("");
  const [data, setData] = useState<NutritionPayload | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    getFoods().then((r) => setFoods([...r.foods, ...r.reference_foods].sort((a, b) => a.display_name.localeCompare(b.display_name))))
      .catch((e) => setErr(e instanceof ApiError ? e.message : "Couldn't load the food list."));
  }, []);

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    return (q ? foods.filter((f) => f.display_name.toLowerCase().includes(q) || f.cuisine.toLowerCase().includes(q)) : foods).slice(0, 60);
  }, [foods, query]);

  const pick = async (f: FoodListItem) => {
    setLoading(true); setErr(null);
    try { setData(await getNutrition(f.key)); } catch (e) { setErr(e instanceof ApiError ? e.message : "Couldn't load nutrition data."); }
    finally { setLoading(false); }
  };

  return (
    <div className="relative">
      <FloatingFoods variant="insights" />
      <div className="container-page relative py-10">
        <h1 className="text-3xl font-semibold sm:text-4xl">Nutrition insights</h1>
        <p className="mt-2 max-w-2xl text-cocoa">The basics behind the numbers, plus a browser for every dish in the database.</p>

        <dl className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {GLOSSARY.map(([t, d]) => (
            <div key={t} className="card p-4"><dt className="font-display text-lg font-semibold">{t}</dt><dd className="mt-1 text-sm leading-relaxed text-cocoa">{d}</dd></div>
          ))}
        </dl>

        <section className="mt-12" aria-labelledby="browse-title">
          <h2 id="browse-title" className="section-title">Browse the food database</h2>
          <p className="mt-1 text-sm text-cocoa">All 101 dishes the model recognizes, plus Indian dishes used in recommendations.</p>
          <div className="relative mt-4 max-w-md">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-cocoa" />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search dishes or cuisines, e.g. samosa, Italian"
              aria-label="Search foods" className="w-full rounded-md border border-line bg-white py-2.5 pl-9 pr-3 text-sm" />
          </div>
          <div className="mt-4 flex max-h-44 flex-wrap gap-2 overflow-y-auto pr-1">
            {matches.map((f) => (
              <button key={f.key} onClick={() => pick(f)} className={`chip !px-3 !py-1.5 text-sm transition-colors hover:border-olive ${data?.food_key === f.key ? "!border-olive !bg-olive !text-white" : ""}`}>{f.display_name}</button>
            ))}
            {!matches.length && foods.length > 0 && <p className="text-sm text-cocoa">No dishes match &ldquo;{query}&rdquo;.</p>}
          </div>
          {err && <p role="alert" className="mt-4 text-sm text-terracotta-dark">{err}</p>}
          {loading && <p className="mt-4 text-sm text-cocoa">Loading…</p>}
          {data && !loading && (
            <div className="card mt-6 p-5 sm:p-6">
              <h3 className="mb-4 text-xl font-semibold">{data.display_name}</h3>
              <NutritionPanel key={data.food_key} nutrition={data} />
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
