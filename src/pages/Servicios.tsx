// src/pages/Servicios.tsx
import { motion, Variants } from "framer-motion";
import { Settings, Cog, Package, CheckCircle } from "lucide-react";
import type { ElementType } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/ui/WhatsAppButton";

import serviceMaintenanceImg from "@/assets/images/servicios/mantenimiento.jpg";
import servicePartsImg from "@/assets/images/servicios/repuestos.webp";

// Galería servicio 2
import serviceRepairImg1 from "@/assets/images/servicios/reparacion.jpg";
import serviceRepairImg2 from "@/assets/images/servicios/reparacion2.jpg";
import serviceRepairImg3 from "@/assets/images/servicios/reparacion3.jpg";
import serviceRepairImg4 from "@/assets/images/servicios/reparacion4.jpg";

const WHATSAPP_NUMBER = "51941113500";

const viewport = {
  once: true,
  amount: 0.2,
  margin: "-100px",
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
};

const fadeLeft: Variants = {
  hidden: { opacity: 0, x: -50 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
  },
};

const fadeRight: Variants = {
  hidden: { opacity: 0, x: 50 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
  },
};

type Service = {
  icon: ElementType;
  title: string;
  desc: string;
  img?: string;
  num: string;
  features: string[];
  gallery?: {
    images: string[];
    alts?: string[];
  };
};

const services: Service[] = [
  {
    icon: Settings,
    title: "Mantenimiento y reparación de maquinarias Trackless",
    desc: "Brindamos servicios especializados de mantenimiento preventivo y correctivo para equipos trackless utilizados en operaciones mineras subterráneas.",
    img: serviceMaintenanceImg,
    num: "01",
    features: [
      "Diagnóstico técnico avanzado",
      "Mantenimiento preventivo programado",
      "Reparación de emergencia 24/7",
      "Personal técnico certificado",
    ],
  },
  {
    icon: Cog,
    title: "Reparación y fabricación de componentes en general",
    desc: "Reparación integral de componentes mecánicos, hidráulicos y eléctricos para maximizar la vida útil de tus equipos.",
    num: "02",
    gallery: {
      images: [
        serviceRepairImg1,
        serviceRepairImg2,
        serviceRepairImg3,
        serviceRepairImg4,
      ],
      alts: [
        "Reparación de componentes hidráulicos",
        "Fabricación de piezas mecánicas",
        "Reparación de motores",
        "Control de calidad",
      ],
    },
    features: [
      "Componentes hidráulicos y neumáticos",
      "Sistemas de transmisión",
      "Motores y bombas",
      "Control de calidad riguroso",
    ],
  },
  {
    icon: Package,
    title: "Venta de repuestos",
    desc: "Amplio catálogo de repuestos originales y alternativos de alta calidad para maquinaria pesada e industrial.",
    img: servicePartsImg,
    num: "03",
    features: [
      "Repuestos originales y alternativos",
      "Stock disponible permanente",
      "Envío a nivel nacional",
      "Asesoría técnica especializada",
    ],
  },
];

const Servicios = () => {
  return (
    <main className="overflow-x-hidden">
      <Navbar />

      {/* HERO */}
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
            Nuestros Servicios Especializados
          </motion.h1>
        </div>
      </section>

      {/* SERVICIOS */}
      <section className="relative py-16 xl:py-24 2xl:py-28 px-4 md:px-8 overflow-hidden bg-bg-light">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500/30 to-transparent" />

        <div className="container mx-auto max-w-6xl relative z-10">
          <div className="space-y-20 xl:space-y-24 2xl:space-y-28">
            {services.map((s, i) => {
              const reverse = i % 2 === 1;

              return (
                <motion.div
                  key={s.num}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={viewport}
                  className="grid md:grid-cols-2 gap-6 sm:gap-8 xl:gap-12 items-center"
                >
                  {/* IMAGEN */}
                  <div className={`relative ${reverse ? "md:order-2" : ""}`}>
                    <div className="relative overflow-hidden rounded-lg">
                      <div
                        className={`absolute ${
                          reverse ? "-right-2" : "-left-2"
                        } top-4 bottom-4 w-1 bg-gradient-to-b from-blue-600 to-transparent z-10`}
                      />

                      {s.gallery ? (
                        <div className="grid grid-cols-2 grid-rows-2 gap-2 w-full aspect-[4/3]">
                          {s.gallery.images.map((img, idx) => (
                            <img
                              key={idx}
                              src={img}
                              alt={
                                s.gallery?.alts?.[idx] ??
                                `${s.title} - imagen ${idx + 1}`
                              }
                              loading="lazy"
                              decoding="async"
                              className="w-full h-full object-cover rounded-lg"
                            />
                          ))}
                        </div>
                      ) : s.img ? (
                        <img
                          src={s.img}
                          alt={s.title}
                          loading="lazy"
                          decoding="async"
                          className="w-full aspect-[4/3] object-cover"
                        />
                      ) : null}

                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />

                      <div className="absolute top-3 left-3 bg-black/70 px-3 py-1.5 rounded-md">
                        <span className="text-sm font-heading font-bold text-white/80 tracking-wider">
                          {s.num}
                        </span>
                      </div>

                      <div className="absolute bottom-3 right-3 w-10 h-10 bg-blue-600 flex items-center justify-center rounded-lg">
                        <s.icon size={18} className="text-white" />
                      </div>
                    </div>
                  </div>

                  {/* CONTENIDO */}
                  <div className={reverse ? "md:order-1" : ""}>
                    <motion.div
                      variants={reverse ? fadeRight : fadeLeft}
                      initial="hidden"
                      whileInView="visible"
                      viewport={viewport}
                    >
                      <h3 className="text-2xl xl:text-3xl 2xl:text-4xl font-heading font-bold text-gray-900 mb-3 leading-tight">
                        {s.title}
                      </h3>

                      <p className="text-gray-700 leading-relaxed mb-5 text-sm xl:text-base 2xl:text-lg">
                        {s.desc}
                      </p>

                      {/* ✅ CAJA DE "LO QUE INCLUYE" CON ANIMACIÓN AL HOVER */}
                      <div className="group relative bg-white border border-gray-200 p-4 sm:p-5 xl:p-6 rounded-xl transition-all duration-500 hover:border-blue-500/40 hover:shadow-xl hover:shadow-blue-500/10">
                        
                        {/* Línea decorativa animada al hover (como en ServicesSection) */}
                        <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-blue-500 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-left rounded-full" />
                        
                        <p className="text-xs uppercase tracking-[0.2em] text-blue-600 font-medium mb-3">
                          Lo que incluye
                        </p>

                        <ul className="space-y-2">
                          {s.features.map((f, fi) => (
                            <motion.li
                              key={`${f}-${fi}`}
                              initial={{ opacity: 0, x: 15 }}
                              whileInView={{ opacity: 1, x: 0 }}
                              viewport={viewport}
                              transition={{
                                duration: 0.4,
                                delay: 0.3 + fi * 0.08,
                              }}
                              className="flex items-start gap-2"
                            >
                              <CheckCircle
                                size={14}
                                className="text-blue-600 mt-0.5 shrink-0 transition-all duration-300 group-hover:scale-110"
                              />
                              <span className="text-sm xl:text-base 2xl:text-lg text-gray-700">
                                {f}
                              </span>
                            </motion.li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-10 xl:py-16 2xl:py-20 overflow-hidden">
        <img
          src={serviceMaintenanceImg}
          alt="Fondo de mantenimiento"
          loading="lazy"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-bg-cta-blue/95 via-bg-navy-service/90 to-bg-cta-blue/95" />

        <div className="relative z-10 container mx-auto text-center max-w-3xl px-4">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
          >
            <div className="w-14 h-[2px] bg-gradient-to-r from-transparent via-blue-500 to-transparent mx-auto mb-6" />

            <h2 className="text-2xl xl:text-3xl 2xl:text-4xl font-heading font-bold text-white mb-3 leading-tight">
              ¿Necesitas un servicio especializado?
            </h2>

            <p className="text-white/60 leading-relaxed mb-6 xl:mb-10 text-sm xl:text-base 2xl:text-lg max-w-lg mx-auto">
              Contáctanos para una evaluación personalizada de tus equipos.
            </p>

            <WhatsAppButton 
              phoneNumber={WHATSAPP_NUMBER}
              variant="cta"
              text="CONTÁCTANOS"
              message="Hola, me interesa saber más sobre sus servicios"
            />
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default Servicios;