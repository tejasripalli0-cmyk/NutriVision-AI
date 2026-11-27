import { useCallback, useRef, useState } from "react";
import { analyzeImage, ApiError } from "../services/api";
import type { AnalyzeResponse } from "../types";
import { prepareForUpload } from "../utils/image";

export type AnalyzeStatus = "idle" | "loading" | "done" | "error";

export function useAnalyze() {
  const [status, setStatus] = useState<AnalyzeStatus>("idle");
  const [result, setResult] = useState<AnalyzeResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const busy = useRef(false); // blocks duplicate submissions
  const ctrl = useRef<AbortController | null>(null);

  const run = useCallback(async (blob: Blob, name: string) => {
    if (busy.current) return;
    busy.current = true;
    setStatus("loading"); setError(null); setResult(null);
    ctrl.current = new AbortController();
    try {
      const prepared = await prepareForUpload(blob, name);
      const data = await analyzeImage(prepared.blob, prepared.name, ctrl.current.signal);
      setResult(data); setStatus("done");
    } catch (e) {
      if (e instanceof ApiError && e.code === "cancelled") setStatus("idle");
      else { setError(e instanceof ApiError ? e.message : "Something went wrong. Please try again."); setStatus("error"); }
    } finally { busy.current = false; }
  }, []);

  const reset = useCallback(() => { ctrl.current?.abort(); setStatus("idle"); setResult(null); setError(null); }, []);
  return { status, result, error, run, reset };
}
