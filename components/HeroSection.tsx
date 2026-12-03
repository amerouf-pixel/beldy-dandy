"use client";
import Logo from "./Logo";
import GreenScreenVideo from "./GreenScreenVideo";

export default function HeroSection() {
  const handleScroll = () => {
    document.getElementById("pot")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      className="relative h-screen flex items-center justify-center overflow-hidden"
      id="hero"
    >
      {/* Fixed background video */}
      <div className="fixed inset-0 -z-10">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
        >
          <source src="/videos/fond.mp4" type="video/mp4" />
        </video>
        {/* Dark overlay for readability */}
        <div className="absolute inset-0 bg-black/40" />

        {/* Motif arabesque / zellige marocain doré */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none opacity-20"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern
              id="moroccan-arabesque"
              width="80"
              height="80"
              patternUnits="userSpaceOnUse"
            >
              {/* Courbes arabesques entrelacées */}
              <path
                d="M 40 0 Q 52 28 80 40 Q 52 52 40 80 Q 28 52 0 40 Q 28 28 40 0 Z"
                fill="none"
                stroke="#C9A84C"
                strokeWidth="0.9"
              />
              {/* Étoile marocaine à 8 branches (Rub el Hizb) */}
              <rect
                x="28"
                y="28"
                width="24"
                height="24"
                fill="none"
                stroke="#C9A84C"
                strokeWidth="0.8"
              />
              <rect
                x="28"
                y="28"
                width="24"
                height="24"
                transform="rotate(45 40 40)"
                fill="none"
                stroke="#C9A84C"
                strokeWidth="0.8"
              />
              {/* Point doré central et coins */}
              <circle cx="40" cy="40" r="2" fill="#C9A84C" />
              <circle cx="0" cy="0" r="2" fill="#C9A84C" />
              <circle cx="80" cy="0" r="2" fill="#C9A84C" />
              <circle cx="0" cy="80" r="2" fill="#C9A84C" />
              <circle cx="80" cy="80" r="2" fill="#C9A84C" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#moroccan-arabesque)" />
        </svg>
      </div>

      {/* Hero content */}
      <div className="relative z-10 flex flex-col items-center text-center px-4 max-w-3xl">
        {/* Logo */}
        <div className="mb-6 drop-shadow-2xl">
          <Logo size={140} />
        </div>

        {/* Brand name */}
        <h1
          className="font-cormorant text-5xl md:text-7xl font-light tracking-widest mb-4"
          style={{ color: "#F5ECD7" }}
        >
          B&apos;eldy D&apos;andy
        </h1>

        {/* Gold separator */}
        <div className="flex items-center gap-3 mb-6">
          <div className="h-px w-16" style={{ backgroundColor: "#C9A84C" }} />
          <div
            className="w-1.5 h-1.5 rotate-45"
            style={{ backgroundColor: "#C9A84C" }}
          />
          <div className="h-px w-16" style={{ backgroundColor: "#C9A84C" }} />
        </div>

        {/* Tagline */}
        <p
          className="font-lato font-light text-base md:text-lg tracking-[0.2em] uppercase mb-10"
          style={{ color: "#F5ECD7", opacity: 0.9 }}
        >
          Le secret du hammam marocain, livré au Gabon
        </p>

        {/* CTA Button */}
        <button
          onClick={handleScroll}
          className="font-lato font-light tracking-widest uppercase text-sm px-10 py-4 border transition-all duration-500 hover:scale-105"
          style={{
            borderColor: "#C9A84C",
            color: "#F5ECD7",
            backgroundColor: "rgba(201,168,76,0.15)",
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLButtonElement).style.backgroundColor =
              "#C9A84C";
            (e.currentTarget as HTMLButtonElement).style.color = "#3D1C02";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLButtonElement).style.backgroundColor =
              "rgba(201,168,76,0.15)";
            (e.currentTarget as HTMLButtonElement).style.color = "#F5ECD7";
          }}
        >
          Commander maintenant
        </button>
      </div>

      {/* Pot vidéo transparent à droite */}
      <div className="hidden md:block absolute right-8 lg:right-16 top-1/2 -translate-y-1/2 z-10 w-64 lg:w-80 pointer-events-none">
        <GreenScreenVideo className="drop-shadow-2xl float-anim" />
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span
          className="font-lato text-xs tracking-widest uppercase"
          style={{ color: "rgba(245,236,215,0.6)" }}
        >
          Découvrir
        </span>
        <div
          className="w-px h-10 animate-pulse"
          style={{ backgroundColor: "#C9A84C" }}
        />
      </div>
    </section>
  );
}
