import { ReactNode } from "react";

interface SectionContainerProps {
  bgColor?: string;
  textColor?: string;
  padding?: string;
  className?: string;
  children: ReactNode;
  id?: string;
}

export default function SectionContainer({
  bgColor = "bg-white",
  textColor = "",
  padding = "py-12 md:py-20",
  className = "",
  children,
  id,
}: SectionContainerProps) {
  return (
    <section
      id={id}
      className={`${bgColor} ${textColor} p-0 ${className}`}
    >
      <div className={`container ${padding}`}>{children}</div>
    </section>
  );
}
