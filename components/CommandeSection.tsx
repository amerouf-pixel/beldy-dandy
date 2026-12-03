"use client";
import { useEffect, useRef } from "react";
import Logo from "./Logo";

export default function CommandeSection() {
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

  const whatsappUrl =
    "https://wa.me/212672233446?text=Bonjour%2C%20je%20souhaite%20commander%20du%20savon%20Beldi%20B%27eldy%20D%27andy%20%F0%9F%8C%BF";

  const infos = [
    { label: "Poids", value: "1 kg" },
    { label: "Origine", value: "Maroc" },
    { label: "Composition", value: "100% naturel" },
    { label: "Livraison", value: "Gabon · Rapide" },
  ];

  return (
    <section
      id="commande"
      ref={sectionRef}
      className="py-28 px-6 md:px-12"
      style={{ backgroundColor: "#1a0d04" }}
    >
      <div className="max-w-4xl mx-auto text-center">
        <div className="fade-in flex justify-center mb-8">
          <Logo size={80} />
        </div>

        <div className="fade-in">
          <span
            className="font-lato text-xs tracking-[0.4em] uppercase block mb-4"
            style={{ color: "#C9A84C" }}
          >
            Commander
          </span>
          <h2
            className="font-cormorant text-4xl md:text-6xl font-light mb-6"
            style={{ color: "#F5ECD7" }}
          >
            Commencez votre rituel
          </h2>
          <p
            className="font-lato font-light text-sm leading-relaxed mb-10 max-w-xl mx-auto"
            style={{ color: "rgba(245,236,215,0.65)" }}
          >
            Authentique savon beldi marocain, fabriqué à la main et livré
            directement au Gabon. Commandez en toute simplicité via WhatsApp.
          </p>
        </div>

        {/* Product info grid */}
        <div className="fade-in grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {infos.map((info, i) => (
            <div
              key={i}
              className="p-4"
              style={{ border: "1px solid rgba(201,168,76,0.25)" }}
            >
              <p
                className="font-lato text-xs tracking-widest uppercase mb-1"
                style={{ color: "rgba(245,236,215,0.4)" }}
              >
                {info.label}
              </p>
              <p
                className="font-cormorant text-lg font-semibold"
                style={{ color: "#F5ECD7" }}
              >
                {info.value}
              </p>
            </div>
          ))}
        </div>

        {/* Price display */}
        <div className="fade-in mb-10">
          <div
            className="inline-flex flex-col items-center px-12 py-6"
            style={{
              border: "1.5px solid rgba(201,168,76,0.4)",
              backgroundColor: "rgba(201,168,76,0.07)",
            }}
          >
            <span
              className="font-lato text-xs tracking-[0.4em] uppercase mb-2"
              style={{ color: "rgba(245,236,215,0.5)" }}
            >
              Prix
            </span>
            <div className="flex items-baseline gap-2">
              <span
                className="font-cormorant text-6xl font-light"
                style={{ color: "#C9A84C" }}
              >
                10€
              </span>
              <span
                className="font-lato font-light text-sm"
                style={{ color: "rgba(245,236,215,0.6)" }}
              >
                / kg
              </span>
            </div>
            <span
              className="font-lato text-xs mt-2"
              style={{ color: "rgba(245,236,215,0.4)" }}
            >
              Livraison offerte au Gabon
            </span>
          </div>
        </div>

        {/* WhatsApp CTA */}
        <div className="fade-in flex flex-col items-center gap-4">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-10 py-5 font-lato font-light tracking-widest uppercase text-sm transition-all duration-300 hover:scale-105 hover:shadow-2xl"
            style={{
              backgroundColor: "#25D366",
              color: "#fff",
            }}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            Commander via WhatsApp
          </a>
          <p
            className="font-lato font-light text-xs"
            style={{ color: "rgba(245,236,215,0.3)" }}
          >
            Réponse garantie sous 24h
          </p>
        </div>
      </div>

      {/* Footer */}
      <div
        className="mt-24 pt-8 text-center"
        style={{ borderTop: "1px solid rgba(201,168,76,0.15)" }}
      >
        <p
          className="font-cormorant text-sm font-light"
          style={{ color: "rgba(245,236,215,0.3)" }}
        >
          © 2025 B&apos;eldy D&apos;andy · Tous droits réservés
        </p>
      </div>
    </section>
  );
}

