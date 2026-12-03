"use client";
import { useEffect, useRef } from "react";

export default function RecetteSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll(".fade-in").forEach((el, i) => {
              setTimeout(() => el.classList.add("visible"), i * 200);
            });
          }
        });
      },
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const steps = [
    {
      num: "01",
      title: "Humidifier",
      desc: "Mouillez généreusement votre peau à l'eau tiède. Laissez la vapeur ouvrir vos pores.",
      icon: (
        <svg viewBox="0 0 50 50" width="40" height="40" fill="none">
          <path
            d="M 25 8 Q 25 8 20 20 Q 15 32 25 38 Q 35 32 30 20 Q 25 8 25 8 Z"
            fill="#3D1C02"
            fillOpacity="0.15"
            stroke="#3D1C02"
            strokeWidth="1.5"
          />
          {[1, 2, 3].map((i) => (
            <path
              key={i}
              d={`M ${15 + i * 5} ${42 + i} Q ${15 + i * 5} ${38 + i} ${17 + i * 5} ${36 + i}`}
              stroke="#C9A84C"
              strokeWidth="1.5"
              fill="none"
              strokeLinecap="round"
            />
          ))}
        </svg>
      ),
    },
    {
      num: "02",
      title: "Appliquer",
      desc: "Étalez le savon beldi sur tout le corps en couche fine et homogène.",
      icon: (
        <svg viewBox="0 0 50 50" width="40" height="40" fill="none">
          <circle cx="25" cy="22" r="12" fill="#3D1C02" fillOpacity="0.1" stroke="#3D1C02" strokeWidth="1.5" />
          <path
            d="M 18 32 Q 20 42 25 44 Q 30 42 32 32"
            stroke="#C9A84C"
            strokeWidth="1.5"
            fill="none"
            strokeLinecap="round"
          />
          <circle cx="25" cy="22" r="4" fill="#C9A84C" fillOpacity="0.5" stroke="#3D1C02" strokeWidth="1" />
        </svg>
      ),
    },
    {
      num: "03",
      title: "Masser",
      desc: "Massez en mouvements circulaires. Laissez agir 5 à 10 minutes pour un effet gommage optimal.",
      icon: (
        <svg viewBox="0 0 50 50" width="40" height="40" fill="none">
          <path
            d="M 15 15 Q 25 10 35 15 Q 40 25 35 35 Q 25 40 15 35 Q 10 25 15 15 Z"
            fill="#3D1C02"
            fillOpacity="0.1"
            stroke="#3D1C02"
            strokeWidth="1.5"
          />
          {[0, 60, 120, 180, 240, 300].map((a, i) => {
            const rad = (a * Math.PI) / 180;
            return (
              <line
                key={i}
                x1={25 + 6 * Math.cos(rad)}
                y1={25 + 6 * Math.sin(rad)}
                x2={25 + 11 * Math.cos(rad)}
                y2={25 + 11 * Math.sin(rad)}
                stroke="#C9A84C"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            );
          })}
          <circle cx="25" cy="25" r="4" fill="#C9A84C" fillOpacity="0.6" />
        </svg>
      ),
    },
    {
      num: "04",
      title: "Rincer",
      desc: "Rincez abondamment à l'eau claire. Votre peau est douce, lumineuse et parfumée.",
      icon: (
        <svg viewBox="0 0 50 50" width="40" height="40" fill="none">
          {[0, 1, 2, 3, 4].map((i) => (
            <path
              key={i}
              d={`M ${10 + i * 7} 15 Q ${12 + i * 7} 25 ${10 + i * 7} 35`}
              stroke={i % 2 === 0 ? "#3D1C02" : "#C9A84C"}
              strokeWidth="1.5"
              fill="none"
              strokeLinecap="round"
            />
          ))}
          <path
            d="M 8 38 Q 25 44 42 38"
            stroke="#C9A84C"
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
          />
        </svg>
      ),
    },
  ];

  return (
    <section
      id="recette"
      ref={sectionRef}
      className="py-28 px-6 md:px-12"
      style={{ backgroundColor: "#2a1206" }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-20">
          <div className="fade-in">
            <span
              className="font-lato text-xs tracking-[0.4em] uppercase block mb-4"
              style={{ color: "#C9A84C" }}
            >
              Mode d&apos;emploi
            </span>
            <h2
              className="font-cormorant text-4xl md:text-6xl font-light"
              style={{ color: "#F5ECD7" }}
            >
              Le rituel du gommage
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

        {/* Steps */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 relative">
          {/* Connecting line (desktop only) */}
          <div
            className="hidden md:block absolute top-14 left-[12.5%] right-[12.5%] h-px"
            style={{ backgroundColor: "rgba(201,168,76,0.3)" }}
          />

          {steps.map((step, i) => (
            <div
              key={i}
              className="fade-in flex flex-col items-center text-center group"
            >
              {/* Number circle */}
              <div
                className="w-28 h-28 rounded-full flex flex-col items-center justify-center mb-6 relative z-10 transition-all duration-500 group-hover:scale-105"
                style={{
                  border: "1.5px solid rgba(201,168,76,0.4)",
                  backgroundColor: "rgba(201,168,76,0.07)",
                }}
              >
                <div className="mb-1">{step.icon}</div>
                <span
                  className="font-lato text-xs font-light"
                  style={{ color: "#C9A84C" }}
                >
                  {step.num}
                </span>
              </div>

              <h3
                className="font-cormorant text-xl font-semibold mb-3"
                style={{ color: "#F5ECD7" }}
              >
                {step.title}
              </h3>
              <p
                className="font-lato font-light text-xs leading-relaxed"
                style={{ color: "rgba(245,236,215,0.55)" }}
              >
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
