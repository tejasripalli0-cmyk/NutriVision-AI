import { useEffect, useState } from "react";

const MESSAGES = ["Analyzing your food image...", "Identifying food...", "Preparing nutritional insights..."];

export default function LoadingPanel({ imageUrl }: { imageUrl?: string }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((n) => Math.min(n + 1, MESSAGES.length - 1)), 1800);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="card flex flex-col items-center gap-5 p-8 text-center sm:flex-row sm:text-left" role="status" aria-live="polite">
      {imageUrl && <img src={imageUrl} alt="" className="h-28 w-28 shrink-0 rounded-md border border-line object-cover" />}
      <div className="w-full">
        <p className="font-display text-xl font-semibold">{MESSAGES[i]}</p>
        <p className="mt-1 text-sm text-cocoa">The first request after starting the backend can take a little longer.</p>
        <div className="relative mt-4 h-2 overflow-hidden rounded-full bg-ivory">
          <div className="absolute inset-y-0 left-0 w-1/3 animate-sweep rounded-full bg-terracotta" />
        </div>
      </div>
    </div>
  );
}
