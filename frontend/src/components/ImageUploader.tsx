import { ImagePlus, RefreshCw, Trash2, TriangleAlert } from "lucide-react";
import { useRef, useState, type DragEvent } from "react";
import type { ImageSource } from "../types";
import { ACCEPTED_TYPES, validateImageFile } from "../utils/image";

interface Props { source: ImageSource | null; onChange: (s: ImageSource | null) => void; disabled?: boolean }

export default function ImageUploader({ source, onChange, disabled }: Props) {
  const input = useRef<HTMLInputElement>(null);
  const [error, setError] = useState<string | null>(null);
  const [dragging, setDragging] = useState(false);

  const accept = (file: File | undefined) => {
    if (!file || disabled) return;
    const problem = validateImageFile(file);
    if (problem) { setError(problem); return; }
    setError(null);
    onChange({ blob: file, name: file.name, url: URL.createObjectURL(file) });
  };
  const onDrop = (e: DragEvent) => {
    e.preventDefault(); setDragging(false);
    if (e.dataTransfer.files.length > 1) { setError("Please drop a single image."); return; }
    accept(e.dataTransfer.files[0]);
  };
  const openPicker = () => input.current?.click();

  return (
    <div>
      <input ref={input} type="file" accept={ACCEPTED_TYPES.join(",")} className="sr-only" tabIndex={-1}
        onChange={(e) => { accept(e.target.files?.[0]); e.target.value = ""; }} />
      {source ? (
        <div>
          <div className="overflow-hidden rounded-lg border border-line bg-ivory">
            <img src={source.url} alt="Selected food preview" className="mx-auto max-h-[360px] w-auto object-contain" />
          </div>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
            <span className="max-w-[60%] truncate text-sm text-cocoa" title={source.name}>{source.name}</span>
            <div className="flex gap-2">
              <button type="button" className="btn-ghost !px-3 !py-1.5" onClick={openPicker} disabled={disabled}><RefreshCw size={15} /> Replace</button>
              <button type="button" className="btn-ghost !px-3 !py-1.5 text-terracotta-dark" onClick={() => { onChange(null); setError(null); }} disabled={disabled}><Trash2 size={15} /> Remove</button>
            </div>
          </div>
        </div>
      ) : (
        <div role="button" tabIndex={0} aria-label="Upload a food image: drag and drop or press Enter to browse"
          onClick={openPicker} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openPicker(); } }}
          onDragOver={(e) => { e.preventDefault(); setDragging(true); }} onDragLeave={() => setDragging(false)} onDrop={onDrop}
          className={`flex cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed px-6 py-12 text-center transition-colors ${dragging ? "border-terracotta bg-peach/30" : "border-sage/60 bg-ivory hover:border-olive"}`}>
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-olive-dark ring-1 ring-line"><ImagePlus size={22} /></span>
          <p className="mt-4 font-semibold">Drag and drop a food photo here</p>
          <p className="mt-1 text-sm text-cocoa">or <span className="font-semibold text-terracotta-dark underline underline-offset-2">browse files</span></p>
          <p className="mt-3 text-xs text-cocoa">JPEG, PNG or WebP</p>
        </div>
      )}
      {error && (
        <p role="alert" className="mt-3 flex items-start gap-2 rounded-md border border-terracotta/40 bg-peach/30 px-3 py-2 text-sm text-terracotta-dark">
          <TriangleAlert size={16} className="mt-0.5 shrink-0" /> {error}
        </p>
      )}
    </div>
  );
}
