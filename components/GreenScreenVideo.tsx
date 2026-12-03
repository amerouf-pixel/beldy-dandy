"use client";

export default function GreenScreenVideo({
  className = "",
}: {
  className?: string;
}) {
  return (
    <div className={`relative ${className}`}>
      <video
        src="/pot.webm"
        autoPlay
        loop
        muted
        playsInline
        className="w-full h-auto pointer-events-none"
        style={{ maxWidth: "480px" }}
      />
    </div>
  );
}
