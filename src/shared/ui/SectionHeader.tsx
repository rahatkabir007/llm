interface SectionHeaderProps {
  label: string;
  color?: "accent-2" | "accent-1" | "white" | "accent-3";
  className?: string;
}

export default function SectionHeader({
  label,
  color = "accent-2",
  className = "",
}: SectionHeaderProps) {
  const colorClasses = {
    "accent-2": "text-accent-2",
    "accent-1": "text-accent-1",
    white: "text-white",
    "accent-3": "text-accent-3",
  };

  return (
    <div
      className={`${colorClasses[color]} font-black text-sm tracking-wider uppercase mb-4 ${className}`}
    >
      {label}
    </div>
  );
}
