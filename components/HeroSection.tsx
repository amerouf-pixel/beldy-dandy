"use client";
import Logo from "./Logo";
import GreenScreenVideo from "./GreenScreenVideo";

export default function HeroSection() {
  const handleScroll = () => {
    document.getElementById("pot")?.scrollIntoView({ behavior: "smooth" });
  };

  const whatsappUrl =
    "https://wa.me/212672233446?text=Bonjour%2C%20je%20souhaite%20commander%20du%20savon%20Beldi%20B%27eldy%20D%27andy%20%F0%9F%8C%BF";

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
        <div className="mb-5 drop-shadow-2xl">
          <Logo size={130} />
        </div>

        {/* Brand name */}
        <h1
          className="font-cormorant text-5xl md:text-7xl font-light tracking-widest mb-4"
          style={{ color: "#F5ECD7" }}
        >
          B&apos;eldy D&apos;andy
        </h1>

        {/* Gold separator */}
        <div className="flex items-center gap-3 mb-5">
          <div className="h-px w-16" style={{ backgroundColor: "#C9A84C" }} />
          <div
            className="w-1.5 h-1.5 rotate-45"
            style={{ backgroundColor: "#C9A84C" }}
          />
          <div className="h-px w-16" style={{ backgroundColor: "#C9A84C" }} />
        </div>

        {/* Tagline */}
        <p
          className="font-lato font-light text-base md:text-lg tracking-[0.2em] uppercase mb-8"
          style={{ color: "#F5ECD7", opacity: 0.9 }}
        >
          Le secret du hammam marocain, livré au Gabon
        </p>

        {/* CTA Button principal */}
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

        {/* Bouton Commander via WhatsApp (plus petit, juste en dessous) */}
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-flex items-center gap-2 font-lato font-normal tracking-widest uppercase text-xs px-6 py-2.5 transition-all duration-300 hover:scale-105"
          style={{
            backgroundColor: "#25D366",
            color: "#FFFFFF",
          }}
        >
          <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
            <path d="M20.52 3.48A11.86 11.86 0 0 0 12.05 0C5.5 0 .16 5.33.16 11.88c0 2.09.55 4.14 1.59 5.94L0 24l6.36-1.67a11.86 11.86 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.89 0-3.17-1.24-6.16-3.42-8.41zM12.05 21.77h-.01a9.86 9.86 0 0 1-5.03-1.38l-.36-.21-3.77.99 1.01-3.68-.23-.38a9.84 9.84 0 0 1-1.51-5.23c0-5.44 4.43-9.87 9.89-9.87 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.9 6.98c0 5.45-4.43 9.88-9.88 9.88zm5.42-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35z" />
          </svg>
          Commander via WhatsApp
        </a>

        {/* Bouton discret : Demander un devis */}
        <a
          href={devisWhatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2.5 font-lato font-light tracking-[0.2em] uppercase text-[11px] px-5 py-2 border transition-all duration-300 hover:opacity-100 opacity-75"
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
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span
          className="font-lato text-xs tracking-widest uppercase"
          style={{ color: "rgba(245,236,215,0.6)" }}
        >
          Découvrir
        </span>
        <div
          className="w-px h-8 animate-pulse"
          style={{ backgroundColor: "#C9A84C" }}
        />
      </div>
    </section>
  );
}
