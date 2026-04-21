import { motion, Variants } from "framer-motion";
import { Users } from "lucide-react";
import ctaBg from "@/assets/images/home/cta-bg.jpg";
import WhatsAppButton from "@/components/ui/WhatsAppButton";

const WHATSAPP_NUMBER = "51941113500";

/* ================= ANIMATIONS ================= */
const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } 
  },
};

const viewport = { once: true, margin: "-100px" };

/* ================= COMPONENT ================= */
const CTASection = () => {
  return (
    <section className="relative py-14 xl:py-16 2xl:py-20 overflow-hidden">
      
      {/* BACKGROUND - Solo una imagen, bien optimizada */}
      <img
        src={ctaBg}
        alt="Fondo de llamada a la acción - VyR Maquinarias"
        loading="lazy"
        decoding="async"
        fetchPriority="low"
        className="absolute inset-0 w-full h-full object-cover"
      />
      
      {/* OVERLAY */}
      <div className="absolute inset-0 bg-gradient-to-br from-bg-cta-blue/95 via-bg-navy-service/90 to-bg-cta-blue/95" />

      {/* CONTENIDO */}
      <div className="relative z-10 container mx-auto text-center max-w-2xl px-5 sm:px-6">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
        >
          {/* Icono */}
          <div className="w-10 h-10 xl:w-14 xl:h-14 mx-auto mb-5 border border-white/15 flex items-center justify-center rounded-full">
            <Users size={18} className="sm:w-5 sm:h-5 xl:w-[22px] xl:h-[22px] text-white/50" />
          </div>

          {/* Título */}
          <h2 className="text-2xl xl:text-3xl 2xl:text-4xl font-heading font-bold text-white mb-3 leading-tight">
            ¿Necesitas un socio confiable?
          </h2>

          {/* Descripción */}
          <p className="text-white/60 leading-relaxed mb-6 sm:mb-8 xl:mb-10 text-base xl:text-base 2xl:text-lg max-w-lg mx-auto">
            Potencia tus operaciones con nuestros repuestos y servicios especializados.
          </p>

          <WhatsAppButton 
            phoneNumber={WHATSAPP_NUMBER}
            variant="cta"
            text="CONTÁCTANOS"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;