// src/components/layout/Footer.tsx
import { Mail, Phone, MapPin, ArrowUpRight, Facebook, Instagram } from "lucide-react";
import { Link } from "react-router-dom";
import logoImg from "@/assets/logos/logo-vyr-footer.png";
import { TikTokIcon } from "@/components/icons/TikTokIcon";
import { WHATSAPP_NUMBER, COMPANY_EMAILS, SOCIAL_LINKS, MAPS_URL } from "@/constants";

/* ================= TYPES ================= */
interface NavLink {
  label: string;
  href: string;
}

/* ================= DATA ================= */
const navLinks: NavLink[] = [
  { label: "Inicio", href: "/" },
  { label: "Nosotros", href: "/nosotros" },
  { label: "Servicios", href: "/servicios" },
  { label: "Repuestos", href: "/repuestos" },
];

const services: string[] = [
  "Mantenimiento y Reparación",
  "Reparación de Componentes",
  "Venta de Repuestos",
];

/* ================= COMPONENT ================= */
const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative w-full overflow-hidden bg-bg-navy-service text-white">
      {/* Línea decorativa superior */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500/30 to-transparent" />

      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-12">
        
        {/* Grid principal */}
        {/* Móvil: una columna, Desktop: grid de 12 columnas */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          
          {/* Columna 1 - Logo (centrado en móvil) */}
          <div className="flex items-center justify-center lg:justify-start lg:col-span-3">
            <img
              src={logoImg}
              alt="VyR Maquinarias - Repuestos para maquinaria pesada"
              width={220}
              height={60}
              loading="eager"
              fetchPriority="high"
              decoding="async"
              className="w-full max-w-[220px] h-auto object-contain"
            />
          </div>
          
          {/* Columna 2 - Navegación (izquierda en móvil) */}
          <div className="lg:col-span-2">
            <h3 className="text-[10px] uppercase tracking-[0.2em] text-blue-400 font-semibold mb-4">
              Navegación
            </h3>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <Link 
                    to={link.href} 
                    className="group relative flex items-center text-white/60 hover:text-white transition-all duration-300 text-sm w-fit"
                  >
                    <ArrowUpRight size={12} className="absolute -left-5 opacity-0 group-hover:opacity-100 group-hover:translate-x-0 group-hover:-translate-y-0.5 transition-all duration-300" />
                    <span className="group-hover:translate-x-1 transition-transform duration-300">
                      {link.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Columna 3 - Servicios (derecha en móvil) */}
          <div className="lg:col-span-3">
            <h3 className="text-[10px] uppercase tracking-[0.2em] text-blue-400 font-semibold mb-4">
              Servicios
            </h3>
            <ul className="space-y-2">
              {services.map((service) => (
                <li key={service}>
                  <span className="text-sm text-white/60 hover:text-white/60 transition-colors cursor-default">
                    {service}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Columna 4 - Contacto (izquierda en móvil, abajo del todo) */}
          <div className="lg:col-span-4">
            <h3 className="text-[10px] uppercase tracking-[0.2em] text-blue-400 font-semibold mb-4">
              Contacto
            </h3>
            <div className="space-y-3">
              
              {/* Teléfono (WhatsApp) */}
              <a 
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp - Contactar con VyR Maquinarias"
                className="group flex items-center gap-3 transition-all duration-300 w-fit"
              >
                <Phone size={14} className="text-blue-400 transition-colors shrink-0" />
                <span className="text-sm text-white/60 group-hover:text-white transition-colors">
                  +51 {WHATSAPP_NUMBER.slice(2)}
                </span>
              </a>
              
              {/* Emails */}
              <div className="flex gap-3 items-start">
                <Mail size={14} className="text-blue-400 shrink-0 mt-1" />
                <div className="space-y-1">
                  <a 
                    href={`mailto:${COMPANY_EMAILS.info}`}
                    className="block text-sm text-white/60 hover:text-white transition-colors"
                  >
                    {COMPANY_EMAILS.info}
                  </a>
                  <a 
                    href={`mailto:${COMPANY_EMAILS.ventas}`}
                    className="block text-sm text-white/60 hover:text-white transition-colors"
                  >
                    {COMPANY_EMAILS.ventas}
                  </a>
                </div>
              </div>
              
              {/* Dirección (Google Maps) */}
              <a 
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Ver ubicación en Google Maps - Puente Piedra"
                className="group flex items-start gap-3 transition-all duration-300"
              >
                <MapPin size={14} className="text-blue-400 transition-colors shrink-0 mt-0.5" />
                <span className="text-sm text-white/60 group-hover:text-white transition-colors leading-relaxed">
                  Asoc. Viv. Casa Huerta San Pedro<br />
                  Mz B Lote 14 - Puente Piedra
                </span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[10px] text-white/60 text-center sm:text-left">
            © {currentYear} VyR Maquinarias. Todos los derechos reservados.
          </p>
          
          <div className="flex items-center gap-3">
            <a 
              href={SOCIAL_LINKS.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Síguenos en Facebook"
              className="group flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/5 transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-500/40 hover:bg-blue-500/20"
            >
              <Facebook size={14} className="text-white/50 transition-all duration-300 group-hover:text-blue-400" />
            </a>
            
            <a 
              href={SOCIAL_LINKS.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Síguenos en Instagram"
              className="group flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/5 transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-500/40 hover:bg-blue-500/20"
            >
              <Instagram size={14} className="text-white/50 transition-all duration-300 group-hover:text-blue-400" />
            </a>
            
            <a 
              href={SOCIAL_LINKS.tiktok}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Síguenos en TikTok"
              className="group flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/5 transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-500/40 hover:bg-blue-500/20"
            >
              <TikTokIcon className="w-3.5 h-3.5 text-white/50 transition-all duration-300 group-hover:text-blue-400" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;