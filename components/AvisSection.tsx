"use client";
import { useEffect, useRef } from "react";

function StarRating() {
  return (
    <div className="flex gap-1 mb-4">
      {[1, 2, 3, 4, 5].map((s) => (
        <svg key={s} width="14" height="14" viewBox="0 0 24 24" fill="#C9A84C">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
    </div>
  );
}

export default function AvisSection() {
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

  const avis = [
    {
      nom: "Fatoumata K.",
      ville: "Libreville, Gabon",
      initials: "FK",
      texte:
        "Un vrai coup de cœur ! Ma peau n'a jamais été aussi douce. Je l'utilise avec mon kessa et le résultat est bluffant. Je recommande à toutes mes amies !",
      date: "Novembre 2024",
    },
    {
      nom: "Marie-Ange O.",
      ville: "Port-Gentil, Gabon",
      initials: "MO",
      texte:
        "J'avais essayé plusieurs savons beldi avant, mais celui-ci est vraiment différent. L'odeur est subtile, la texture est parfaite. Ma peau est lumineuse comme jamais !",
      date: "Octobre 2024",
    },
    {
      nom: "Sandrine M.",
      ville: "Franceville, Gabon",
      initials: "SM",
      texte:
        "Livraison rapide, emballage soigné et produit authentique. Mon mari a commencé à en utiliser lui aussi ! Merci B'eldy D'andy pour ce trésor marocain.",
      date: "Décembre 2024",
    },
  ];

  return (
    <section
      id="avis"
      ref={sectionRef}
      className="py-28 px-6 md:px-12"
      style={{ backgroundColor: "#F5ECD7" }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-20">
          <div className="fade-in">
            <span
              className="font-lato text-xs tracking-[0.4em] uppercase block mb-4"
              style={{ color: "#C9A84C" }}
            >
              Témoignages
            </span>
            <h2
              className="font-cormorant text-4xl md:text-6xl font-light"
              style={{ color: "#3D1C02" }}
            >
              Ce qu&apos;elles en disent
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

        {/* Avis cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {avis.map((a, i) => (
            <div
              key={i}
              className="fade-in group p-8 relative overflow-hidden transition-all duration-500 hover:shadow-xl"
              style={{
                backgroundColor: "#fff",
                borderTop: "3px solid #C9A84C",
              }}
            >
              {/* Quote mark */}
              <div
                className="absolute -top-2 right-6 font-cormorant text-8xl leading-none select-none"
                style={{ color: "rgba(201,168,76,0.15)" }}
              >
                "
              </div>

              <StarRating />

              <p
                className="font-lato font-light text-sm leading-relaxed mb-6 relative z-10"
                style={{ color: "rgba(61,28,2,0.75)" }}
              >
                &ldquo;{a.texte}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center font-cormorant font-semibold text-sm flex-shrink-0"
                  style={{
                    backgroundColor: "#3D1C02",
                    color: "#F5ECD7",
                  }}
                >
                  {a.initials}
                </div>
                <div>
                  <p
                    className="font-cormorant font-semibold text-base leading-tight"
                    style={{ color: "#3D1C02" }}
                  >
                    {a.nom}
                  </p>
                  <p
                    className="font-lato text-xs"
                    style={{ color: "rgba(61,28,2,0.5)" }}
                  >
                    {a.ville} · {a.date}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
