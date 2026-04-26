import { ReactNode } from "react";

interface SlideLayoutProps {
  children: ReactNode;
  pageNumber: number;
  totalPages: number;
  variant?: "default" | "title" | "closing";
}

const WaveLines = () => (
  <div className="wave-decoration">
    <svg viewBox="0 0 800 1000" preserveAspectRatio="none">
      {Array.from({ length: 14 }).map((_, i) => (
        <path
          key={i}
          d={`M ${100 + i * 35} 0 Q ${300 + i * 30} ${400 + i * 10} ${600 + i * 25} 1000`}
          opacity={0.3 + i * 0.04}
        />
      ))}
    </svg>
  </div>
);

const PoweredBy = () => (
  <div className="absolute top-12 right-16 flex flex-col items-end gap-1 z-10">
    <span className="font-sans-body text-[14px] text-slide-muted/70">Powered by</span>
    <div className="flex items-baseline gap-1">
      <span className="font-mono-display text-[28px] text-slide-muted/80 lowercase">steam</span>
      <span className="font-mono-display text-[28px] text-slide-cyan lowercase italic">a</span>
    </div>
  </div>
);

export const SlideLayout = ({ children, pageNumber, totalPages, variant = "default" }: SlideLayoutProps) => {
  const isFull = variant === "title" || variant === "closing";

  return (
    <div className="slide-root relative w-[1920px] h-[1080px] bg-gradient-slide overflow-hidden">
      {/* Top brand strip for default slides */}
      {variant === "default" && (
        <div className="absolute top-0 left-0 right-0 h-[140px] bg-gradient-to-b from-[hsl(var(--slide-bg-start))] to-transparent" />
      )}

      <WaveLines />
      <PoweredBy />

      {/* Content area */}
      <div className="relative z-10 w-full h-full flex flex-col">
        <div className={`flex-1 ${isFull ? "p-24" : "px-24 pt-40 pb-32"}`}>
          {children}
        </div>

        {/* Footer bar */}
        <div className="absolute bottom-0 left-0 right-0 h-[60px] bg-slide-footer flex items-center justify-between px-12 font-mono-display text-[18px] text-slide-text/90 z-20">
          <span>26-Apr-26</span>
          <span className="tracking-wider">www.iris.steam-a.com</span>
          <span>{pageNumber}</span>
        </div>
      </div>
    </div>
  );
};
