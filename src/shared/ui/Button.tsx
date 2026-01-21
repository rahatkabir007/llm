import { Link } from "react-router-dom";
import { ReactNode } from "react";

interface ButtonProps {
  variant?: "primary" | "secondary" | "outline" | "transparent";
  size?: "sm" | "md" | "lg";
  children: ReactNode;
  onClick?: (e: React.MouseEvent) => void;
  to?: string;
  disabled?: boolean;
  className?: string;
  type?: "button" | "submit" | "reset";
}

export default function Button({
  variant = "primary",
  size = "md",
  children,
  onClick,
  to,
  disabled = false,
  className = "",
  type = "button",
}: ButtonProps) {
  const baseClasses =
    "cursor-pointer font-black no-underline inline-flex items-center gap-2 leading-none select-none whitespace-nowrap transition-colors";

  const sizeClasses = {
    sm: "py-2.5 px-6 text-sm",
    md: "py-3.5 px-6 text-sm",
    lg: "py-3.5 px-6 text-lg",
  };

  const variantClasses = {
    primary:
      "bg-accent-2 text-white border-2 border-white hover:bg-accent-2",
    secondary:
      "bg-white text-ink border border-accent-2 hover:bg-accent-2 hover:text-white",
    outline:
      "bg-transparent text-white border border-white hover:bg-white/10",
    transparent:
      "bg-transparent text-white border border-accent-1 hover:bg-white/10",
  };

  const classes = `${baseClasses} ${sizeClasses[size]} ${variantClasses[variant]} ${className} ${
    disabled ? "opacity-50 cursor-not-allowed" : ""
  }`.trim();

  if (to) {
    return (
      <Link
        to={to}
        className={classes}
        onClick={onClick as any}
        aria-disabled={disabled}
      >
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      className={classes}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
}
