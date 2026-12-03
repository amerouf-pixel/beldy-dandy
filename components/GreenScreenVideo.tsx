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
        style={{
          maxWidth: "480px",
          WebkitMaskImage:
            "radial-gradient(ellipse 60% 56% at 50% 47%, black 65%, transparent 96%)",
          maskImage:
            "radial-gradient(ellipse 60% 56% at 50% 47%, black 65%, transparent 96%)",
        }}
      />
    </div>
  );
}
