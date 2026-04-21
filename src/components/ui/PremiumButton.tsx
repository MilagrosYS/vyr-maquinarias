import { ReactNode } from "react";

interface PremiumButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  variant?: "premium" | "outline-premium" | "outline-white";
  className?: string;
  icon?: ReactNode;
  size?: "sm" | "md" | "lg";
}

const PremiumButton = ({
  children,
  href,
  onClick,
  type = "button",
  variant = "outline-premium",
  className = "",
  icon,
  size = "sm",
}: PremiumButtonProps) => {
  const baseStyles = {
    premium: "btn-premium",
    "outline-premium": "btn-outline-premium",
    "outline-white": "btn-outline-white",
  };

  const sizeStyles = {
    sm: "px-4 py-2 text-[10px] sm:text-[11px] gap-1.5",
    md: "px-6 py-2.5 text-xs sm:text-sm gap-2",
    lg: "px-8 py-3 text-sm sm:text-base gap-2.5",
  };

  const buttonContent = (
    <>
      {icon && <span className="relative z-10 flex items-center">{icon}</span>}
      <span className="relative z-10">{children}</span>
    </>
  );

  const commonClassName = `${baseStyles[variant]} ${sizeStyles[size]} ${className}`;

  if (href) {
    return (
      <a href={href} className={commonClassName}>
        {buttonContent}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={commonClassName}>
      {buttonContent}
    </button>
  );
};

export default PremiumButton;