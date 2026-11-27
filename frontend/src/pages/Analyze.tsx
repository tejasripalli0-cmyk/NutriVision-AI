import { Camera, CircleAlert, RotateCcw, ScanSearch, Upload } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import CameraCapture from "../components/CameraCapture";
import FloatingFoods from "../components/FloatingFoods";
import ImageUploader from "../components/ImageUploader";
import LoadingPanel from "../components/LoadingPanel";
import ResultsDashboard from "../components/ResultsDashboard";
import { useAnalyze } from "../hooks/useAnalyze";
import { getHealth } from "../services/api";
import type { ImageSource } from "../types";

type Mode = "upload" | "camera";

export default function Analyze() {
  const [params, setParams] = useSearchParams();
  const mode: Mode = params.get("mode") === "camera" ? "camera" : "upload";
  const [source, setSource] = useState<ImageSource | null>(null);
  const [backendNote, setBackendNote] = useState<string | null>(null);
  const analyze = useAnalyze();
  const resultsRef = useRef<HTMLDivElement>(null);

  // Revoke old object URLs and clear stale results whenever the image changes.
  const changeSource = useCallback((next: ImageSource | null) => {
    setSource((prev) => { if (prev) URL.revokeObjectURL(prev.url); return next; });
    analyze.reset();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    getHealth()
      .then((h) => setBackendNote(h.model_loaded ? null : `The backend is running but the model isn't loaded${h.model_error ? ` (${h.model_error})` : ""}.`))
      .catch(() => setBackendNote("Can't reach the backend on port 8000. Start it with: uvicorn app.main:app --reload"));
  }, []);

  useEffect(() => { if (analyze.status === "done") resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }); }, [analyze.status]);

  const switchMode = (m: Mode) => { if (m !== mode) { changeSource(null); setParams({ mode: m }); } };
  const loading = analyze.status === "loading";

  return (
    <div className="relative">
      <FloatingFoods variant="analyze" />
      <div className="container-page relative py-10">
        <h1 className="text-3xl font-semibold sm:text-4xl">Analyze your food</h1>
        <p className="mt-2 max-w-2xl text-cocoa">Upload a photo or take one with your camera, then let the model identify the dish.</p>

        {backendNote && (
          <p role="alert" className="relative z-10 mt-5 flex items-start gap-2 rounded-md border border-mustard/60 bg-[#FAF0DC] px-4 py-3 text-sm text-cocoa-dark">
            <CircleAlert size={17} className="mt-0.5 shrink-0 text-mustard" /> {backendNote}
          </p>
        )}

        <div className="mt-7 grid gap-6 lg:grid-cols-[1.6fr_1fr]">
          <section className="card p-5 sm:p-6" aria-label="Choose an image">
            <div role="tablist" aria-label="Image source" className="mb-5 inline-flex rounded-md border border-line bg-ivory p-1">
              {([["upload", "Upload image", Upload], ["camera", "Use camera", Camera]] as const).map(([m, label, Icon]) => (
                <button key={m} role="tab" aria-selected={mode === m} onClick={() => switchMode(m)} disabled={loading}
                  className={`flex items-center gap-2 rounded px-4 py-2 text-sm font-semibold transition-colors ${mode === m ? "bg-white text-olive-dark ring-1 ring-line" : "text-cocoa hover:text-olive-dark"}`}>
                  <Icon size={16} /> {label}
                </button>
              ))}
            </div>
            {mode === "upload"
              ? <ImageUploader source={source} onChange={changeSource} disabled={loading} />
              : <CameraCapture source={source} onChange={changeSource} disabled={loading} />}
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button className="btn-primary" disabled={!source || loading}
                onClick={() => source && analyze.run(source.blob, source.name)}>
                <ScanSearch size={18} /> {loading ? "Analyzing…" : "Analyze Food"}
              </button>
              {analyze.status === "done" && (
                <button className="btn-ghost" onClick={() => changeSource(null)}><RotateCcw size={16} /> Analyze another</button>
              )}
            </div>
          </section>

          <aside className="card-ivory p-5 sm:p-6">
            <h2 className="text-lg font-semibold">For the best result</h2>
            <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-cocoa">
              <li>Shoot in good light, ideally from above or at a slight angle.</li>
              <li>Fill most of the frame with the dish and keep it in focus.</li>
              <li>Photograph one dish at a time; mixed plates confuse the model.</li>
              <li>The model knows 101 dishes (Food-101). Anything else may be matched to the closest-looking one.</li>
            </ul>
          </aside>
        </div>

        <div ref={resultsRef} className="mt-8 scroll-mt-24" aria-live="polite">
          {loading && <LoadingPanel imageUrl={source?.url} />}
          {analyze.status === "error" && (
            <div role="alert" className="card border-terracotta/40 p-6">
              <p className="flex items-center gap-2 font-semibold text-terracotta-dark"><CircleAlert size={18} /> We couldn&rsquo;t analyze that image</p>
              <p className="mt-1 text-sm text-cocoa">{analyze.error}</p>
              {source && <button className="btn-secondary mt-4" onClick={() => analyze.run(source.blob, source.name)}>Try again</button>}
            </div>
          )}
          {analyze.status === "done" && analyze.result && source && <ResultsDashboard result={analyze.result} imageUrl={source.url} />}
        </div>
      </div>
    </div>
  );
}
