import { motion, Variants } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useEffect, useState, useMemo } from "react";
import heroImg from "@/assets/images/home/hero.png";
import heroMobile from "@/assets/images/home/hero-movil.png";
import WhatsAppButton from "@/components/ui/WhatsAppButton";

const WHATSAPP_NUMBER = "51941113500";

// Estructura limpia y mantenible
const titleLines = [
  { text: "Repuestos" },
  { text: "Para ", highlight: "Maquinaria" },
  { highlight: "Pesada" }
];

const HeroSection = () => {
  const [shouldReduceMotion, setShouldReduceMotion] = useState(false);

  // SSR-safe + accesibilidad
  useEffect(() => {
    if (typeof window === "undefined") return;

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setShouldReduceMotion(mediaQuery.matches);

    const handler = (e: MediaQueryListEvent) => setShouldReduceMotion(e.matches);
    mediaQuery.addEventListener("change", handler);

    return () => mediaQuery.removeEventListener("change", handler);
  }, []);

  // Animaciones (solo si no reduce motion)
  const titleAnimation: Variants | null = useMemo(() => {
    if (shouldReduceMotion) return null;
    return {
      hidden: { opacity: 0, y: 60 },
      visible: { opacity: 1, y: 0, transition: { duration: 0.8 } }
    };
  }, [shouldReduceMotion]);

  const textAnimation: Variants | null = useMemo(() => {
    if (shouldReduceMotion) return null;
    return {
      hidden: { opacity: 0, y: 25 },
      visible: { opacity: 1, y: 0, transition: { delay: 0.3 } }
    };
  }, [shouldReduceMotion]);

  const buttonsAnimation: Variants | null = useMemo(() => {
    if (shouldReduceMotion) return null;
    return {
      hidden: { opacity: 0, y: 25 },
      visible: { opacity: 1, y: 0, transition: { delay: 0.5 } }
    };
  }, [shouldReduceMotion]);

  // Componentes dinámicos (sin duplicación)
  const Heading = titleAnimation ? motion.h1 : "h1";
  const Paragraph = textAnimation ? motion.p : "p";
  const ButtonsWrapper = buttonsAnimation ? motion.div : "div";

  return (
    <section
      className="relative min-h-screen w-full overflow-hidden pt-safe"
      role="banner"
    >
      {/* BACKGROUND */}
      <div className="absolute inset-0">
        <picture>
          <source media="(min-width: 1280px)" srcSet={heroImg} />
          <img
            src={heroMobile}
            alt="Maquinaria pesada industrial en operación - VyR Maquinarias"
            className="w-full h-full object-cover object-center"
            width="1920"
            height="1080"
            loading="eager"
            fetchPriority="high"
            decoding="async"
            sizes="100vw"
            style={{ contentVisibility: "auto" }}
          />
        </picture>

        {/* Overlay mejorado */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black/90 xl:from-black/20 xl:via-transparent xl:to-black/50" />
      </div>

      {/* CONTENIDO */}
      <div className="relative z-20 min-h-screen flex items-center xl:items-end pb-40 sm:pb-48 md:pb-56 xl:pb-14 2xl:pb-28">
        <div className="w-full mx-auto px-4 md:px-6 xl:px-10 2xl:px-14">
          <div className="max-w-[700px] xl:max-w-[800px] 2xl:max-w-[900px] text-center lg:text-left mx-auto lg:mx-0">

            {/* Línea superior */}
            <motion.div
              initial={!shouldReduceMotion ? { width: 0 } : { width: 70 }}
              animate={{ width: 70 }}
              transition={!shouldReduceMotion ? { duration: 0.7 } : undefined}
              className="h-[2px] bg-blue-400 w-[70px] mb-6 mx-auto lg:mx-0"
            />

            {/* TÍTULO */}
            <Heading
              {...(titleAnimation && {
                variants: titleAnimation,
                initial: "hidden",
                animate: "visible"
              })}
              aria-label="Repuestos para maquinaria pesada"
              className="font-extrabold uppercase text-white leading-[1.1] md:leading-[1.05] tracking-tight"
            >
              {titleLines.map((line, idx) => (
                <span
                  key={idx}
                  className="block text-[45px] md:text-[56px] xl:text-[70px] 2xl:text-[95px]"
                >
                  {line.text && <span>{line.text}</span>}
                  {line.highlight && (
                    <span className="bg-gradient-to-r from-blue-600 via-blue-400 to-blue-600 bg-clip-text text-transparent">
                      {line.highlight}
                    </span>
                  )}
                </span>
              ))}
            </Heading>

            {/* DESCRIPCIÓN */}
            <Paragraph
              {...(textAnimation && {
                variants: textAnimation,
                initial: "hidden",
                animate: "visible"
              })}
              className="text-white/80 mt-2 text-base xl:text-base 2xl:text-lg max-w-sm md:max-w-md xl:max-w-xl mx-auto lg:mx-0"
            >
              Soluciones confiables para el sector minero e industrial.
              Calidad, compromiso y experiencia en cada operación.
            </Paragraph>

            {/* BOTONES */}
            <ButtonsWrapper
              {...(buttonsAnimation && {
                variants: buttonsAnimation,
                initial: "hidden",
                animate: "visible"
              })}
              className="mt-10 md:mt-8 xl:mt-8 2xl:mt-16 flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start"
            >
              <Link
                to="/repuestos"
                aria-label="Ver catálogo de repuestos industriales para maquinaria pesada"
                className="group relative overflow-hidden inline-flex items-center gap-2 px-6 py-2.5 xl:py-3 text-sm font-semibold border border-blue-500 text-white bg-blue-600/20 backdrop-blur-sm"
              >
                <span className="absolute inset-0 bg-blue-600 translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-500" />
                <span className="relative z-10 group-hover:text-white transition-colors">
                  VER CATÁLOGO
                </span>
                <ArrowRight className="relative z-10 group-hover:translate-x-1 group-hover:text-white transition-all" size={14} />
              </Link>

              <WhatsAppButton
                phoneNumber={WHATSAPP_NUMBER}
                variant="cta"
                text="CONTÁCTANOS"
              />
            </ButtonsWrapper>

          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;