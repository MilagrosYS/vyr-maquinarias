import { motion, Variants } from "framer-motion";
import { Shield, Wrench, Users, Zap, User } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import aboutImg1 from "@/assets/images/home/nosotros/about1.jpg";
import aboutImg2 from "@/assets/images/home/nosotros/about2.jpg";

// Tipado correcto y específico para lucide-react
interface ValueItem {
  icon: LucideIcon;
  label: string;
  desc: string;
}

const values: ValueItem[] = [
  { icon: Shield, label: "Seguridad", desc: "Seguridad en cada operación" },
  { icon: Wrench, label: "Experiencia Técnica", desc: "Especialistas con años de trayectoria." },
  { icon: Users, label: "Soporte especializado", desc: "Acompañamiento técnico continuo" },
  { icon: Zap, label: "Eficiencia", desc: "Soluciones rápidas y efectivas" },
];

// Animaciones tipadas correctamente
const fadeLeft: Variants = {
  hidden: { opacity: 0, x: -50 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
  },
};

const fadeRight: Variants = {
  hidden: { opacity: 0, x: 50 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
  },
};

// Viewport reutilizable (mejora del segundo)
const viewport = { once: true, amount: 0.3 };

const AboutSection = () => {
  return (
    <section className="relative py-20 xl:py-24 2xl:py-28 px-4 md:px-8 overflow-hidden bg-bg-light">
      <div className="container mx-auto">
        <div className="grid md:grid-cols-2 gap-20 xl:gap-28 items-center">

          {/* TEXTO */}
          <motion.div
            variants={fadeLeft}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-2 text-blue-600 mb-6">
              <User size={14} />
              <span className="text-xs uppercase tracking-[0.2em] font-medium">
                Sobre Nosotros
              </span>
            </div>

            <h2 className="text-3xl xl:text-4xl 2xl:text-5xl font-heading font-bold text-gray-900 mb-4 leading-tight">
              Compromiso, precisión y{" "}
              <span className="text-blue-600">confianza</span>
            </h2>

            <p className="text-gray-700 leading-relaxed text-base xl:text-base 2xl:text-lg">
              Somos especialistas en repuestos y servicios para maquinaria pesada,
              enfocados en brindar soluciones eficientes y seguras para el sector
              minero e industrial. Nuestro compromiso es ser tu aliado estratégico
              en cada operación.
            </p>

            {/* Línea decorativa */}
            <div className="mt-6 flex items-center gap-4">
              <div className="h-[2px] w-10 bg-blue-600" />
              <span className="text-xs uppercase tracking-[0.2em] text-blue-600 font-medium">
                Calidad garantizada
              </span>
            </div>

            {/* VALORES */}
            <div className="grid grid-cols-2 gap-2 mt-6">
              {values.map((v, i) => {
                const Icon = v.icon; // Patrón claro y legible
                return (
                  <motion.div
                    key={v.label}
                    initial={{ opacity: 0, y: 35 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={viewport}
                    transition={{ duration: 0.5, delay: i * 0.12 }}
                    className="group relative"
                  >
                    <div className="relative p-4 border border-gray-200 bg-white hover:border-blue-500/40 hover:shadow-lg transition-all duration-500 rounded-lg h-full cursor-default">
                      <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center mb-3 group-hover:bg-blue-600 transition-all duration-500">
                        <Icon
                          size={18}
                          className="text-blue-600 group-hover:text-white transition-colors duration-500"
                        />
                      </div>

                      <h4 className="text-xs xl:text-base font-heading font-semibold text-gray-900 mb-1">
                        {v.label}
                      </h4>

                      <p className="text-xs xl:text-sm text-gray-700 leading-relaxed">
                        {v.desc}
                      </p>

                      <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-blue-500 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-left rounded-full" />
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* IMÁGENES */}
          <motion.div
            variants={fadeRight}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            className="relative"
          >
            <div className="relative mx-auto flex flex-col items-center justify-center max-w-[500px] xl:max-w-[600px]">

              {/* Imagen 1 */}
              <div className="relative w-full flex justify-end mb-6">
                <div className="absolute -left-3 md:-left-4 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-600 via-blue-500 to-transparent rounded-full" />

                <div className="w-[85%]">
                  <div className="overflow-hidden rounded-xl">
                    <img
                      src={aboutImg1}
                      alt="Equipo técnico de VyR Maquinarias en taller especializado"
                      loading="lazy"
                      decoding="async"
                      width={600}
                      height={240}
                      className="w-full h-[170px] xl:h-[260px] 2xl:h-[280px] object-cover"
                    />
                  </div>

                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.3 }}
                    className="absolute -right-8 -top-10 bg-white p-3 shadow-xl rounded-md border border-gray-200"
                  >
                    <p className="text-lg xl:text-xl font-bold text-blue-600">+5 años</p>
                    <p className="text-[9px] text-gray-800 uppercase tracking-[0.2em]">
                      De experiencia
                    </p>
                  </motion.div>
                </div>
              </div>

              {/* Imagen 2 */}
              <div className="relative w-full flex justify-start">
                <div className="absolute -right-3 md:-right-4 top-0 bottom-0 w-1 bg-gradient-to-t from-blue-600 via-blue-500 to-transparent rounded-full" />

                <div className="w-[85%]">
                  <div className="overflow-hidden rounded-xl">
                    <img
                      src={aboutImg2}
                      alt="Maquinaria pesada en operación minera con repuestos VyR"
                      loading="lazy"
                      decoding="async"
                      width={600}
                      height={240}
                      className="w-full h-[170px] xl:h-[260px] 2xl:h-[280px] object-cover"
                    />
                  </div>

                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5 }}
                    className="absolute -left-8 -bottom-10 bg-blue-600 p-3 shadow-xl rounded-md"
                  >
                    <p className="text-lg xl:text-xl font-bold text-white">100%</p>
                    <p className="text-[9px] text-white uppercase tracking-[0.2em]">
                      Calidad
                    </p>
                  </motion.div>
                </div>
              </div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default AboutSection;