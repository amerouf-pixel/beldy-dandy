"use client";
import { useState } from "react";

export default function FooterSection() {
  const [copied, setCopied] = useState(false);

  const handleShare = async (platform: "facebook" | "instagram" | "tiktok" | "youtube") => {
    const url = typeof window !== "undefined" ? window.location.href : "https://beldy-dandy-citrine.vercel.app";
    const text = "Découvrez B'eldy D'andy — Le secret du hammam marocain, livré au Gabon";

    if (platform === "facebook") {
      window.open(
        `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
        "_blank",
        "noopener,noreferrer"
      );
      return;
    }

    if (navigator.share) {
      try {
        await navigator.share({ title: "B'eldy D'andy", text, url });
        return;
      } catch {
        // L'utilisateur a annulé le partage natif
      }
    }

    if (navigator.clipboard) {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <footer
      className="relative z-10 border-t border-white/10 py-10 px-6"
      style={{ backgroundColor: "#140a03" }}
    >
      <div className="container mx-auto max-w-5xl flex flex-col items-center gap-8">
        {/* Emblèmes libres de droit en blanc discret */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-10 items-center justify-items-center text-white/55">
          {/* 1. Savoir-Faire Marocain */}
          <div className="flex flex-col items-center gap-2 text-center">
            <svg width="32" height="32" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.2">
              <rect x="11" y="11" width="18" height="18" />
              <rect x="11" y="11" width="18" height="18" transform="rotate(45 20 20)" />
              <circle cx="20" cy="20" r="2.2" fill="currentColor" />
            </svg>
            <span className="font-lato text-[10px] tracking-[0.2em] uppercase">
              Savoir-Faire Marocain
            </span>
          </div>

          {/* 2. Artisanat & Coopératives */}
          <div className="flex flex-col items-center gap-2 text-center">
            <svg width="32" height="32" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.2">
              <path d="M20 32 C20 20 20 12 20 8" strokeLinecap="round" />
              <path d="M20 24 C14 23 11 19 12 15 C16 15 19 19 20 24 Z" />
              <path d="M20 19 C26 18 29 14 28 10 C24 10 21 14 20 19 Z" />
              <circle cx="20" cy="20" r="16" strokeOpacity="0.4" />
            </svg>
            <span className="font-lato text-[10px] tracking-[0.2em] uppercase">
              Artisanat &amp; Coopératives
            </span>
          </div>

          {/* 3. Pont Maroc - Gabon */}
          <div className="flex flex-col items-center gap-2 text-center">
            <svg width="32" height="32" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.2">
              <circle cx="14" cy="20" r="7" />
              <circle cx="26" cy="20" r="7" />
              <path d="M18 14 Q20 10 22 14" strokeLinecap="round" />
              <path d="M18 26 Q20 30 22 26" strokeLinecap="round" />
            </svg>
            <span className="font-lato text-[10px] tracking-[0.2em] uppercase">
              Maroc · Gabon
            </span>
          </div>

          {/* 4. 100% Naturel & Fait Main */}
          <div className="flex flex-col items-center gap-2 text-center">
            <svg width="32" height="32" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.2">
              <circle cx="20" cy="20" r="15" strokeDasharray="2 2" />
              <circle cx="20" cy="20" r="11" />
              <path d="M15 20.5 L18.5 24 L25.5 16.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span className="font-lato text-[10px] tracking-[0.2em] uppercase">
              100% Naturel · Fait Main
            </span>
          </div>
        </div>

        {/* Séparateur discret */}
        <div className="w-full h-px bg-white/10" />

        {/* Barre basse : 10JITAL Production à gauche + Partage réseaux à droite */}
        <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-lato text-[11px] tracking-[0.25em] uppercase text-white/45 text-center sm:text-left">
            © {new Date().getFullYear()} B&apos;eldy D&apos;andy · 10JITAL Production
          </p>

          <div className="flex items-center gap-4 text-white/50">
            <span className="font-lato text-[10px] tracking-[0.2em] uppercase text-white/35">
              {copied ? "Lien copié !" : "Partager"}
            </span>

            {/* TikTok */}
            <button
              type="button"
              onClick={() => handleShare("tiktok")}
              aria-label="Partager sur TikTok"
              title="Partager sur TikTok"
              className="hover:text-white transition-colors"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
              </svg>
            </button>

            {/* Instagram */}
            <button
              type="button"
              onClick={() => handleShare("instagram")}
              aria-label="Partager sur Instagram"
              title="Partager sur Instagram"
              className="hover:text-white transition-colors"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </button>

            {/* Facebook */}
            <button
              type="button"
              onClick={() => handleShare("facebook")}
              aria-label="Partager sur Facebook"
              title="Partager sur Facebook"
              className="hover:text-white transition-colors"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
              </svg>
            </button>

            {/* YouTube */}
            <button
              type="button"
              onClick={() => handleShare("youtube")}
              aria-label="Partager sur YouTube"
              title="Partager sur YouTube"
              className="hover:text-white transition-colors"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.38.55A3.02 3.02 0 0 0 .5 6.19 31.6 31.6 0 0 0 0 12a31.6 31.6 0 0 0 .5 5.81 3.02 3.02 0 0 0 2.12 2.14c1.88.55 9.38.55 9.38.55s7.5 0 9.38-.55a3.02 3.02 0 0 0 2.12-2.14A31.6 31.6 0 0 0 24 12a31.6 31.6 0 0 0-.5-5.81zM9.75 15.52V8.48L15.82 12l-6.07 3.52z" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
