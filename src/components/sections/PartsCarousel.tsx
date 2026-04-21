import { motion, useInView, Variants } from "framer-motion";
import { ChevronLeft, ChevronRight, Package } from "lucide-react";
import useEmblaCarousel from "embla-carousel-react";
import { useCallback, useRef } from "react";
import { Link } from "react-router-dom";

import repuesto1 from "@/assets/images/home/repuestos/repuesto1.jpg";
import repuesto2 from "@/assets/images/home/repuestos/repuesto2.jpg";
import repuesto3 from "@/assets/images/home/repuestos/repuesto3.jpg";
import repuesto4 from "@/assets/images/home/repuestos/repuesto4.jpg";
import repuesto5 from "@/assets/images/home/repuestos/repuesto5.jpg";
import repuesto6 from "@/assets/images/home/repuestos/repuesto6.jpg";
import repuesto7 from "@/assets/images/home/repuestos/repuesto7.jpg";
import repuesto8 from "@/assets/images/home/repuestos/repuesto8.jpg";

/* ================= TYPES ================= */
interface Part {
  name: string;
  brand: string;
  partNumber?: string;
  img: string;
}

/* ================= DATA ================= */
const featuredParts: Part[] = [
  { name: "Holder Set", brand: "Epiroc", partNumber: "3128 3140 12", img: repuesto1 },
  { name: "Thread Insert", brand: "Epiroc", img: repuesto2 },
  { name: "Hose Drum", brand: "Epiroc", partNumber: "3128 0475 10", img: repuesto3 },
  { name: "Return Rope", brand: "Epiroc", partNumber: "3128 0551 01", img: repuesto4 },
  { name: "Cradle Plate", brand: "Epiroc", partNumber: "3128 0782 58", img: repuesto5 },
  { name: "Dowel", brand: "Epiroc", partNumber: "3128 3037 03", img: repuesto6 },
  { name: "Profile", brand: "Epiroc", partNumber: "3128 0893 00", img: repuesto7 },
  { name: "Cradle", brand: "Epiroc", partNumber: "3128 3061 74", img: repuesto8 },
];

/* ================= ANIMATION ================= */
const carouselAnimation: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.5 } 
  },
};

/* ================= COMPONENT ================= */
const PartsCarousel = () => {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "start",
    containScroll: "trimSnaps", // 🔥 evita que se vean pegados
  });

  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  return (
    <section
      ref={sectionRef}
      id="repuestos"
      className="relative py-12 xl:py-14 2xl:py-16 px-4 md:px-8 overflow-hidden bg-bg-light"
    >
      <div className="container mx-auto relative z-10">

        {/* HEADER */}
        <div className="flex items-end justify-between mb-14 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-2 text-blue-600 mb-6">
              <Package size={14} />
              <span className="text-xs uppercase tracking-[0.2em] font-medium">
                Catálogo
              </span>
            </div>

            <h2 className="text-3xl xl:text-4xl 2xl:text-5xl font-heading font-bold text-gray-900">
              Nuestros{" "}
              <span className="text-blue-600">Repuestos</span>
            </h2>
          </div>

          {/* CONTROLES */}
          <div className="flex gap-2">
            <button
              type="button"
              onClick={scrollPrev}
              aria-label="Anterior"
              className="group relative overflow-hidden w-12 h-12 rounded-lg border border-gray-300 bg-white hover:border-blue-600 transition-all duration-300"
            >
              <span className="absolute inset-0 bg-blue-600 -translate-x-full group-hover:translate-x-0 transition-transform duration-500" />
              <ChevronLeft className="relative z-10 mx-auto text-gray-700 group-hover:text-white" size={20} />
            </button>

            <button
              type="button"
              onClick={scrollNext}
              aria-label="Siguiente"
              className="group relative overflow-hidden w-12 h-12 rounded-lg border border-gray-300 bg-white hover:border-blue-600 transition-all duration-300"
            >
              <span className="absolute inset-0 bg-blue-600 translate-x-full group-hover:translate-x-0 transition-transform duration-500" />
              <ChevronRight className="relative z-10 mx-auto text-gray-700 group-hover:text-white" size={20} />
            </button>
          </div>
        </div>

        {/* CAROUSEL */}
        <motion.div
          variants={carouselAnimation}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <div className="overflow-hidden" ref={emblaRef}>
            {/* 🔥 padding lateral para que no se pegue */}
            <div className="flex gap-4 px-3">
              {featuredParts.map((part, index) => (
                <div
                  key={part.partNumber ?? `${part.name}-${index}`}
                  className="flex-[0_0_70%] sm:flex-[0_0_45%] md:flex-[0_0_22%]"
                >
                  <div className="group cursor-pointer">
                    
                    <div className="relative aspect-square rounded-lg overflow-hidden border border-gray-200 bg-white hover:border-blue-500/40 hover:shadow-lg transition-all duration-500">
                      <img
                        src={part.img}
                        alt={`${part.brand} ${part.name} - Repuesto para maquinaria pesada`}
                        loading="lazy"
                        decoding="async"
                        width={300}
                        height={300}
                        className="w-full h-full object-cover transition duration-700"
                      />
                      
                      <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-blue-500 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-left" />
                    </div>

                    {/* INFO */}
                    <div className="mt-3">
                      <p className="text-xs uppercase tracking-[0.2em] text-blue-600 font-medium">
                        {part.brand}
                      </p>

                      <h3 className="text-sm 2xl:text-base font-heading font-semibold text-gray-900">
                        {part.name}
                      </h3>

                      <p className="text-sm 2xl:text-base text-gray-700 font-medium">
                        {part.partNumber ?? "Consultar"}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* BOTÓN */}
        <div className="text-center mt-12">
          <Link
            to="/repuestos"
            aria-label="Ver catálogo completo de repuestos para maquinaria pesada"
            className="group relative overflow-hidden inline-flex items-center gap-2 px-6 py-2.5 xl:py-3 text-sm xl:text-[14px] font-semibold border border-blue-500 text-blue-500 transition-all duration-300"
          >
            <span className="absolute inset-0 bg-blue-600 translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-500" />
            <span className="relative z-10 group-hover:text-white transition-colors">
              VER CATÁLOGO COMPLETO
            </span>
          </Link>
        </div>

      </div>
    </section>
  );
};

export default PartsCarousel;