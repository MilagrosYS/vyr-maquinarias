import { useState } from "react";
import { Menu, X, Search } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useLocation } from "react-router-dom";
import logoImg from "@/assets/logos/logo.png";
import { FaWhatsapp } from "react-icons/fa";

const WHATSAPP_NUMBER = "51941113500";

const navLinks = [
  { label: "Inicio", href: "/" },
  { label: "Nosotros", href: "/nosotros" },
  { label: "Servicios", href: "/servicios" },
  { label: "Repuestos", href: "/repuestos" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  const isActive = (href: string) => location.pathname === href;

  return (
    <>
      {/* ================= TOP BAR ================= */}
      <div className="w-full bg-[#022e75] text-white">
        <div className="w-full grid grid-cols-3 items-center px-2 md:px-4 xl:px-6 py-6 xl:py-4 gap-4">

    {/* LOGO */}
    <div className="flex items-center">
      <Link to="/" className="shrink-0">
        <img
          src={logoImg}
          alt="VyR Maquinarias"
          className="h-20 md:h-24 xl:h-24 2xl:h-32 w-auto object-contain"
        />
      </Link>
    </div>

    {/* SEARCH (CENTRADO REAL) */}
    <div className="hidden md:flex justify-center">
      <div className="w-full max-w-md xl:max-w-lg 2xl:max-w-xl">
        <div className="flex w-full overflow-hidden rounded-full bg-white shadow-md">
          <input
            type="text"
            placeholder="Buscar repuestos o servicios"
            className="flex-1 px-5 py-2.5 text-sm xl:text-base text-gray-700 outline-none"
          />
          <button className="px-5 bg-black text-white flex items-center justify-center">
            <Search size={18} />
          </button>
        </div>
      </div>
    </div>

    {/* WHATSAPP */}
    <div className="flex items-center justify-end gap-3">
      <a
        href={`https://wa.me/${WHATSAPP_NUMBER}`}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center w-11 h-11 xl:w-12 xl:h-12 rounded-full bg-green-500 hover:bg-green-600 transition shadow-lg"
      >
        <FaWhatsapp className="text-white text-xl xl:text-2xl" />
      </a>

      {/* MOBILE */}
      <button
        onClick={() => setOpen(!open)}
        className="md:hidden"
      >
        {open ? <X size={26} /> : <Menu size={26} />}
      </button>
    </div>

  </div>
</div>

      {/* ================= BOTTOM NAV ================= */}
      <div className="relative flex justify-center z-40">
        
        {/* CONTENEDOR */}
        <div className="relative -mt-6">

          {/* TRIÁNGULO IZQUIERDO */}
<div className="absolute -left-6 top-0 w-0 h-0 
  border-b-[24px] border-b-black
  border-l-[24px] border-l-transparent" />

{/* TRIÁNGULO DERECHO */}
<div className="absolute -right-6 top-0 w-0 h-0 
  border-b-[24px] border-b-black
  border-r-[24px] border-r-transparent" />
          {/* MENU */}
          <div className="bg-white shadow-xl px-8 py-3 flex gap-8">
            {navLinks.map((link) => {
              const active = isActive(link.href);

              return (
                <Link
                  key={link.href}
                  to={link.href}
                  className={`relative px-3 py-2 text-sm font-semibold transition ${
                    active
                      ? "bg-black text-white rounded-md"
                      : "text-gray-700 hover:text-black"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      {/* ================= MOBILE MENU ================= */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden bg-white shadow-lg px-6 py-6"
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className="text-gray-800 font-medium"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;