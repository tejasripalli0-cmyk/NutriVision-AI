import { Camera, LineChart, ScanSearch } from "lucide-react";

const steps = [
  { icon: Camera, title: "Upload or capture your food", text: "Drop in a photo from your device or take one with your camera. Images are analyzed in memory and not stored." },
  { icon: ScanSearch, title: "The model identifies the dish", text: "A trained EfficientNet classifier ranks the 101 dish categories it knows and shows its confidence honestly." },
  { icon: LineChart, title: "Explore the nutrition insights", text: "See calories, macronutrients and a serving-size estimate, then browse related dishes worth trying." },
];

export default function HowItWorks() {
  return (
    <section className="container-page py-14">
      <h2 className="section-title max-w-xl">How NutriVision works</h2>
      <ol className="mt-8 grid gap-4 md:grid-cols-3">
        {steps.map((s, i) => (
          <li key={s.title} className="card p-6">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-md bg-olive/10 text-olive-dark"><s.icon size={19} /></span>
              <span className="text-sm font-semibold text-terracotta">Step {i + 1}</span>
            </div>
            <h3 className="mt-4 text-lg font-semibold">{s.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-cocoa">{s.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
