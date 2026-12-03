export default function FooterSection() {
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
        <div className="w-24 h-px bg-white/15" />

        {/* Signature 10JITAL Production */}
        <p className="font-lato text-[11px] tracking-[0.25em] uppercase text-white/45 text-center">
          © {new Date().getFullYear()} B&apos;eldy D&apos;andy · 10JITAL Production
        </p>
      </div>
    </footer>
  );
}
