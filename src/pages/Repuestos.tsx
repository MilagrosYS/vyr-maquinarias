// src/pages/Repuestos.tsx
import { useState, useMemo, useEffect, useRef, useCallback } from "react";
import { motion } from "framer-motion";
import { Search, ChevronLeft, ChevronRight, Filter, X, Layers } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { repuestosData, brands, categories } from "@/data/repuestosData";

// ==================== CONSTANTES ====================
const ITEMS_PER_PAGE = 12;
const MOBILE_ITEMS_PER_PAGE = 8;
const DEBOUNCE_DELAY = 300;

// ==================== HOOK DE DEBOUNCE ====================
function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);
  useEffect(() => {
    const handler = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(handler);
  }, [value, delay]);
  return debouncedValue;
}

// ==================== ANIMACIONES ====================
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as any } },
};

const fadeInLeft = {
  hidden: { opacity: 0, x: -20 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.5, delay: 0.2 } },
};

// ==================== COMPONENTE PRINCIPAL ====================
const Repuestos = () => {
  const [search, setSearch] = useState("");
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [page, setPage] = useState(1);
  const [isMobile, setIsMobile] = useState(false);
  
  const dashboardRef = useRef<HTMLDivElement>(null);
  const isFirstRender = useRef(true);
  const debouncedSearch = useDebounce(search, DEBOUNCE_DELAY);

  // Detectar móvil
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  // ==================== SCROLL AL CAMBIAR DE PÁGINA ====================
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    
    if (dashboardRef.current) {
      const offset = 80;
      const elementPosition = dashboardRef.current.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - offset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  }, [page]);

  // ==================== FILTROS ====================
  const toggleBrand = (brand: string) => {
    setSelectedBrands((prev) =>
      prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand]
    );
    setPage(1);
  };

  const toggleCategory = (category: string) => {
    setSelectedCategories((prev) =>
      prev.includes(category) ? prev.filter((c) => c !== category) : [...prev, category]
    );
    setPage(1);
  };

  const clearFilters = () => {
    setSelectedBrands([]);
    setSelectedCategories([]);
    setSearch("");
    setPage(1);
  };

  // ==================== FILTRADO Y PAGINACIÓN ====================
  const filtered = useMemo(() => {
    return repuestosData.filter((p) => {
      const matchSearch =
        debouncedSearch === "" ||
        p.name.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
        p.brand.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
        p.category.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
        p.partNumbers.some(pn => pn.toLowerCase().includes(debouncedSearch.toLowerCase()));
      
      const matchBrand = selectedBrands.length === 0 || selectedBrands.includes(p.brand);
      const matchCategory = selectedCategories.length === 0 || selectedCategories.includes(p.category);
      
      return matchSearch && matchBrand && matchCategory;
    });
  }, [debouncedSearch, selectedBrands, selectedCategories]);

  const perPage = isMobile ? MOBILE_ITEMS_PER_PAGE : ITEMS_PER_PAGE;
  const totalPages = Math.ceil(filtered.length / perPage);
  const paginated = filtered.slice((page - 1) * perPage, page * perPage);
  const hasActiveFilters = selectedBrands.length > 0 || selectedCategories.length > 0 || search !== "";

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
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] as any }}
            className="text-3xl xl:text-5xl 2xl:text-6xl font-heading font-bold text-white uppercase tracking-tight"
          >
            Catálogo de Repuestos
          </motion.h1>
        </div>
      </section>

      {/* ==================== DASHBOARD ==================== */}
      <section 
        ref={dashboardRef}
        className="relative py-10 xl:py-16 2xl:py-20 px-4 md:px-8 overflow-hidden bg-bg-light"
      >
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500/30 to-transparent" />
        
        <div className="container mx-auto relative z-10">
          
          {/* ========== MOBILE FILTROS ========== */}
          <div className="md:hidden mb-6">
            <div className="relative mb-6">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-700" />
              <Input
                placeholder="Buscar repuesto..."
                value={search}
                onChange={(e) => { setSearch(e.target.value); setPage(1); }}
                className="pl-10 h-10 border-gray-300 text-sm focus:border-blue-500 bg-white"
              />
            </div>
            
            <div className="mb-4">
              <div className="flex items-center gap-2 mb-2">
                <Filter size={14} className="text-blue-600" />
                <span className="text-xs font-semibold text-gray-700 uppercase tracking-wide">Marcas</span>
              </div>
              <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide pb-1">
                {brands.map((brand) => (
                  <button
                    key={brand}
                    onClick={() => toggleBrand(brand)}
                    className={`shrink-0 px-3 py-1.5 text-xs font-medium border transition-all duration-300 whitespace-nowrap ${
                      selectedBrands.includes(brand)
                        ? "bg-blue-600 text-white border-blue-600"
                        : "border-gray-300 text-gray-700 hover:border-blue-500/50 bg-white"
                    }`}
                  >
                    {brand}
                  </button>
                ))}
              </div>
            </div>
            
            <div className="mb-4">
              <div className="flex items-center gap-2 mb-2">
                <Layers size={14} className="text-blue-600" />
                <span className="text-xs font-semibold text-gray-700 uppercase tracking-wide">Categorías</span>
              </div>
              <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide pb-1">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => toggleCategory(category)}
                    className={`shrink-0 px-3 py-1.5 text-xs font-medium border transition-all duration-300 whitespace-nowrap ${
                      selectedCategories.includes(category)
                        ? "bg-blue-600 text-white border-blue-600"
                        : "border-gray-300 text-gray-700 hover:border-blue-500/50 bg-white"
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>
            
            <div className="flex justify-between items-center mt-3 pt-2 border-t border-gray-100">
              <p className="text-xs text-gray-500">{filtered.length} repuestos encontrados</p>
              {hasActiveFilters && (
                <button
                  onClick={clearFilters}
                  className="text-xs text-blue-600 flex items-center gap-1"
                >
                  <X size={12} /> Limpiar filtros
                </button>
              )}
            </div>
          </div>

          <div className="flex flex-col md:flex-row gap-6 xl:gap-8">
            
            {/* ========== DESKTOP SIDEBAR ========== */}
            <motion.aside
              variants={fadeInLeft}
              initial="hidden"
              animate="visible"
              className="hidden md:block w-56 xl:w-64 shrink-0"
            >
              <div className="sticky top-28 space-y-6">
                <div className="border-b border-gray-200 pb-4">
                  <h3 className="font-heading font-semibold text-gray-900 text-sm mb-1">Filtros</h3>
                  <p className="text-sm text-gray-500">{filtered.length} repuestos encontrados</p>
                </div>

                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-gray-500 font-semibold mb-4">Marca</p>
                  <div className="space-y-3">
                    {brands.map((brand) => (
                      <label key={brand} className="flex items-center gap-3 cursor-pointer group">
                        <Checkbox
                          checked={selectedBrands.includes(brand)}
                          onCheckedChange={() => toggleBrand(brand)}
                          className="border-gray-300 data-[state=checked]:bg-blue-600 data-[state=checked]:border-blue-600 w-4 h-4"
                        />
                        <span className="text-sm text-gray-900 group-hover:text-blue-600 transition-colors">{brand}</span>
                        <span className="text-xs text-gray-500 ml-auto">
                          ({repuestosData.filter(p => p.brand === brand).length})
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-gray-500 font-semibold mb-4">Categoría</p>
                  <div className="space-y-3">
                    {categories.map((category) => (
                      <label key={category} className="flex items-center gap-3 cursor-pointer group">
                        <Checkbox
                          checked={selectedCategories.includes(category)}
                          onCheckedChange={() => toggleCategory(category)}
                          className="border-gray-300 data-[state=checked]:bg-blue-600 data-[state=checked]:border-blue-600 w-4 h-4"
                        />
                        <span className="text-sm text-gray-900 group-hover:text-blue-600 transition-colors">{category}</span>
                        <span className="text-xs text-gray-500 ml-auto">
                          ({repuestosData.filter(p => p.category === category).length})
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                {hasActiveFilters && (
                  <button
                    onClick={clearFilters}
                    className="text-xs text-blue-600 hover:underline flex items-center gap-1"
                  >
                    <X size={12} /> Limpiar todos los filtros
                  </button>
                )}
              </div>
            </motion.aside>

            {/* ========== MAIN CONTENT ========== */}
            <div className="flex-1 min-w-0">
              
              {/* Desktop search */}
              <div className="hidden md:block relative mb-6">
                <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                <Input
                  placeholder="Buscar por nombre, marca, categoría o número de parte..."
                  value={search}
                  onChange={(e) => { setSearch(e.target.value); setPage(1); }}
                  className="pl-12 h-12 border-gray-300 text-sm focus:border-blue-500 bg-white"
                />
              </div>

              {/* Grid de repuestos */}
              {paginated.length > 0 ? (
                <div className="grid grid-cols-2 sm:grid-cols-2 xl:grid-cols-4 gap-3 sm:gap-4">
                  {paginated.map((part, i) => {
                    const matchingPartNumber = search !== "" 
                      ? part.partNumbers.find(pn => pn.toLowerCase().includes(search.toLowerCase()))
                      : null;
                    
                    const displayPartNumber = matchingPartNumber 
                      || part.partNumbers.find(pn => pn !== "") 
                      || "";

                    return (
                      <Link to={`/repuestos/${part.id}?search=${encodeURIComponent(search)}`} key={part.id}>
                        <motion.div
                          initial={{ opacity: 0, y: 25 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.4, delay: i * 0.03 }}
                          className="group cursor-pointer"
                        >
                          <div className="border border-gray-200 aspect-square overflow-hidden hover:border-blue-500/50 transition-all duration-500 relative bg-white">
                            <img
                              src={part.img}
                              alt={part.name}
                              width={300}
                              height={300}
                              fetchPriority={i < 4 ? "high" : "low"}
                              loading="lazy"
                              className="w-full h-full object-cover transition-transform duration-700"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                          </div>
                          <div className="p-3 border border-t-0 border-gray-200 hover:border-blue-500/50 transition-colors duration-500 bg-white">
                            <p className="text-xs xl:text-xs 2xl:text-xs uppercase tracking-[0.2em] text-blue-600 font-semibold mb-1">
                              {part.brand}
                            </p>
                            <h3 className="font-heading font-semibold text-gray-900 text-sm xl:text-sm 2xl:text-base mb-1 line-clamp-2">
                              {part.name}
                            </h3>
                            {displayPartNumber && (
                              <p className="text-sm xl:text-sm 2xl:text-base text-gray-500 font-mono">
                                {displayPartNumber}
                              </p>
                            )}
                          </div>
                        </motion.div>
                      </Link>
                    );
                  })}
                </div>
              ) : (
                <div className="text-center py-16">
                  <p className="text-gray-800 text-sm">No se encontraron repuestos con esos criterios.</p>
                </div>
              )}

              {/* Paginación */}
              {totalPages > 1 && (
                <div className="flex items-center justify-center gap-1.5 mt-10 xl:mt-12">
                  <button
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    disabled={page === 1}
                    className="w-9 h-9 border border-gray-300 flex items-center justify-center hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all duration-300 disabled:opacity-30 disabled:pointer-events-none bg-white"
                  >
                    <ChevronLeft size={14} />
                  </button>
                  
                  {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
                    let pageNum;
                    if (totalPages <= 5) {
                      pageNum = i + 1;
                    } else if (page <= 3) {
                      pageNum = i + 1;
                    } else if (page >= totalPages - 2) {
                      pageNum = totalPages - 4 + i;
                    } else {
                      pageNum = page - 2 + i;
                    }
                    return (
                      <button
                        key={pageNum}
                        onClick={() => setPage(pageNum)}
                        className={`w-9 h-9 border flex items-center justify-center text-sm font-medium transition-all duration-300 ${
                          pageNum === page
                            ? "bg-blue-600 text-white border-blue-600"
                            : "border-gray-300 hover:bg-blue-600 hover:text-white hover:border-blue-600 bg-white text-gray-700"
                        }`}
                      >
                        {pageNum}
                      </button>
                    );
                  })}
                  
                  {totalPages > 5 && page < totalPages - 2 && (
                    <span className="text-gray-500">...</span>
                  )}
                  
                  <button
                    onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                    disabled={page === totalPages}
                    className="w-9 h-9 border border-gray-300 flex items-center justify-center hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all duration-300 disabled:opacity-30 disabled:pointer-events-none bg-white"
                  >
                    <ChevronRight size={14} />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default Repuestos;