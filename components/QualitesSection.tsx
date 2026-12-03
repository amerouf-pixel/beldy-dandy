"use client";
import { useEffect, useRef } from "react";

export default function QualitesSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll(".fade-in").forEach((el, i) => {
              setTimeout(() => el.classList.add("visible"), i * 180);
            });
          }
        });
      },
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const cards = [
    {
      icon: (
        <svg viewBox="0 0 60 60" width="48" height="48" fill="none">
          <circle cx="30" cy="30" r="28" stroke="#C9A84C" strokeWidth="1.5" />
          <path
            d="M 30 10 C 18 10 10 20 10 30 C 10 42 18 50 30 50 C 42 50 50 42 50 30 C 50 20 42 10 30 10 Z"
            fill="none"
            stroke="#3D1C02"
            strokeWidth="1"
          />
          {/* olive branch motif */}
          <path
            d="M 22 38 Q 26 28 30 24 Q 34 28 38 38"
            stroke="#3D1C02"
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
          />
          <ellipse
            cx="26"
            cy="31"
            rx="4"
            ry="6"
            transform="rotate(-20 26 31)"
            fill="#C9A84C"
            fillOpacity="0.4"
            stroke="#3D1C02"
            strokeWidth="1"
          />
          <ellipse
            cx="34"
            cy="31"
            rx="4"
            ry="6"
            transform="rotate(20 34 31)"
            fill="#C9A84C"
            fillOpacity="0.4"
            stroke="#3D1C02"
            strokeWidth="1"
          />
          <circle cx="30" cy="24" r="2.5" fill="#3D1C02" />
        </svg>
      ),
      title: "Olive Pure",
      subtitle: "Huile d'olive vierge pressée à froid",
      desc: "Notre savon est élaboré à partir d'huile d'olive extra-vierge marocaine, source de douceur infinie pour votre peau.",
    },
    {
      icon: (
        <svg viewBox="0 0 60 60" width="48" height="48" fill="none">
          <circle cx="30" cy="30" r="28" stroke="#C9A84C" strokeWidth="1.5" />
          {/* Face/skin motif */}
          <path
            d="M 20 42 Q 30 48 40 42"
            stroke="#3D1C02"
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
          />
          {/* Sun rays */}
          {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
            <line
              key={i}
              x1={30 + 10 * Math.cos((angle * Math.PI) / 180)}
              y1={30 + 10 * Math.sin((angle * Math.PI) / 180)}
              x2={30 + 16 * Math.cos((angle * Math.PI) / 180)}
              y2={30 + 16 * Math.sin((angle * Math.PI) / 180)}
              stroke="#C9A84C"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          ))}
          <circle cx="30" cy="30" r="8" fill="#C9A84C" fillOpacity="0.3" stroke="#3D1C02" strokeWidth="1.5" />
        </svg>
      ),
      title: "Peau Lumineuse",
      subtitle: "Éclat naturel garanti",
      desc: "Riche en antioxydants et en vitamines, notre savon beldi révèle l'éclat naturel de votre peau dès la première utilisation.",
    },
    {
      icon: (
        <svg viewBox="0 0 60 60" width="48" height="48" fill="none">
          <circle cx="30" cy="30" r="28" stroke="#C9A84C" strokeWidth="1.5" />
          {/* Geometric moroccan star */}
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
            const a = (i * 45 * Math.PI) / 180;
            const r1 = 18, r2 = 10;
            const x1 = 30 + r1 * Math.cos(a);
            const y1 = 30 + r1 * Math.sin(a);
            const a2 = ((i * 45 + 22.5) * Math.PI) / 180;
            const x2 = 30 + r2 * Math.cos(a2);
            const y2 = 30 + r2 * Math.sin(a2);
            return (
              <line
                key={i}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke="#3D1C02"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            );
          })}
          <polygon
            points={[0, 1, 2, 3, 4, 5, 6, 7]
              .map((i) => {
                const a = (i * 45 * Math.PI) / 180;
                const r = i % 2 === 0 ? 18 : 10;
                return `${30 + r * Math.cos(a)},${30 + r * Math.sin(a)}`;
              })
              .join(" ")}
            fill="#C9A84C"
            fillOpacity="0.3"
            stroke="#C9A84C"
            strokeWidth="1"
          />
        </svg>
      ),
      title: "Rituel Ancestral",
      subtitle: "Tradition marocaine séculaire",
      desc: "Chaque pot est préparé selon les recettes transmises de génération en génération dans les familles d'artisans marocains.",
    },
  ];

  return (
    <section
      id="qualites"
      ref={sectionRef}
      className="py-28 px-6 md:px-12"
      style={{ backgroundColor: "#F5ECD7" }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-20">
          <div className="fade-in">
            <span
              className="font-lato text-xs tracking-[0.4em] uppercase block mb-4"
              style={{ color: "#C9A84C" }}
            >
              Nos engagements
            </span>
            <h2
              className="font-cormorant text-4xl md:text-6xl font-light"
              style={{ color: "#3D1C02" }}
            >
              Pourquoi choisir
              <br />
              B&apos;eldy D&apos;andy ?
            </h2>
            <div className="flex items-center justify-center gap-3 mt-6">
              <div className="h-px w-12" style={{ backgroundColor: "#C9A84C" }} />
              <div
                className="w-1.5 h-1.5 rotate-45"
                style={{ backgroundColor: "#C9A84C" }}
              />
              <div className="h-px w-12" style={{ backgroundColor: "#C9A84C" }} />
            </div>
          </div>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {cards.map((card, i) => (
            <div
              key={i}
              className="fade-in group text-center p-10 border border-transparent hover:border-or/40 transition-all duration-500"
              style={{
                borderColor: "rgba(201,168,76,0.2)",
                backgroundColor: "rgba(255,255,255,0.4)",
              }}
            >
              <div className="flex justify-center mb-6">{card.icon}</div>
              <h3
                className="font-cormorant text-2xl font-semibold mb-1"
                style={{ color: "#3D1C02" }}
              >
                {card.title}
              </h3>
              <p
                className="font-lato text-xs tracking-widest uppercase mb-4"
                style={{ color: "#C9A84C" }}
              >
                {card.subtitle}
              </p>
              <p
                className="font-lato font-light text-sm leading-relaxed"
                style={{ color: "rgba(61,28,2,0.7)" }}
              >
                {card.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
