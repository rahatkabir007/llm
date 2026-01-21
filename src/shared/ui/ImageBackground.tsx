import { ReactNode, useState } from "react";

interface ImageBackgroundProps {
  imageSrc: string;
  minHeight?: string;
  className?: string;
  children?: ReactNode;
}

export default function ImageBackground({
  imageSrc,
  minHeight = "min-h-[12rem] sm:min-h-[16rem] md:min-h-[20rem] lg:min-h-[24rem] xl:min-h-[28rem]",
  className = "",
  children,
}: ImageBackgroundProps) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className={`relative overflow-hidden w-full ${minHeight} ${className}`}>
      {!loaded && <div className="absolute inset-0 bg-slate-200 animate-pulse" />}
      <div
        className={`absolute inset-0 bg-cover bg-center transition-opacity duration-300 ${
          loaded ? "opacity-100" : "opacity-0"
        }`}
        style={{ backgroundImage: `url(${imageSrc})` }}
      />
      <img
        src={imageSrc}
        alt=""
        className="absolute inset-0 w-full h-full opacity-0 pointer-events-none"
        loading="lazy"
        decoding="async"
        onLoad={() => setLoaded(true)}
        onError={() => setLoaded(true)}
        aria-hidden="true"
      />
      {children}
    </div>
  );
}
