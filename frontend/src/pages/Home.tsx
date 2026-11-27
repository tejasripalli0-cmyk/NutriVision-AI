import { Camera, Upload } from "lucide-react";
import { Link } from "react-router-dom";
import FloatingFoods from "../components/FloatingFoods";
import { FoodArt, type FoodArtName } from "../components/FoodArt";
import HowItWorks from "../components/HowItWorks";

const STRIP: FoodArtName[] = ["samosa", "dosa", "idli", "jalebi", "ladoo"];

export default function Home() {
  return (
    <>
      <section className="relative border-b border-line bg-cream">
        <FloatingFoods variant="hero" />
        <div className="container-page relative grid items-center gap-10 py-14 md:py-20 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="max-w-xl">
            <h1 className="text-4xl font-semibold leading-[1.12] tracking-tight sm:text-5xl">Discover what&rsquo;s on your plate.</h1>
            <p className="mt-5 text-lg leading-relaxed text-cocoa">
              Turn a food photo into meaningful nutritional insights with AI-powered food recognition.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link to="/analyze?mode=upload" className="btn-primary"><Upload size={18} /> Upload Food</Link>
              <Link to="/analyze?mode=camera" className="btn-secondary"><Camera size={18} /> Capture with Camera</Link>
            </div>
            <p className="mt-6 max-w-md text-sm leading-relaxed text-cocoa">
              Photograph your meal and our trained model names the dish from 101 categories. You then get estimated calories and macronutrients for a serving, charts, and related dishes to explore.
            </p>
            <div className="mt-6 flex items-center gap-3 lg:hidden" aria-hidden="true">
              {STRIP.map((a) => <FoodArt key={a} name={a} size={54} />)}
            </div>
          </div>
          <div className="relative mx-auto hidden aspect-square w-full max-w-[380px] items-center justify-center lg:flex">
            <div className="absolute inset-4 rounded-full border border-line bg-ivory" />
            <div className="absolute inset-0 rounded-full border border-dashed border-sage/50" />
            <FoodArt name="thali" size={310} className="relative" />
          </div>
        </div>
      </section>
      <HowItWorks />
      <section className="container-page pb-4">
        <div className="card-ivory flex flex-col items-start justify-between gap-4 p-6 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-xl font-semibold">New to reading nutrition labels?</h2>
            <p className="mt-1 text-sm text-cocoa">A short guide to calories, protein, carbohydrates, fat and fiber, and a browser for every dish we know.</p>
          </div>
          <Link to="/insights" className="btn-secondary shrink-0">Nutrition Insights</Link>
        </div>
      </section>
    </>
  );
}
