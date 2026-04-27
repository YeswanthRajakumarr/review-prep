import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Maximize2, Minimize2 } from "lucide-react";
import { ScaledSlide } from "@/components/slides/ScaledSlide";
import { slides } from "@/components/slides/slideData";
import { Button } from "@/components/ui/button";
import irisLogo from "@/assets/Iris-Logo.png";

const TIMER_DURATION = 30 * 60; // 25 minutes in seconds

const Index = () => {
  const [current, setCurrent] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [timeLeft, setTimeLeft] = useState(TIMER_DURATION);

  const total = slides.length;
  const Slide = slides[current].component;

  const go = useCallback(
    (delta: number) => setCurrent((c) => Math.min(Math.max(c + delta, 0), total - 1)),
    [total]
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === " " || e.key === "PageDown") go(1);
      else if (e.key === "ArrowLeft" || e.key === "PageUp") go(-1);
      else if (e.key === "Home") setCurrent(0);
      else if (e.key === "End") setCurrent(total - 1);
      else if (e.key === "f" || e.key === "F") toggleFullscreen();
      else if (e.key === "Escape" && document.fullscreenElement) document.exitFullscreen();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, total]);

  useEffect(() => {
    const onFs = () => {
      const entering = !!document.fullscreenElement;
      setIsFullscreen(entering);
      if (!entering) setTimeLeft(TIMER_DURATION); // reset on exit
    };
    document.addEventListener("fullscreenchange", onFs);
    return () => document.removeEventListener("fullscreenchange", onFs);
  }, []);

  useEffect(() => {
    if (!isFullscreen) return;
    const interval = setInterval(() => {
      setTimeLeft((t) => (t > 0 ? t - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, [isFullscreen]);

  const mins = String(Math.floor(timeLeft / 60)).padStart(2, "0");
  const secs = String(timeLeft % 60).padStart(2, "0");
  const timerColor =
    timeLeft <= 60 ? "text-red-400 animate-pulse" :
    timeLeft <= 300 ? "text-amber-400" :
    "text-slide-cyan";

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) document.documentElement.requestFullscreen();
    else document.exitFullscreen();
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Top toolbar */}
      {!isFullscreen && (
        <header className="h-14 border-b border-slide-line/20 flex items-center justify-between px-6 bg-slide-footer">
          <div className="flex items-center gap-3">
            <img src={irisLogo} alt="Iris Logo" className="h-6 object-contain" />
            <span className="font-sans-body text-sm text-slide-muted">· Appraisal Review · Yeswanth Rajakumar</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="font-mono text-sm text-slide-muted">
              {String(current + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
            </span>
            <Button
              variant="ghost"
              size="sm"
              className="text-slide-text hover:text-slide-cyan hover:bg-slide-panel"
              onClick={toggleFullscreen}
            >
              {isFullscreen ? <Minimize2 className="w-4 h-4 mr-2" /> : <Maximize2 className="w-4 h-4 mr-2" />}
              Present
            </Button>
          </div>
        </header>
      )}

      <main className="flex-1 flex overflow-hidden">
        {/* Thumbnails */}
        {!isFullscreen && (
          <aside className="w-56 border-r border-slide-line/20 bg-slide-footer/60 overflow-y-auto py-3">
            {slides.map((s, i) => {
              const Thumb = s.component;
              const active = i === current;
              return (
                <button
                  key={s.id}
                  onClick={() => setCurrent(i)}
                  className={`w-full px-3 py-2 flex items-start gap-3 text-left transition-colors ${
                    active ? "bg-slide-panel" : "hover:bg-slide-panel/40"
                  }`}
                >
                  <span className={`font-mono text-xs mt-1 ${active ? "text-slide-cyan" : "text-slide-dim"}`}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="flex-1 min-w-0">
                    <div
                      className={`aspect-video w-full rounded border overflow-hidden ${
                        active ? "border-slide-cyan shadow-glow" : "border-slide-line/30"
                      }`}
                    >
                      <ScaledSlide>
                        <Thumb />
                      </ScaledSlide>
                    </div>
                    <p
                      className={`mt-1 font-sans-body text-xs truncate ${
                        active ? "text-slide-text" : "text-slide-muted"
                      }`}
                    >
                      {s.title}
                    </p>
                  </div>
                </button>
              );
            })}
          </aside>
        )}

        {/* Canvas */}
        <section className="flex-1 relative bg-background flex items-center justify-center p-6">
          <div className="relative w-full h-full max-w-full">
            <ScaledSlide className="rounded-lg shadow-glow">
              <Slide />
            </ScaledSlide>
          </div>

          {/* Nav pills */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-slide-footer/80 backdrop-blur-md border border-slide-line/30 rounded-full px-3 py-2 z-30">
            <Button
              variant="ghost"
              size="icon"
              className="h-9 w-9 rounded-full text-slide-text hover:text-slide-cyan hover:bg-slide-panel"
              onClick={() => go(-1)}
              disabled={current === 0}
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>
            <span className="font-mono text-sm text-slide-text px-2 min-w-[64px] text-center">
              {current + 1} / {total}
            </span>
            <Button
              variant="ghost"
              size="icon"
              className="h-9 w-9 rounded-full text-slide-text hover:text-slide-cyan hover:bg-slide-panel"
              onClick={() => go(1)}
              disabled={current === total - 1}
            >
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>
        </section>
      </main>

      {/* Fullscreen Timer — fixed outside slide canvas */}
      {isFullscreen && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-black/60 backdrop-blur-md border border-white/10 rounded-full px-5 py-2.5">
          <span className={`font-mono-display text-[22px] font-bold leading-none tracking-widest ${timerColor}`}>
            {mins}:{secs}
          </span>
          <span className="font-mono-display text-[10px] tracking-[0.2em] uppercase text-white/40">
            {timeLeft === 0 ? "Time's up" : "left"}
          </span>
        </div>
      )}
    </div>
  );
};

export default Index;
