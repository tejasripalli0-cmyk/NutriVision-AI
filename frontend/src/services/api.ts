import type { AnalyzeResponse, FoodsResponse, Health, NutritionPayload } from "../types";

const BASE = (import.meta.env.VITE_API_BASE_URL as string | undefined)?.replace(/\/$/, "") ?? "";
const ANALYZE_TIMEOUT_MS = 90_000;

export class ApiError extends Error {
  constructor(message: string, public code = "error") { super(message); }
}

async function request<T>(path: string, init: RequestInit = {}, timeoutMs = 20_000): Promise<T> {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeoutMs);
  const outer = init.signal;
  outer?.addEventListener("abort", () => ctrl.abort());
  try {
    const res = await fetch(`${BASE}/api${path}`, { ...init, signal: ctrl.signal });
    if (!res.ok) {
      let message = "Something went wrong. Please try again.";
      let code = "http_error";
      try {
        const body = await res.json();
        if (body?.error?.message) { message = body.error.message; code = body.error.code ?? code; }
      } catch { /* non-JSON error body */ }
      throw new ApiError(message, code);
    }
    return (await res.json()) as T;
  } catch (err) {
    if (err instanceof ApiError) throw err;
    if ((err as Error).name === "AbortError") {
      if (outer?.aborted) throw new ApiError("Request cancelled.", "cancelled");
      throw new ApiError("The analysis took too long. Please try again.", "timeout");
    }
    throw new ApiError("Can't reach the NutriVision backend. Make sure it is running (uvicorn app.main:app) and try again.", "network");
  } finally {
    clearTimeout(timer);
  }
}

export const getHealth = () => request<Health>("/health", {}, 5_000);
export const getFoods = () => request<FoodsResponse>("/foods");
export const getNutrition = (key: string, servingG?: number) =>
  request<NutritionPayload>(`/nutrition/${encodeURIComponent(key)}${servingG ? `?serving_g=${servingG}` : ""}`);

export function analyzeImage(image: Blob, filename: string, signal?: AbortSignal) {
  const form = new FormData();
  form.append("image", image, filename);
  return request<AnalyzeResponse>("/analyze", { method: "POST", body: form, signal }, ANALYZE_TIMEOUT_MS);
}
