"use client";
import { useEffect, useRef } from "react";

const MAX_SIZE = 720; // cap canvas for performance

export default function GreenScreenVideo({
  className = "",
}: {
  className?: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);
  const initialized = useRef(false);
  const scale = useRef(1);

  useEffect(() => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas) return;

    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    const setDimensions = () => {
      const vw = video.videoWidth || 640;
      const vh = video.videoHeight || 480;
      scale.current = Math.min(1, MAX_SIZE / Math.max(vw, vh));
      canvas.width = Math.round(vw * scale.current);
      canvas.height = Math.round(vh * scale.current);
      initialized.current = true;
    };

    const processFrame = () => {
      if (!video.paused && !video.ended && initialized.current) {
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const data = imageData.data;

        for (let i = 0; i < data.length; i += 4) {
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];

          // Chroma-key: green dominates
          if (
            g > 80 &&
            g > r * 1.25 &&
            g > b * 1.25 &&
            g - r > 25 &&
            g - b > 20
          ) {
            data[i + 3] = 0;
          }
        }

        ctx.putImageData(imageData, 0, 0);
      }
      animRef.current = requestAnimationFrame(processFrame);
    };

    const handleMetadata = () => setDimensions();
    const handlePlay = () => {
      if (!initialized.current) setDimensions();
      cancelAnimationFrame(animRef.current);
      animRef.current = requestAnimationFrame(processFrame);
    };

    video.addEventListener("loadedmetadata", handleMetadata);
    video.addEventListener("play", handlePlay);

    if (!video.paused) {
      setDimensions();
      animRef.current = requestAnimationFrame(processFrame);
    }

    return () => {
      cancelAnimationFrame(animRef.current);
      video.removeEventListener("loadedmetadata", handleMetadata);
      video.removeEventListener("play", handlePlay);
    };
  }, []);

  return (
    <div className={`relative ${className}`}>
      <video
        ref={videoRef}
        src="/videos/pot.mp4"
        autoPlay
        loop
        muted
        playsInline
        style={{ display: "none" }}
      />
      <canvas
        ref={canvasRef}
        className="w-full h-auto"
        style={{ maxWidth: "480px" }}
      />
    </div>
  );
}
