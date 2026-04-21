import { motion, Variants } from "framer-motion";
import { Settings, Cog, Package } from "lucide-react";
import type { LucideIcon } from "lucide-react";

/* ================= TYPES ================= */
interface ServiceItem {
  icon: LucideIcon;
  title: string;
  desc: string;
  num: string;
}

/* ================= DATA ================= */
const services: ServiceItem[] = [
  {
    icon: Settings,
    title: "Mantenimiento y Reparación",
    desc: "Especialistas en equipos trackless. Mantenemos tu maquinaria operativa con los más altos estándares de calidad.",
    num: "01",
  },
  {
    icon: Cog,
    title: "Reparación de Componentes",
    desc: "Soluciones técnicas avanzadas para prolongar la vida útil de tus componentes críticos.",
    num: "02",
  },
  {
    icon: Package,
    title: "Venta de Repuestos",
    desc: "Repuestos originales y alternativos con garantía. Stock disponible para entrega inmediata.",
    num: "03",
  },
];

/* ================= ANIMATIONS ================= */
const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
};

// Viewport con tipado explícito (mejor para TypeScript estricto)
const viewport: { once: boolean } = { once: true };

/* ================= COMPONENT ================= */
const ServicesSection = () => {
  return (
    <section className="relative py-14 xl:py-20 2xl:py-28 px-4 md:px-8 overflow-hidden bg-bg-navy-service">
      
      {/* Círculos decorativos */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] sm:w-[500px] xl:w-[700px] 2xl:w-[900px] h-[300px] sm:h-[500px] xl:h-[700px] 2xl:h-[900px] rounded-full border border-white/10" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200px] sm:w-[350px] xl:w-[500px] 2xl:w-[600px] h-[200px] sm:h-[350px] xl:h-[500px] 2xl:h-[600px] rounded-full border border-white/10" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120px] sm:w-[200px] xl:w-[300px] 2xl:w-[400px] h-[120px] sm:h-[200px] xl:h-[300px] 2xl:h-[400px] rounded-full border border-white/10" />

      <div className="container mx-auto relative z-10">
        
        {/* HEADER */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          className="text-center mb-8 sm:mb-10 xl:mb-12"
        >
          <p className="text-xs uppercase tracking-[0.2em] text-blue-400 mb-4 font-medium">
            Lo que hacemos
          </p>

          <h2 className="text-3xl xl:text-4xl 2xl:text-5xl font-heading font-bold text-white">
            Nuestros{" "}
            <span className="bg-gradient-to-r from-blue-400 via-blue-300 to-blue-500 bg-clip-text text-transparent">
              Servicios
            </span>
          </h2>

          <p className="text-white/70 text-base xl:text-base 2xl:text-lg mt-4 max-w-2xl mx-auto">
            Soluciones integrales para tu maquinaria pesada
          </p>
        </motion.div>

        {/* CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 xl:gap-8 max-w-6xl mx-auto">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.div
                key={service.num}  // ✅ Mejor key: único y estable
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={viewport}
                transition={{ duration: 0.5, delay: index * 0.12 }}
                className="group relative"
              >
                <div className="relative p-5 sm:p-6 xl:p-8 rounded-lg border border-white/10 bg-white/5 hover:border-blue-500/40 hover:bg-white/10 transition-all duration-500 h-full">
                  
                  {/* Número */}
                  <div className="absolute -top-3 -right-3 w-10 h-10 xl:w-12 xl:h-12 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400 font-bold text-xs xl:text-sm">
                    {service.num}
                  </div>

                  {/* Icono */}
                  <div className="w-10 h-10 xl:w-12 xl:h-12 rounded-lg bg-blue-500/10 flex items-center justify-center mb-4 group-hover:bg-blue-600 transition-all duration-500">
                    <Icon
                      size={18}
                      className="text-blue-400 group-hover:text-white transition-colors"
                    />
                  </div>

                  {/* Texto */}
                  <h3 className="text-lg xl:text-2xl font-heading font-bold text-white mb-2">
                    {service.title}
                  </h3>

                  <p className="text-white/70 leading-relaxed text-base xl:text-base 2xl:text-lg">
                    {service.desc}
                  </p>

                  {/* Línea animada */}
                  <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-blue-500 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-left rounded-full" />
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default ServicesSection;