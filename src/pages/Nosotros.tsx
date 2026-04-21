import { motion, Variants } from "framer-motion";
import { Shield, Heart, Star, Flame, Users } from "lucide-react";
import type { ElementType } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import TeamCarousel from "@/components/shared/TeamCarousel";
import nosotrosEmpresa from "@/assets/images/nosotros/nosotros.jpg";
import nosotrosTecnicos from "@/assets/images/nosotros-tecnicos.jpg";
import WhatsAppButton from "@/components/ui/WhatsAppButton";

const WHATSAPP_NUMBER = "51941113500";

type Value = {
  icon: ElementType;
  title: string;
  desc: string;
};

const values: Value[] = [
  { icon: Shield, title: "Integridad", desc: "Actuamos con transparencia y honestidad en cada operación." },
  { icon: Heart, title: "Compromiso", desc: "Nos dedicamos al éxito de nuestros socios estratégicos." },
  { icon: Star, title: "Excelencia", desc: "Buscamos la máxima calidad en cada proceso." },
  { icon: Flame, title: "Pasión", desc: "Amamos lo que hacemos y se refleja en nuestro trabajo." },
];

// Animaciones tipadas correctamente
const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } 
  },
};

const fadeLeft: Variants = {
  hidden: { opacity: 0, x: -50 },
  visible: { 
    opacity: 1, 
    x: 0, 
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } 
  },
};

const fadeRight: Variants = {
  hidden: { opacity: 0, x: 50 },
  visible: { 
    opacity: 1, 
    x: 0, 
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } 
  },
};

const viewport = { once: true, margin: "-100px" };

const Nosotros = () => {
  return (
    <main className="overflow-x-hidden">
      <Navbar />

      {/* Hero */}
      <section className="relative min-h-[20vh] flex items-center justify-center overflow-hidden bg-bg-navy-service">
        <div className="relative z-10 text-center px-8 py-8 xl:py-12 2xl:py-14 pt-28 xl:pt-32 2xl:pt-40">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: 48 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="h-[2px] bg-blue-500 mx-auto mb-6"
          />
          <motion.h1
            initial={{ y: 80 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="text-3xl xl:text-5xl 2xl:text-6xl font-heading font-bold text-white uppercase tracking-tight"
          >
            ¿Quiénes somos?
          </motion.h1>
        </div>
      </section>

      {/* Introducción */}
      <section className="relative py-20 xl:py-24 2xl:py-28 px-4 md:px-8 overflow-hidden bg-bg-light">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500/30 to-transparent" />
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-8 xl:gap-16 items-center">
            <motion.div
              variants={fadeLeft}
              initial="hidden"
              whileInView="visible"
              viewport={viewport}
            >
              <p className="text-xs uppercase tracking-[0.2em] text-blue-600 mb-4 font-medium">
                Empresa Peruana
              </p>
              <h2 className="text-3xl xl:text-4xl 2xl:text-5xl font-heading font-bold text-gray-900 mb-4 leading-tight">
                Especialistas en repuestos <span className="text-blue-600">industriales</span>
              </h2>
              <p className="text-gray-700 leading-relaxed text-sm xl:text-base 2xl:text-lg">
                Somos especialistas en la fabricación y comercialización de repuestos para maquinaria pesada. Con amplio conocimiento en el rubro, buscamos ser parte de tus operaciones como socio estratégico.
              </p>
              <div className="mt-6 flex items-center gap-4">
                <div className="h-[2px] w-10 bg-blue-600" />
                <span className="text-xs uppercase tracking-[0.2em] text-blue-600 font-medium">Desde Perú para el mundo</span>
              </div>
            </motion.div>

            <motion.div
              variants={fadeRight}
              initial="hidden"
              whileInView="visible"
              viewport={viewport}
              className="relative"
            >
              <div className="relative">
                <div className="absolute -left-3 md:-left-4 top-8 bottom-8 w-1 bg-gradient-to-b from-blue-600 to-transparent" />
                <div className="overflow-hidden rounded-xl">
                  <img
                    src={nosotrosEmpresa}
                    alt="Equipo de trabajo de VyR Maquinarias en taller industrial"
                    width={600}
                    height={300}
                    loading="lazy"
                    decoding="async"
                    sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 600px"
                    className="w-full h-56 xl:h-72 2xl:h-80 object-cover"
                  />
                </div>
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5 }}
                  className="absolute -left-8 -bottom-10 bg-blue-600 p-3 shadow-xl rounded-md"
                >
                  <p className="text-lg xl:text-xl font-bold text-white">+5 años</p>
                  <p className="text-[9px] text-white uppercase tracking-[0.2em]">
                    De experiencia
                  </p>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Misión y Visión */}
      <section className="relative py-14 xl:py-20 2xl:py-28 overflow-hidden bg-[#022e75]">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] sm:w-[500px] xl:w-[700px] 2xl:w-[900px] h-[300px] sm:h-[500px] xl:h-[700px] 2xl:h-[900px] rounded-full border border-white/10" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200px] sm:w-[350px] xl:w-[500px] 2xl:w-[600px] h-[200px] sm:h-[350px] xl:h-[500px] 2xl:h-[600px] rounded-full border border-white/10" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120px] sm:w-[200px] xl:w-[300px] 2xl:w-[400px] h-[120px] sm:h-[200px] xl:h-[300px] 2xl:h-[400px] rounded-full border border-white/10" />

        <div className="container mx-auto px-6 lg:px-8 relative z-10">
          <div className="max-w-5xl mx-auto">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="text-center mb-8 sm:mb-10 xl:mb-12"
            >
              <p className="text-xs uppercase tracking-[0.2em] text-blue-400 mb-3 font-medium">
                Nuestro propósito
              </p>
              <h2 className="text-3xl xl:text-4xl 2xl:text-5xl font-heading font-bold text-white">
                Lo que nos <span className="bg-gradient-to-r from-blue-400 via-blue-300 to-blue-500 bg-clip-text text-transparent">impulsa</span>
              </h2>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-6 xl:gap-8">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="group relative"
              >
                <div className="relative p-5 sm:p-6 xl:p-8 rounded-2xl border border-white/10 bg-white/5 hover:border-blue-500/40 hover:bg-white/10 transition-all duration-500 h-full">
                  <div className="absolute -top-3 -right-3 w-10 h-10 xl:w-12 xl:h-12 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400 font-bold text-xs xl:text-sm">01</div>
                  <div className="w-10 h-10 xl:w-12 xl:h-12 rounded-xl bg-blue-500/10 flex items-center justify-center mb-4 group-hover:bg-blue-600 transition-all duration-500">
                    <svg className="w-5 h-5 xl:w-6 xl:h-6 text-blue-400 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h3 className=" text-base xl:text-lg 2xl:text-xl font-heading font-bold text-white mb-2">Misión</h3>
                  <p className="text-white/60 leading-relaxed text-sm xl:text-base 2xl:text-lg">
                    Consolidarnos en el mercado local con la finalidad de expandirnos en el mercado internacional, otorgando calidad en nuestros productos y siendo reconocidos como socios estratégicos de las más importantes empresas mineras.
                  </p>
                  <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-blue-500 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-left rounded-full" />
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="group relative"
              >
                <div className="relative p-5 sm:p-6 xl:p-8 rounded-2xl border border-white/10 bg-white/5 hover:border-blue-500/40 hover:bg-white/10 transition-all duration-500 h-full">
                  <div className="absolute -top-3 -right-3 w-10 h-10 xl:w-12 xl:h-12 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400 font-bold text-xs xl:text-sm">02</div>
                  <div className="w-10 h-10 xl:w-12 xl:h-12 rounded-xl bg-blue-500/10 flex items-center justify-center mb-4 group-hover:bg-blue-600 transition-all duration-500">
                    <svg className="w-5 h-5 xl:w-6 xl:h-6 text-blue-400 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  </div>
                  <h3 className="text-base xl:text-lg 2xl:text-xl font-heading font-bold text-white mb-2">Visión</h3>
                  <p className="text-white/60 leading-relaxed text-sm xl:text-base 2xl:text-lg">
                    Liderar el mercado nacional a través de la inversión en tecnología para mejorar la fabricación de los diferentes procesos de producción.
                  </p>
                  <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-blue-500 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-left rounded-full" />
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Valores */}
      <section className="relative py-20 xl:py-24 2xl:py-28 px-4 md:px-8 overflow-hidden bg-[#F5FAFF]">
        <div className="container mx-auto">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-8 sm:mb-10 xl:mb-12"
          >
            <p className="text-xs uppercase tracking-[0.2em] text-blue-600 mb-4 font-medium">Lo que nos define</p>
            <h2 className="text-3xl xl:text-4xl 2xl:text-5xl font-heading font-bold text-gray-900">Nuestros Valores</h2>
          </motion.div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 xl:gap-6 max-w-4xl mx-auto">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                className="group text-center p-4 sm:p-5 xl:p-6 border border-gray-200 bg-white/80 backdrop-blur-sm hover:border-blue-500/40 hover:bg-white transition-all duration-500 cursor-default relative rounded-lg shadow-sm"
              >
                <div className="w-10 h-10 sm:w-12 sm:h-12 xl:w-14 xl:h-14 mx-auto mb-3 bg-blue-500/10 flex items-center justify-center group-hover:bg-blue-600 transition-all duration-500 rounded-lg">
                  <v.icon size={18} className="sm:w-5 sm:h-5 xl:w-[22px] xl:h-[22px] text-blue-600 group-hover:text-white transition-colors duration-500" />
                </div>
                <h4 className="font-heading font-semibold text-gray-900 mb-1 text-base xl:text-lg 2xl:text-xl">{v.title}</h4>
                <p className="text-sm xl:text-base 2xl:text-lg text-gray-600 leading-relaxed">{v.desc}</p>
                <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-blue-600 scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-left rounded-full" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <TeamCarousel />

      {/* CTA */}
      <section className="relative py-10 xl:py-16 2xl:py-20 overflow-hidden">
        <img
          src={nosotrosTecnicos}
          alt="Técnicos especializados de VyR Maquinarias realizando mantenimiento industrial"
          loading="lazy"
          decoding="async"
          sizes="100vw"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#0479CC]/95 via-[#022e75]/90 to-[#0479CC]/95" />

        <div className="relative z-10 container mx-auto text-center max-w-2xl px-4 sm:px-6">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
          >
            <div className="w-10 h-10 sm:w-12 sm:h-12 xl:w-14 xl:h-14 mx-auto mb-5 border border-white/15 flex items-center justify-center rounded-full">
              <Users size={18} className="sm:w-5 sm:h-5 xl:w-[22px] xl:h-[22px] text-white/50" />
            </div>
            <h2 className="text-2xl xl:text-3xl 2xl:text-4xl font-heading font-bold text-white mb-3 leading-tight">
              Técnicos especializados a tu servicio
            </h2>
            <p className="text-white/60 leading-relaxed mb-6 xl:mb-10 text-sm xl:text-base 2xl:text-lg max-w-lg mx-auto">
              Contamos con profesionales con amplia experiencia en el sector minero e industrial, comprometidos con brindar soluciones de calidad.
            </p>
            <WhatsAppButton 
              phoneNumber="51941113500"
              variant="cta"
              text="CONTÁCTANOS"
            />
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default Nosotros;