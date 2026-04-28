import { ReactNode } from "react";
import darkPoweredBy from "@/assets/powered-by-for-dark-theme.png";
import lightPoweredBy from "@/assets/powered-by-for-light-theme.png";


interface SlideLayoutProps {
  children: ReactNode;
  pageNumber: number;
  totalPages: number;
  variant?: "default" | "title" | "closing" | "plain";
  theme?: "dark" | "light" | "mint";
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

const PoweredBy = ({ theme, isPlain }: { theme: string; isPlain: boolean }) => (
  <div className="absolute top-8 right-16 z-10">
    <img 
      src={(theme === 'light' || isPlain) ? lightPoweredBy : darkPoweredBy} 
      alt="Powered by Steam-A" 
      className="h-16 w-auto object-contain"
    />
  </div>
);

export const SlideLayout = ({ children, pageNumber, totalPages, variant = "default", theme = "dark" }: SlideLayoutProps) => {
  const isFull = variant === "title" || variant === "closing";
  const isPlain = variant === "plain";

  return (
    <div className={`slide-root theme-${theme} relative w-[1920px] h-[1080px] ${isPlain ? 'bg-white' : 'bg-gradient-slide'} overflow-hidden`}>
      {/* Top brand strip for default slides */}
      {variant === "default" && (
        <div className="absolute top-0 left-0 right-0 h-[140px] bg-gradient-to-b from-[hsl(var(--slide-bg-start))] to-transparent" />
      )}

      {!isPlain && <WaveLines />}
      <PoweredBy theme={theme} isPlain={isPlain} />

      {/* Content area */}
      <div className="relative z-10 w-full h-full flex flex-col">
        <div className={`flex-1 ${isFull ? "pt-12 px-24 pb-24" : isPlain ? "px-20 pt-28 pb-24" : "px-24 pt-40 pb-32"}`}>
          {children}
        </div>

        {/* Footer bar */}
        <div className={`absolute bottom-0 left-0 right-0 h-[60px] flex items-center justify-between px-12 font-mono-display text-[18px] z-20 ${
          isPlain ? 'bg-black/5 text-black/60' : 'bg-slide-footer text-slide-text/90'
        }`}>
          <span className="w-1/3 text-left">28-Apr-2026</span>
          
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <span className="tracking-wider text-[16px]">www.iris.steam-a.com</span>
          </div>

          <span className="w-1/3 text-right">{pageNumber}</span>
        </div>

      </div>
    </div>
  );
};
