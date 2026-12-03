"use client";
import Logo from "./Logo";
import GreenScreenVideo from "./GreenScreenVideo";

export default function HeroSection() {
  const handleScroll = () => {
    document.getElementById("pot")?.scrollIntoView({ behavior: "smooth" });
  };

  const devisWhatsappUrl =
    "https://wa.me/212672233446?text=Bonjour%2C%20je%20souhaite%20demander%20un%20devis%20pour%20du%20savon%20Beldi%20B%27eldy%20D%27andy.";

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

        {/* Bouton discret : Demander un devis */}
        <a
          href={devisWhatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 font-lato font-light tracking-[0.2em] uppercase text-xs px-6 py-2.5 border transition-all duration-300 hover:opacity-100 opacity-80"
          style={{
            borderColor: "rgba(245,236,215,0.35)",
            color: "#F5ECD7",
            backgroundColor: "rgba(0,0,0,0.2)",
          }}
        >
          Demander un devis
        </a>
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
