import { motion, Variants } from "framer-motion";
import { useEffect, useState } from "react";

// Importar imágenes
import trabajador1 from "@/assets/images/trabajador1.jpg";
import trabajador2 from "@/assets/images/trabajador2.jpg";
import trabajador3 from "@/assets/images/trabajador3.jpg";
import trabajador4 from "@/assets/images/trabajador4.jpg";
import trabajador5 from "@/assets/images/trabajador5.jpg";
import trabajador6 from "@/assets/images/trabajador6.jpg";
import trabajador7 from "@/assets/images/trabajador7.jpg";
import trabajador8 from "@/assets/images/trabajador8.jpg";
import trabajador9 from "@/assets/images/trabajador9.jpg";
import trabajador10 from "@/assets/images/trabajador10.jpg";
import trabajador11 from "@/assets/images/trabajador11.jpg";
import trabajador12 from "@/assets/images/trabajador12.jpg";
import trabajador13 from "@/assets/images/trabajador13.jpg";

type ImageItem = {
  src: string;
  alt: string;
};

// Datos de carruseles con alt texts descriptivos
const carousel1Images: ImageItem[] = [
  { src: trabajador1, alt: "Técnico especializado revisando componentes de maquinaria pesada" },
  { src: trabajador2, alt: "Ingeniero realizando diagnóstico técnico en taller industrial" },
  { src: trabajador3, alt: "Equipo de mantenimiento trabajando en maquinaria Trackless" },
  { src: trabajador4, alt: "Especialista en reparación de sistemas hidráulicos" },
  { src: trabajador5, alt: "Técnico certificado realizando mantenimiento preventivo" },
];

const carousel2Images: ImageItem[] = [
  { src: trabajador6, alt: "Ensamblaje de componentes mecánicos para minería" },
  { src: trabajador7, alt: "Control de calidad en fabricación de repuestos industriales" },
  { src: trabajador8, alt: "Mantenimiento preventivo de maquinaria pesada" },
  { src: trabajador9, alt: "Soldadura especializada en componentes industriales" },
  { src: trabajador10, alt: "Revisión técnica de sistemas hidráulicos" },
  { src: trabajador11, alt: "Calibración de equipos mineros" },
  { src: trabajador12, alt: "Equipo técnico certificado en acción" },
  { src: trabajador13, alt: "Reparación especializada de motores industriales" },
];

// Animaciones tipadas correctamente
const fadeLeft: Variants = {
  hidden: { opacity: 0, x: -40 },
  visible: { 
    opacity: 1, 
    x: 0, 
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } 
  },
};

const viewport = { once: true, margin: "-100px" };

type CarouselRowProps = {
  images: ImageItem[];
  duration: number;
  height: string;
  reverse?: boolean;
};

const CarouselRow = ({ 
  images, 
  duration, 
  height,
  reverse = false 
}: CarouselRowProps) => {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mediaQuery.matches);
    
    const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener("change", handler);
    return () => mediaQuery.removeEventListener("change", handler);
  }, []);

  // Duplicar solo 2 veces en lugar de 3 (optimización)
  const duplicatedImages = [...images, ...images];

  return (
    <div className="overflow-hidden -mx-4 md:-mx-8 lg:mx-0">
      <div 
        className={`flex items-center gap-3 sm:gap-4 ${
          !prefersReducedMotion ? `animate-marquee-continuous ${reverse ? 'animate-marquee-reverse' : ''}` : ''
        }`}
        style={{ 
          animationDuration: !prefersReducedMotion ? `${duration}s` : undefined,
          width: 'max-content'
        }}
      >
        {duplicatedImages.map((img, idx) => (
          <div key={`${img.src}-${idx}`} className="shrink-0">
            <img
              src={img.src}
              alt={img.alt}
              sizes="(max-width: 768px) 150px, (max-width: 1280px) 250px, 300px"
              className={`${height} w-auto object-cover rounded-md select-none pointer-events-none`}
              draggable={false}
              loading="lazy"
              decoding="async"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

const TeamCarousel = () => {
  return (
    <section className="relative overflow-hidden py-4 xl:py-12 2xl:py-14 pb-14 xl:pb-20 2xl:pb-28 bg-[#F5FAFF]">
      <div className="container mx-auto px-4 md:px-8 relative z-20">
        {/* Texto - visible en móvil */}
        <div className="lg:hidden text-center mb-8">
          <motion.div
            variants={fadeLeft}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
          >
            <p className="text-xs uppercase tracking-[0.2em] text-blue-600 font-medium">
              Nuestro equipo
            </p>
            
            <h2 className="text-3xl xl:text-4xl 2xl:text-5xl font-heading font-bold text-gray-900 leading-tight">
              Conoce a los <span className="text-blue-600">expertos</span>
            </h2>
            
            <p className="text-gray-700 text-sm xl:text-base 2xl:text-lg leading-relaxed max-w-xs mx-auto pt-2">
              Profesionales con amplia experiencia en el sector minero e industrial, 
              comprometidos con la excelencia y la seguridad en cada operación.
            </p>
            
            <div className="w-12 h-[2px] bg-blue-600 mt-4 mx-auto" />
          </motion.div>
        </div>

        <div className="grid lg:grid-cols-12 gap-6 xl:gap-10 items-start">
          
          {/* Texto - visible solo en desktop */}
          <motion.div
            variants={fadeLeft}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            className="hidden lg:block lg:col-span-4 text-left"
          >
            <div className="space-y-3">
              <p className="text-xs uppercase tracking-[0.2em] text-blue-600 font-medium">
                Nuestro equipo
              </p>
              
              <h2 className="text-3xl xl:text-4xl 2xl:text-5xl font-heading font-bold text-gray-900 leading-tight">
                Conoce a los <span className="text-blue-600">expertos</span>
              </h2>
              
              <p className="text-gray-700 text-sm xl:text-base 2xl:text-lg leading-relaxed max-w-base pt-2">
                Profesionales con amplia experiencia en el sector minero e industrial, 
                comprometidos con la excelencia y la seguridad en cada operación.
              </p>
              
              <div className="w-12 h-[2px] bg-blue-600 mt-4" />
            </div>
          </motion.div>

          {/* Carrusel 1 */}
          <div className="lg:col-span-8">
            <CarouselRow
              images={carousel1Images}
              duration={140}
              height="h-36 xl:h-52 2xl:h-56"
            />
          </div>
        </div>

        {/* Carrusel 2 */}
        <div className="mt-6 sm:mt-8 xl:mt-10 2xl:mt-12">
          <CarouselRow
            images={carousel2Images}
            duration={140}
            height="h-36 xl:h-52 2xl:h-56"
            reverse
          />
        </div>
      </div>
    </section>
  );
};

export default TeamCarousel;