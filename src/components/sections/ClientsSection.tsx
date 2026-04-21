import { motion, Variants } from "framer-motion";

// IMPORTAR LOGOS LOCALMENTE
import alexanderLogo from "@/assets/images/home/clientes/Alexander.png";
import maroseLogo from "@/assets/images/home/clientes/Marose.png";
import bullRockLogo from "@/assets/images/home/clientes/BullRock.png";
import bjLogo from "@/assets/images/home/clientes/BJ.png";
import jsLogo from "@/assets/images/home/clientes/JS.png";

/* ================= TYPES ================= */
interface Client {
  name: string;
  logo: string;
  width: number;
  height: number;
}

/* ================= DATA ================= */
const clients: Client[] = [
  { name: "BJ", logo: bjLogo, width: 80, height: 40 },
  { name: "Alexander", logo: alexanderLogo, width: 100, height: 40 },
  { name: "Marose", logo: maroseLogo, width: 120, height: 40 },
  { name: "BullRock", logo: bullRockLogo, width: 120, height: 40 },
  { name: "JS", logo: jsLogo, width: 80, height: 40 },
];

/* ================= ANIMATION ================= */
const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

const viewport = { once: true, amount: 0.3 };

/* ================= COMPONENT ================= */
const ClientsSection = () => {
  const duplicated = [...clients, ...clients];

  return (
    <section className="relative py-14 xl:py-20 2xl:py-24 overflow-hidden bg-bg-light">
      
      <div className="container mx-auto px-4">

        {/* HEADER */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          className="text-center mb-8 sm:mb-10 xl:mb-12"
        >
          <p className="text-xs uppercase tracking-[0.2em] text-blue-600 mb-3 font-medium">
            Empresas que confían en nosotros
          </p>

          <h3 className="text-3xl sm:text-4xl xl:text-5xl font-heading font-bold text-gray-900">
            Nuestros <span className="text-blue-600">clientes</span>
          </h3>
        </motion.div>

        {/* DESKTOP */}
        <div className="hidden md:flex items-center justify-center gap-10 lg:gap-14 xl:gap-16 2xl:gap-20">
          {clients.map((client, index) => (
            <motion.div
              key={`${client.name}-${index}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewport}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="group cursor-default shrink-0"
            >
              <div className="px-4 lg:px-5 xl:px-6 2xl:px-8 py-2 rounded-xl transition-all duration-500 will-change-transform">
                <img
                  src={client.logo}
                  alt={`Logo de ${client.name} - Cliente de VyR Maquinarias`}
                  width={client.width}
                  height={client.height}
                  loading="lazy"
                  decoding="async"
                  fetchPriority="low"
                  className="
                    w-auto object-contain grayscale opacity-90 
                    group-hover:grayscale-0 group-hover:opacity-100 
                    transition-all duration-500
                    h-8 xl:h-10 2xl:h-12
                  "
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* MOBILE (MARQUEE) */}
        <div className="md:hidden overflow-hidden relative">
          <div className="flex items-center gap-8 sm:gap-10 animate-marquee w-max">
            {duplicated.map((client, index) => (
              <div key={`${client.name}-${index}`} className="shrink-0 px-3 py-3">
                <img
                  src={client.logo}
                  alt={`Logo de ${client.name} - Cliente de VyR Maquinarias`}
                  width={client.width}
                  height={client.height}
                  loading="lazy"
                  decoding="async"
                  fetchPriority="low"
                  className="h-8 w-auto object-contain grayscale opacity-70 will-change-transform"
                />
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default ClientsSection;