// src/pages/RepuestoDetalle.tsx
import { useEffect, useState } from "react";
import { useParams, useSearchParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Tag, MessageCircle } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { repuestosData, Repuesto } from "@/data/repuestosData";
import { WHATSAPP_NUMBER } from "@/constants";

const fadeLeft = {
  hidden: { opacity: 0, x: -30 },
  visible: { 
    opacity: 1, 
    x: 0, 
    transition: { 
      duration: 0.6, 
      ease: [0.16, 1, 0.3, 1] as const 
    } 
  },
};

const fadeRight = {
  hidden: { opacity: 0, x: 30 },
  visible: { 
    opacity: 1, 
    x: 0, 
    transition: { 
      duration: 0.6, 
      ease: [0.16, 1, 0.3, 1] as const 
    } 
  },
};

const RepuestoDetalle = () => {
  const { id } = useParams<{ id: string }>();
  const [searchParams] = useSearchParams();
  const [repuesto, setRepuesto] = useState<Repuesto | null>(null);
  const [selectedPartNumber, setSelectedPartNumber] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const found = repuestosData.find(r => r.id === Number(id));
    if (found) {
      setRepuesto(found);
      const searchQuery = searchParams.get("search") || "";
      
      if (searchQuery) {
        const matchedPartNumber = found.partNumbers.find(pn => 
          pn.toLowerCase().includes(searchQuery.toLowerCase())
        );
        setSelectedPartNumber(matchedPartNumber || found.partNumbers.find(pn => pn !== "") || "");
      } else {
        setSelectedPartNumber(found.partNumbers.find(pn => pn !== "") || "");
      }
    }
    setLoading(false);
  }, [id, searchParams]);

  // Mensaje de WhatsApp limpio y profesional (sin link de imagen)
  const whatsappMessage = repuesto 
    ? `Hola, estoy interesado en este repuesto:

*${repuesto.name}*
*Marca:* ${repuesto.brand}
${selectedPartNumber ? `*N° Parte:* ${selectedPartNumber}` : ''}

¿Podrían brindarme más información sobre disponibilidad y precio?`
    : "";

  if (loading) {
    return (
      <main className="min-h-screen bg-bg-light">
        <Navbar />
        <div className="container mx-auto px-4 py-8 text-center">
          <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-gray-500 mt-4">Cargando...</p>
        </div>
        <Footer />
      </main>
    );
  }

  if (!repuesto) {
    return (
      <main className="min-h-screen bg-bg-light">
        <Navbar />
        <div className="container mx-auto px-4 py-8 text-center">
          <h2 className="text-xl font-heading text-gray-900 mb-4">Repuesto no encontrado</h2>
          <Link to="/repuestos" className="text-blue-600 hover:underline">
            Volver al catálogo
          </Link>
        </div>
        <Footer />
      </main>
    );
  }

  return (
    <main className="overflow-x-hidden">
      <Navbar />

      {/* Hero */}
      <section className="relative min-h-[20vh] flex items-center justify-center overflow-hidden bg-bg-navy-service">

        <div className="relative z-10 w-full px-8 py-10 xl:py-12 2xl:py-14 pt-28 xl:pt-32 2xl:pt-32">
          <div className="container mx-auto px-4 sm:px-6">
            <div className="flex flex-col xl:flex-row xl:justify-between xl:items-center gap-6">
              <Link 
                to="/repuestos" 
                className="inline-flex items-center gap-2 text-white/60 hover:text-white transition-colors group shrink-0 self-start xl:self-auto"
              >
                <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
                <span className="text-[12px] sm:text-xs xl:text-sm">Volver al catálogo</span>
              </Link>
              
              <div className="flex flex-wrap items-center justify-center xl:justify-end gap-4 text-center xl:text-right">
                <span className="text-[10px] sm:text-xs uppercase tracking-[0.2em] text-blue-400 font-semibold">
                  {repuesto.brand}
                </span>
                <span className="hidden sm:inline text-white/30">|</span>
                <h1 className="text-sm sm:text-base xl:text-lg 2xl:text-xl font-heading font-bold text-white">
                  {repuesto.name}
                </h1>
              </div>
            </div>
            
            <div className="h-[2px] w-12 bg-blue-500 mx-auto mt-6 sm:mt-8 xl:hidden" />
          </div>
        </div>
      </section>

      {/* Contenido Principal */}
      <section className="py-10 sm:py-12 xl:py-16 2xl:py-20 px-4 md:px-8 overflow-hidden bg-bg-light">
        <div className="container mx-auto max-w-4xl">
          <div className="flex justify-center">
            <div className="w-full max-w-3xl">
              <div className="grid md:grid-cols-2 gap-6 items-center">
                
                {/* Imagen */}
                <motion.div
                  variants={fadeLeft}
                  initial="hidden"
                  animate="visible"
                  className="relative"
                >
                  <div className="relative overflow-hidden rounded-lg border border-gray-200 bg-white">
                    <div className="aspect-square">
                      <img
                        src={repuesto.img}
                        alt={repuesto.name}
                        width={600}
                        height={600}
                        fetchPriority="high"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                </motion.div>

                {/* Información */}
                <motion.div
                  variants={fadeRight}
                  initial="hidden"
                  animate="visible"
                  className="flex flex-col justify-center h-full"
                >
                  <div className="flex flex-col items-center md:items-start w-full">
                    
                    {/* Números de parte */}
                    <div className="w-full">
                      <div className="flex items-center justify-center md:justify-start gap-2 mb-3">
                        <Tag size={16} className="text-blue-600" />
                        <h3 className="text-xs sm:text-sm font-semibold text-gray-900 uppercase tracking-wide">
                          Número de Parte
                        </h3>
                      </div>
                      
                      {repuesto.partNumbers.some(pn => pn !== "") ? (
                        <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                          {repuesto.partNumbers.map((pn, idx) => (
                            pn && (
                              <button
                                key={idx}
                                onClick={() => setSelectedPartNumber(pn)}
                                className={`px-3 sm:px-4 py-1.5 sm:py-2 text-[12px] sm:text-sm font-mono rounded-md border transition-all duration-300 ${
                                  selectedPartNumber === pn
                                    ? "bg-blue-600/10 text-blue-600 border-blue-600/30"
                                    : "bg-white text-gray-600 border-gray-300 hover:border-blue-500/50"
                                }`}
                              >
                                {pn}
                              </button>
                            )
                          ))}
                        </div>
                      ) : (
                        <p className="text-gray-500 text-sm bg-gray-50 border border-gray-200 rounded-lg p-4 text-center">
                          Consultar número de parte
                        </p>
                      )}
                    </div>

                    {/* Botón de contacto */}
                    <div className="pt-6 sm:pt-8 flex justify-center md:justify-start">
                      <a 
                        href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappMessage)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Consultar por WhatsApp"
                        className="group relative overflow-hidden inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold transition-all duration-500 border border-blue-600 text-blue-600 bg-transparent hover:text-white"
                      >
                        <span className="absolute inset-0 bg-blue-600 -translate-x-full group-hover:translate-x-0 transition-transform duration-500" />
                        <MessageCircle size={14} className="relative z-10" />
                        <span className="relative z-10">Consultar por WhatsApp</span>
                      </a>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default RepuestoDetalle;