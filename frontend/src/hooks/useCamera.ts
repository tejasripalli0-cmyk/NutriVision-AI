import { useCallback, useEffect, useRef, useState } from "react";

export type CameraStatus = "idle" | "starting" | "live" | "error";

function describe(err: unknown): string {
  switch ((err as DOMException)?.name) {
    case "NotAllowedError": case "SecurityError":
      return "Camera access was blocked. Allow camera permission in your browser's address bar, then try again.";
    case "NotFoundError": case "OverconstrainedError": case "DevicesNotFoundError":
      return "No camera was found on this device. You can upload a photo instead.";
    case "NotReadableError": case "AbortError":
      return "The camera is busy or unavailable. Close other apps using it and try again.";
    default: return "The camera could not be started. You can upload a photo instead.";
  }
}

export function useCamera() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const [status, setStatus] = useState<CameraStatus>("idle");
  const [error, setError] = useState<string | null>(null);

  const hasApi = typeof navigator !== "undefined" && !!navigator.mediaDevices?.getUserMedia;
  const secure = typeof window === "undefined" || window.isSecureContext;

  const stop = useCallback(() => {
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
    if (videoRef.current) videoRef.current.srcObject = null;
    setStatus("idle");
  }, []);

  const start = useCallback(async () => {
    setError(null);
    if (!hasApi || !secure) {
      setStatus("error");
      setError(!secure
        ? "Camera access needs a secure connection (HTTPS or localhost). Open the app at http://localhost:5173."
        : "This browser doesn't support camera access. Please upload a photo instead.");
      return;
    }
    setStatus("starting");
    try {
      let stream: MediaStream;
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: { ideal: "environment" }, width: { ideal: 1280 }, height: { ideal: 960 } }, audio: false });
      } catch (e) {
        if ((e as DOMException).name === "OverconstrainedError") stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
        else throw e;
      }
      streamRef.current = stream;
      const v = videoRef.current;
      if (v) { v.srcObject = stream; await v.play().catch(() => undefined); }
      setStatus("live");
    } catch (e) {
      streamRef.current?.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
      setStatus("error");
      setError(describe(e));
    }
  }, [hasApi, secure]);

  /** Grabs the current frame as a JPEG blob (max 1280 px wide). */
  const capture = useCallback(async (): Promise<Blob | null> => {
    const v = videoRef.current;
    if (!v || !v.videoWidth) return null;
    const scale = Math.min(1, 1280 / v.videoWidth);
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(v.videoWidth * scale);
    canvas.height = Math.round(v.videoHeight * scale);
    canvas.getContext("2d")!.drawImage(v, 0, 0, canvas.width, canvas.height);
    return new Promise((res) => canvas.toBlob(res, "image/jpeg", 0.92));
  }, []);

  useEffect(() => () => { streamRef.current?.getTracks().forEach((t) => t.stop()); }, []);

  return { videoRef, status, error, supported: hasApi && secure, start, stop, capture };
}
