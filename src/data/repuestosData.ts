// ===== IMPORTAR IMÁGENES =====
import repuesto1 from "@/assets/repuestos/repuesto1.jpg";
import repuesto2 from "@/assets/repuestos/repuesto2.jpg";
import repuesto3 from "@/assets/repuestos/repuesto3.jpg";
import repuesto4 from "@/assets/repuestos/repuesto4.jpg";
import repuesto5 from "@/assets/repuestos/repuesto5.jpg";
import repuesto6 from "@/assets/repuestos/repuesto6.jpg";
import repuesto7 from "@/assets/repuestos/repuesto7.jpg";
import repuesto8 from "@/assets/repuestos/repuesto8.jpg";
import repuesto9 from "@/assets/repuestos/repuesto9.jpg";
import repuesto10 from "@/assets/repuestos/repuesto10.jpg";
import repuesto11 from "@/assets/repuestos/repuesto11.jpg";
import repuesto12 from "@/assets/repuestos/repuesto12.jpg";
import repuesto13 from "@/assets/repuestos/repuesto13.jpg";
import repuesto14 from "@/assets/repuestos/repuesto14.jpg";
import repuesto15 from "@/assets/repuestos/repuesto15.jpg";
import repuesto16 from "@/assets/repuestos/repuesto16.jpg";
import repuesto17 from "@/assets/repuestos/repuesto17.jpg";
import repuesto18 from "@/assets/repuestos/repuesto18.jpg";
import repuesto19 from "@/assets/repuestos/repuesto19.jpg";
import repuesto20 from "@/assets/repuestos/repuesto20.jpg";
import repuesto21 from "@/assets/repuestos/repuesto21.jpg";
import repuesto22 from "@/assets/repuestos/repuesto22.jpg";

export interface PartSpecs {
  dimensions?: string;
  material?: string;
}

export interface Repuesto {
  id: number;
  name: string;
  brand: string;
  category: string;
  partNumbers: string[];  // Múltiples números de parte
  partSpecs: Record<string, PartSpecs>; // Especificaciones por número de parte
  img: string;
}

export const repuestosData: Repuesto[] = [
  {
    id: 1,
    name: "Holder Juego Completo",
    brand: "Epiroc",
    category: "Holders",
    partNumbers: ["", "3128 3140 12", "3128 3140 13"],
    partSpecs: {
      "3128 3140 12": {
        dimensions: "50x50x120 mm",
        material: "Acero Aleado 4140"
      },
      "3128 3140 13": {
        dimensions: "52x52x125 mm",
        material: "Acero Aleado 4140"
      }
    },
    img: repuesto1
  },
  {
    id: 2,
    name: "Holder Set",
    brand: "Epiroc",
    category: "Holders",
    partNumbers: ["3128 3140 12"],
    partSpecs: {
      "3128 3140 12": {
        dimensions: "50x50x120 mm",
        material: "Acero Aleado"
      }
    },
    img: repuesto2
  },
  {
    id: 3,
    name: "Holder Set",
    brand: "Epiroc",
    category: "Holders",
    partNumbers: ["3128 3140 13"],
    partSpecs: {
      "3128 3140 13": {
        dimensions: "52x52x125 mm",
        material: "Acero Aleado"
      }
    },
    img: repuesto3
  },
  {
    id: 4,
    name: "Holder",
    brand: "Epiroc",
    category: "Holders",
    partNumbers: ["3128 0785 48"],
    partSpecs: {
      "3128 0785 48": {
        dimensions: "40x40x80 mm",
        material: "Acero Templado"
      }
    },
    img: repuesto4
  },
  {
    id: 5,
    name: "Holder",
    brand: "Epiroc",
    category: "Holders",
    partNumbers: ["3128 0785 49"],
    partSpecs: {
      "3128 0785 49": {
        dimensions: "42x42x85 mm",
        material: "Acero Aleado"
      }
    },
    img: repuesto5
  },
  {
    id: 6,
    name: "Sliding Piece",
    brand: "Epiroc",
    category: "Deslizantes",
    partNumbers: ["3128 3039 30"],
    partSpecs: {
      "3128 3039 30": {
        dimensions: "120x60x25 mm",
        material: "Bronce con lubricante sólido"
      }
    },
    img: repuesto6
  },
  {
    id: 7,
    name: "Key",
    brand: "Epiroc",
    category: "Chavetas",
    partNumbers: ["3128 0619 00"],
    partSpecs: {
      "3128 0619 00": {
        dimensions: "25x10x8 mm",
        material: "Acero AISI 1045"
      }
    },
    img: repuesto7
  },
  {
    id: 8,
    name: "Return Rope",
    brand: "Epiroc",
    category: "Cables",
    partNumbers: ["3128 0551 01"],
    partSpecs: {
      "3128 0551 01": {
        dimensions: "6mm x 5m",
        material: "Acero Galvanizado"
      }
    },
    img: repuesto8
  },
  {
    id: 9,
    name: "Pull Rope",
    brand: "Epiroc",
    category: "Cables",
    partNumbers: ["3128 2801 28"],
    partSpecs: {
      "3128 2801 28": {
        dimensions: "8mm x 10m",
        material: "Acero Galvanizado"
      }
    },
    img: repuesto9
  },
  {
    id: 10,
    name: "Buffer",
    brand: "Epiroc",
    category: "Amortiguadores",
    partNumbers: ["3125 0639 00"],
    partSpecs: {
      "3125 0639 00": {
        dimensions: "60x60x40 mm",
        material: "Poliuretano de alta densidad"
      }
    },
    img: repuesto10
  },
  {
    id: 11,
    name: "End Piece",
    brand: "Epiroc",
    category: "Piezas Finales",
    partNumbers: ["3128 0786 26"],
    partSpecs: {
      "3128 0786 26": {
        dimensions: "45x45x30 mm",
        material: "Acero Aleado"
      }
    },
    img: repuesto11
  },
  {
    id: 12,
    name: "Rope Tension",
    brand: "Epiroc",
    category: "Cables",
    partNumbers: ["3222 3097 49"],
    partSpecs: {
      "3222 3097 49": {
        dimensions: "120x40x25 mm",
        material: "Acero Aleado"
      }
    },
    img: repuesto12
  },
  {
    id: 13,
    name: "Cradle Plate",
    brand: "Epiroc",
    category: "Placas",
    partNumbers: ["3128 0484 00"],
    partSpecs: {
      "3128 0484 00": {
        dimensions: "200x150x12 mm",
        material: "Acero Estructural"
      }
    },
    img: repuesto13
  },
  {
    id: 14,
    name: "Dowel",
    brand: "Epiroc",
    category: "Pasadores",
    partNumbers: ["3128 3037 03"],
    partSpecs: {
      "3128 3037 03": {
        dimensions: "12x40 mm",
        material: "Acero Templado"
      }
    },
    img: repuesto14
  },
  {
    id: 15,
    name: "Pulley Wheel",
    brand: "Epiroc",
    category: "Poleas",
    partNumbers: ["3128 0784 30"],
    partSpecs: {
      "3128 0784 30": {
        dimensions: "150 mm diámetro",
        material: "Acero Fundido"
      }
    },
    img: repuesto15
  },
  {
    id: 16,
    name: "Back Head",
    brand: "Epiroc",
    category: "Cabezales",
    partNumbers: ["3128 2561 39"],
    partSpecs: {
      "3128 2561 39": {
        dimensions: "180x180x90 mm",
        material: "Acero Forjado"
      }
    },
    img: repuesto16
  },
  {
    id: 17,
    name: "Profile",
    brand: "Epiroc",
    category: "Perfiles",
    partNumbers: ["3128 0893 00"],
    partSpecs: {
      "3128 0893 00": {
        dimensions: "100x50x2000 mm",
        material: "Acero Laminado"
      }
    },
    img: repuesto17
  },
  {
    id: 18,
    name: "Cradle Plate",
    brand: "Epiroc",
    category: "Placas",
    partNumbers: ["3128 0782 58"],
    partSpecs: {
      "3128 0782 58": {
        dimensions: "250x180x15 mm",
        material: "Acero de Alta Resistencia"
      }
    },
    img: repuesto18
  },
  {
    id: 19,
    name: "Thread Insert",
    brand: "Epiroc",
    category: "Inserciones",
    partNumbers: [""],
    partSpecs: {},
    img: repuesto19
  },
  {
    id: 20,
    name: "Hose Drum",
    brand: "Epiroc",
    category: "Tambores",
    partNumbers: ["3128 0475 10"],
    partSpecs: {
      "3128 0475 10": {
        dimensions: "300 mm diámetro",
        material: "Acero Estructural"
      }
    },
    img: repuesto20
  },
  {
    id: 21,
    name: "Cradle",
    brand: "Epiroc",
    category: "Soportes",
    partNumbers: ["3128 3061 74"],
    partSpecs: {
      "3128 3061 74": {
        dimensions: "400x300x50 mm",
        material: "Acero Estructural"
      }
    },
    img: repuesto21
  },
  {
    id: 22,
    name: "Dowel",
    brand: "Epiroc",
    category: "Pasadores",
    partNumbers: ["3125 0634 00", "1234 1234 22", "3333 3333 22", "5555 5555 55", "4561 5464 00", "6666 6666 66"],
    partSpecs: {
      "3125 0634 00": {
        dimensions: "16x60 mm",
        material: "Acero Templado"
      },
      "1234 1234 22": {
        dimensions: "20x80 mm",
        material: "Acero Inoxidable"
      },
      "3333 3333 22": {
        dimensions: "12x45 mm",
        material: "Acero Aleado"
      },
      "5555 5555 55": {
        dimensions: "25x100 mm",
        material: "Acero Templado"
      },
      "4561 5464 00": {
        dimensions: "18x70 mm",
        material: "Acero Aleado"
      },
      "6666 6666 66": {
        dimensions: "30x120 mm",
        material: "Acero Inoxidable"
      }
    },
    img: repuesto22
  }
];

// Categorías únicas para filtros
export const categories = [...new Set(repuestosData.map(p => p.category))].sort();

// Marcas fijas
export const brands: string[] = ["Epiroc", "Sandvik", "Resemin"];