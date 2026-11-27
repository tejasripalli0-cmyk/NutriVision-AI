import { Camera, CameraOff, Circle, RefreshCw, X } from "lucide-react";
import { useEffect } from "react";
import { useCamera } from "../hooks/useCamera";
import type { ImageSource } from "../types";

interface Props { source: ImageSource | null; onChange: (s: ImageSource | null) => void; disabled?: boolean }

export default function CameraCapture({ source, onChange, disabled }: Props) {
  const cam = useCamera();
  const { status, error, supported, videoRef } = cam;

  // Release the camera when a photo has been captured.
  useEffect(() => { if (source && status === "live") cam.stop(); }, [source, status, cam]);

  const snap = async () => {
    const blob = await cam.capture();
    if (!blob) return;
    onChange({ blob, name: `camera-${Date.now()}.jpg`, url: URL.createObjectURL(blob) });
    cam.stop();
  };
  const retake = () => { onChange(null); void cam.start(); };

  if (source) {
    return (
      <div>
        <div className="overflow-hidden rounded-lg border border-line bg-ivory">
          <img src={source.url} alt="Captured food" className="mx-auto max-h-[360px] w-auto object-contain" />
        </div>
        <div className="mt-3 flex justify-end">
          <button type="button" className="btn-ghost !px-3 !py-1.5" onClick={retake} disabled={disabled}><RefreshCw size={15} /> Retake</button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className={`relative overflow-hidden rounded-lg border border-line bg-ivory ${status === "live" ? "" : "hidden"}`}>
        <video ref={videoRef} playsInline muted className="mx-auto max-h-[420px] w-full bg-cocoa-dark object-contain" />
      </div>
      {status === "live" && (
        <div className="mt-3 flex items-center justify-center gap-3">
          <button type="button" className="btn-primary" onClick={snap} disabled={disabled}><Circle size={16} /> Capture photo</button>
          <button type="button" className="btn-ghost" onClick={cam.stop}><X size={16} /> Close camera</button>
        </div>
      )}
      {status !== "live" && (
        <div className="flex flex-col items-center rounded-lg border-2 border-dashed border-sage/60 bg-ivory px-6 py-12 text-center">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-olive-dark ring-1 ring-line">
            {status === "error" ? <CameraOff size={22} /> : <Camera size={22} />}
          </span>
          {status === "error" ? (
            <p role="alert" className="mt-4 max-w-sm text-sm text-terracotta-dark">{error}</p>
          ) : (
            <>
              <p className="mt-4 font-semibold">Use your device camera</p>
              <p className="mt-1 max-w-xs text-sm text-cocoa">Your browser will ask for permission. Nothing is recorded; only the frame you capture is analyzed.</p>
            </>
          )}
          {supported || status === "error" ? (
            <button type="button" className="btn-primary mt-5" onClick={() => void cam.start()} disabled={disabled || status === "starting"}>
              <Camera size={17} /> {status === "starting" ? "Starting camera…" : status === "error" ? "Try again" : "Open camera"}
            </button>
          ) : (
            <p className="mt-4 text-sm text-terracotta-dark">Camera access isn&rsquo;t available here. Use the Upload tab instead.</p>
          )}
        </div>
      )}
    </div>
  );
}
