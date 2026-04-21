import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useLocation } from "react-router-dom";
import logoImg from "@/assets/logos/logo-nav.png";

type NavLink = {
  label: string;
  href: string;
};

const navLinks: NavLink[] = [
  { label: "Inicio", href: "/" },
  { label: "Nosotros", href: "/nosotros" },
  { label: "Servicios", href: "/servicios" },
  { label: "Repuestos", href: "/repuestos" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  const isHomePage = location.pathname === "/";
  const isActive = (href: string) => location.pathname === href;
  const isTransparent = isHomePage && !scrolled;

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    let ticking = false;

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(() => {
          setScrolled(window.scrollY > 50);
          ticking = false;
        });
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (open) {
      document.body.classList.add("overflow-hidden");
    } else {
      document.body.classList.remove("overflow-hidden");
    }
    return () => document.body.classList.remove("overflow-hidden");
  }, [open]);

  const navbarBg = isTransparent
    ? "bg-white shadow-md md:bg-transparent md:shadow-none"
    : "bg-white shadow-md";

  return (
    <>
      <div className="fixed top-2 xl:top-4 2xl:top-6 left-0 right-0 z-50 flex justify-center px-4 xl:px-8 2xl:px-10">
        <div className="w-full max-w-6xl xl:max-w-full mx-auto">
          <div
            className={`${navbarBg} border ${
              isTransparent
                ? "border-gray-100 md:border-transparent"
                : "border-gray-100"
            } rounded-lg px-4 xl:px-6 2xl:px-8 transition-all duration-300`}
          >
            <div className="flex h-14 md:h-16 xl:h-16 2xl:h-20 items-center justify-between">
              <Link to="/" className="flex items-center shrink-0">
                <img
                  src={logoImg}
                  alt="VyR Maquinarias"
                  className="h-8 md:h-10 xl:h-12 2xl:h-16 w-auto object-contain"
                />
              </Link>

              <nav className="hidden md:flex items-center gap-4 lg:gap-6 xl:gap-8 2xl:gap-12">
                {navLinks.map((link) => {
                  const active = isActive(link.href);
                  return (
                    <Link
                      key={link.href}
                      to={link.href}
                      className={`relative uppercase tracking-[0.15em] font-medium transition-colors duration-300 ${
                        active
                          ? "text-blue-600"
                          : "text-gray-600 hover:text-blue-600"
                      } text-xs xl:text-sm 2xl:text-base`}
                    >
                      {link.label}
                      {active && (
                        <span className="absolute -bottom-1.5 xl:-bottom-2 left-0 h-[2px] w-full rounded-full bg-blue-600" />
                      )}
                    </Link>
                  );
                })}
              </nav>

              <button
                onClick={() => setOpen((prev) => !prev)}
                aria-label={open ? "Cerrar menú" : "Abrir menú"}
                aria-expanded={open}
                aria-controls="mobile-menu"
                className="md:hidden p-2 rounded-lg transition-colors text-gray-600 hover:bg-gray-100"
              >
                {open ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            key="overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 md:hidden bg-black/50"
            onClick={() => setOpen(false)}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {open && (
          <motion.div
            key="menu"
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className="fixed top-20 left-4 right-4 z-40 md:hidden bg-white rounded-lg shadow-xl border border-gray-100 overflow-hidden"
          >
            <div className="px-4 py-4">
              <div className="flex flex-col gap-1">
                {navLinks.map((link) => {
                  const active = isActive(link.href);
                  return (
                    <motion.div key={link.href} whileTap={{ scale: 0.98 }}>
                      <Link
                        to={link.href}
                        className={`block text-sm uppercase tracking-[0.15em] py-3 px-4 rounded-lg transition-all ${
                          active
                            ? "text-blue-600 font-semibold bg-blue-50"
                            : "text-gray-900 hover:text-blue-600 hover:bg-gray-50"
                        }`}
                      >
                        {link.label}
                      </Link>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;