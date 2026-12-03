"use client";
import { useEffect, useRef } from "react";
import GreenScreenVideo from "./GreenScreenVideo";

export default function PotSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll(".fade-in").forEach((el, i) => {
              setTimeout(() => el.classList.add("visible"), i * 150);
            });
          }
        });
      },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const features = [
    {
      icon: "✦",
      label: "100% Naturel",
      desc: "Aucun conservateur, aucun additif chimique",
    },
    {
      icon: "✦",
      label: "100% Marocain",
      desc: "Fabriqué dans les régions de l'Authentique Maroc",
    },
    {
      icon: "✦",
      label: "Fait à la main",
      desc: "Chaque pot est préparé selon la tradition ancestrale",
    },
  ];

  return (
    <section
      id="pot"
      ref={sectionRef}
      className="relative min-h-screen flex items-center py-24 overflow-hidden"
      style={{ backgroundColor: "#1a0d04" }}
    >
      {/* Background texture */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 50%, #C9A84C 0%, transparent 50%)",
        }}
      />

      <div className="container mx-auto px-6 md:px-12 grid md:grid-cols-2 gap-12 items-center relative z-10">
        {/* Left — text */}
        <div className="order-2 md:order-1">
          <div className="fade-in">
            <span
              className="font-lato text-xs tracking-[0.4em] uppercase mb-4 block"
              style={{ color: "#C9A84C" }}
            >
              Origine &amp; Pureté
            </span>
            <h2
              className="font-cormorant text-4xl md:text-6xl font-light leading-tight mb-8"
              style={{ color: "#F5ECD7" }}
            >
              L&apos;essence du
              <br />
              <em className="gold-shimmer not-italic">savon beldi</em>
            </h2>
          </div>

          <div className="space-y-6">
            {features.map((f, i) => (
              <div
                key={i}
                className="fade-in flex items-start gap-4"
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <span
                  className="text-sm mt-1 flex-shrink-0"
                  style={{ color: "#C9A84C" }}
                >
                  {f.icon}
                </span>
                <div>
                  <p
                    className="font-cormorant text-xl font-semibold"
                    style={{ color: "#F5ECD7" }}
                  >
                    {f.label}
                  </p>
                  <p
                    className="font-lato font-light text-sm mt-0.5"
                    style={{ color: "rgba(245,236,215,0.6)" }}
                  >
                    {f.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Gold divider */}
          <div
            className="fade-in mt-10 h-px w-24"
            style={{ backgroundColor: "#C9A84C" }}
          />
          <p
            className="fade-in font-cormorant text-lg italic mt-4"
            style={{ color: "rgba(245,236,215,0.5)" }}
          >
            &ldquo;Un rituel millénaire, aujourd&apos;hui à votre portée&rdquo;
          </p>
        </div>

        {/* Right — pot video */}
        <div className="order-1 md:order-2 flex justify-center">
          <div className="fade-in float-anim">
            <GreenScreenVideo className="drop-shadow-2xl" />
          </div>
        </div>
      </div>
    </section>
  );
}
