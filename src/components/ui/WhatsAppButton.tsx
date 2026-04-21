// src/components/ui/WhatsAppButton.tsx
import { MessageCircle } from "lucide-react";

type WhatsAppButtonProps = {
  phoneNumber: string;
  message?: string;
  variant?: "floating" | "inline" | "cta";
  text?: string;
  className?: string;
};

const WhatsAppButton = ({
  phoneNumber,
  message = "",
  variant = "cta",
  text = "CONTÁCTANOS",
  className = "",
}: WhatsAppButtonProps) => {
  const formattedNumber = phoneNumber.replace(/\D/g, "");
  const whatsappUrl = message
    ? `https://wa.me/${formattedNumber}?text=${encodeURIComponent(message)}`
    : `https://wa.me/${formattedNumber}`;

  if (variant === "floating") {
    return (
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={`fixed bottom-6 right-6 z-50 bg-green-500 hover:bg-green-600 text-white p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110 ${className}`}
        aria-label="WhatsApp"
      >
        <MessageCircle size={28} />
      </a>
    );
  }

  if (variant === "inline") {
    return (
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={`inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg transition-colors ${className}`}
      >
        <MessageCircle size={18} />
        <span>{text}</span>
      </a>
    );
  }

  // Botón CTA con animación (default)
  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`group relative overflow-hidden inline-flex items-center justify-center gap-2 px-6 md:px-6 xl:px-6 py-2.5 md:py-2.5 xl:py-3 text-sm xl:text-sm font-semibold border border-white/30 text-white/70 transition-all duration-300 ${className}`}
    >
      <span className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition" />
      <span className="relative z-10 group-hover:text-white">
        {text}
      </span>
    </a>
  );
};

export default WhatsAppButton;