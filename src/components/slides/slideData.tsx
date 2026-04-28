import { ReactNode, useState, useEffect } from "react";
import confetti from "canvas-confetti";
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Tooltip } from "recharts";

import { SlideLayout } from "./SlideLayout";
import { SLIDE_CONTENT } from "./content";
import {
  Zap, Wrench, Cpu, TrendingUp, Lock, CheckCircle2, Circle,
  ArrowRight, ArrowLeft, Terminal, Info, LayoutGrid, Target, Smartphone, Car
} from "lucide-react";

import irisLogo from "@/assets/Iris-Logo.png";
import teamPhoto from "@/assets/team.jpg";
import imgLiveNotifications from "@/assets/contributions/live-notifications.png";
import imgRoneRbac from "@/assets/contributions/rone-rbac.png";

import roneLogo from "@/assets/rone.png";
import bpLogo from "@/assets/bp-pulse-logo.png";
import aiLogo from "@/assets/ai-iniatives.png";

import prometheusLogo from "@/assets/tools/Prometheus.png";
import rnLogo from "@/assets/tools/React-Native.png";
import adoLogo from "@/assets/tools/ado.png";
import airshipLogo from "@/assets/tools/airship.png";
import appiumLogo from "@/assets/tools/appium.png";
import expoLogo from "@/assets/tools/expo.png";
import flutterLogo from "@/assets/tools/flutter.png";
import grafanaLogo from "@/assets/tools/grafana.png";
import graphqlLogo from "@/assets/tools/graphQL.png";
import langchainLogo from "@/assets/tools/langchain.png";

import tJoe from "@/assets/testimonials/joe.png";
import tMatthew from "@/assets/testimonials/mathhew.png";
import tRetro from "@/assets/testimonials/retro.png";
import tVibby from "@/assets/testimonials/vibby.png";

const SectionTitle = ({ children }: { children: ReactNode }) => (
  <h1 className="font-mono-display text-[64px] leading-tight text-slide-mint animate-fade-up mb-12">
    {children}
  </h1>
);

const PlainSectionTitle = ({ children }: { children: ReactNode }) => (
  <div className="flex items-center gap-6 mb-16 animate-fade-up">
    <div className="w-[12px] h-[64px] bg-slide-cyan" />
    <h1 className="font-mono-display text-[64px] text-slide-cyan leading-none">
      {children}
    </h1>
  </div>
);

const Bullet = ({
  title,
  desc,
  logo,
  delay = 0,
}: { title: string; desc: string; logo?: string; delay?: number }) => (
  <div className={`flex gap-6 animate-fade-up-delay-${Math.min(delay, 5)}`}>
    <div className="mt-3 w-3 h-3 rounded-full bg-gradient-mint shrink-0 shadow-[0_0_12px_hsl(var(--slide-cyan))]" />
    <div className="flex-1">
      <div className="flex items-center gap-5 mb-2">
        {logo && (
          <div className="bg-white/95 rounded-lg px-3 py-1.5 h-[44px] flex items-center justify-center shadow-sm">
            <img src={logo} alt={`${title} Logo`} className="max-h-[28px] object-contain" />
          </div>
        )}
        <h3 className="font-mono-display text-[30px] font-bold text-slide-text">{title}</h3>
      </div>
      <p className="font-sans-body text-[22px] text-slide-muted leading-relaxed">{desc}</p>
    </div>
  </div>
);

const PlainBullet = ({
  title,
  bullets,
  delay = 0,
}: { title: string; bullets: string[]; delay?: number }) => (
  <div className={`animate-fade-up-delay-${Math.min(delay, 5)} mb-12`}>
    <h3 className="font-mono-display text-[34px] font-bold text-black mb-4">{title}</h3>
    <ul className="space-y-2 ml-4">
      {bullets.map((b, i) => (
        <li key={i} className="font-sans-body text-[30px] text-black flex items-start gap-4">
          <span className="text-[30px] leading-none mt-1 text-black">•</span>
          <span>{b}</span>
        </li>
      ))}
    </ul>
  </div>
);

const DeliverableCard = ({
  title,
  bullets,
  logo,
  delay = 0,
}: { title: string; bullets: string[]; logo?: string; delay?: number }) => (
  <div className={`border border-slide-line/10 bg-white rounded-3xl p-10 shadow-[0_8px_30px_rgb(0,0,0,0.06)] flex flex-col gap-6 animate-fade-up-delay-${Math.min(delay, 5)} h-full relative overflow-hidden`}>
    <div className="absolute top-0 left-0 w-full h-[6px] bg-gradient-mint" />
    <div className="h-[120px] flex items-center mt-2 gap-6">
      {logo && (
        <img src={logo} alt={title} className="max-h-[100px] w-auto object-contain rounded-xl shadow-sm border border-slide-line/5" />
      )}
      <h3 className="font-sans-body text-[34px] font-bold text-black leading-tight tracking-tight">{title}</h3>
    </div>
    <div className="h-px w-full bg-slide-line/10" />
    <ul className="space-y-5 flex-1 mt-2">
      {bullets.map((b, i) => (
        <li key={i} className="font-sans-body text-[26px] text-black/80 flex items-start gap-4">
          <span className="text-slide-cyan text-[28px] leading-none mt-1.5">•</span>
          <span className="leading-snug">{b}</span>
        </li>
      ))}
    </ul>
  </div>
);

const FlipCard = ({
  label,
  rating,
  desc,
  delay = 0,
  isFlipped,
  onFlip,
}: { label: string; rating: string; desc: string; delay?: number; isFlipped: boolean; onFlip: () => void }) => {
  const score = parseFloat(rating);
  const pct = (score / 5) * 100;
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className={`animate-fade-up-delay-${Math.min(delay, 5)} cursor-pointer h-full`}
      style={{ perspective: '1200px' }}
      onClick={onFlip}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div
        className="relative w-full h-full transition-transform duration-700"
        style={{ transformStyle: 'preserve-3d', transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)' }}
      >
        {/* FRONT */}
        <div
          className="absolute inset-0 rounded-2xl bg-slide-panel border border-slide-line/20 p-8 flex flex-col justify-between overflow-hidden"
          style={{ backfaceVisibility: 'hidden' }}
        >
          {/* Glow accent */}
          <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-slide-cyan via-slide-mint to-transparent" />

          <div className="flex items-start justify-between gap-4">
            <h3 className="font-mono-display text-[26px] font-bold text-slide-text leading-tight">{label}</h3>
            <span className="font-mono-display text-[42px] font-bold text-slide-mint leading-none shrink-0">
              {rating}<span className="text-[20px] text-slide-muted">/5</span>
            </span>
          </div>

          <div>
            <div className="h-[8px] w-full bg-black/40 rounded-full overflow-hidden mb-3">
              <div
                className="h-full rounded-full transition-all duration-700 ease-out"
                style={{
                  width: hovered || isFlipped ? `${pct}%` : '0%',
                  background: `linear-gradient(90deg, hsl(var(--slide-cyan)), hsl(var(--slide-mint)))`,
                  boxShadow: `0 0 12px hsl(var(--slide-mint) / 0.5)`,
                }}
              />
            </div>
            <p className="font-mono-display text-[14px] text-slide-muted tracking-widest uppercase">Click to see detail →</p>
          </div>
        </div>

        {/* BACK */}
        <div
          className="absolute inset-0 rounded-2xl bg-[#0b141a] border border-slide-cyan/30 p-8 flex flex-col justify-between overflow-hidden"
          style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
        >
          <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-slide-mint via-slide-cyan to-transparent" />
          <div className="absolute top-4 right-6 font-mono-display text-[48px] font-bold text-slide-mint/10 leading-none select-none">{rating}</div>

          <h3 className="font-mono-display text-[22px] font-bold text-slide-cyan tracking-widest uppercase">{label}</h3>
          <p className="font-sans-body text-[19px] text-slide-text/90 leading-relaxed">{desc}</p>
          <p className="font-mono-display text-[13px] text-slide-muted tracking-widest uppercase">← Click to flip back</p>
        </div>
      </div>
    </div>
  );
};

// ───────────────── SLIDES ─────────────────

const TOTAL_PAGES = 14;

const TitleSlide = () => {
  const { titleSlide } = SLIDE_CONTENT;
  return (
    <SlideLayout pageNumber={1} totalPages={TOTAL_PAGES} variant="title" theme="dark">
      <div className="flex flex-col h-full">
        <div className="animate-fade-up">
          <div className="flex items-baseline gap-1">
            <img src={irisLogo} alt="Iris Logo" className="h-[120px] object-contain" />
          </div>
          <div className="mt-8 max-w-[700px]">
            <p className="font-sans-body text-[26px] text-slide-text/90">
              {titleSlide.tagline}
            </p>
            <p className="font-sans-body text-[26px] text-slide-cyan">{titleSlide.highlight}</p>
          </div>
        </div>

        <div className="flex-1 flex flex-col justify-center mt-16 animate-fade-up-delay-2">
          <h1 className="font-mono-display text-[68px] text-slide-mint leading-tight max-w-[1500px]">
            {titleSlide.heading}
          </h1>
          <div className="mt-4 h-px bg-slide-line/50 max-w-[1500px]" />
          <div className="mt-12 flex justify-end">
            <div className="text-right">
              <p className="font-mono-display text-[32px] text-slide-text">— {titleSlide.name}</p>
              <p className="font-mono-display text-[22px] text-slide-muted mt-2">{titleSlide.period}</p>
            </div>
          </div>
        </div>
      </div>
    </SlideLayout>
  );
};


const BestDeliverablesSlide = () => (
  <SlideLayout pageNumber={2} totalPages={TOTAL_PAGES} theme="light" variant="plain">
    <div className="flex flex-col h-full -mt-4">
      <PlainSectionTitle>Best Deliverables of the Year</PlainSectionTitle>

      <div className="grid grid-cols-3 gap-6 flex-1 mt-4">
        {SLIDE_CONTENT.bestDeliverables.map((item, idx) => {
          const logo = item.id === "bp" ? bpLogo : item.id === "rone" ? roneLogo : item.id === "ai" ? aiLogo : undefined;
          return (
            <div
              key={item.id}
              className={`animate-fade-up-delay-${Math.min(idx + 1, 5)} relative rounded-2xl bg-white border border-slide-line/15 shadow-[0_8px_40px_rgba(0,0,0,0.07)] flex flex-col overflow-hidden group hover:-translate-y-1 transition-transform duration-300`}
            >
              {/* Top accent bar using theme gradient */}
              <div className="absolute top-0 left-0 right-0 h-[4px] bg-gradient-mint" />

              <div className="flex flex-col h-full p-10 pt-12">
                {/* Logo */}
                {logo && (
                  <div className="mb-8">
                    <div className="bg-slide-panel rounded-xl p-5 inline-flex border border-slide-line/10">
                      <img src={logo} alt={item.title} className="h-[80px] w-auto object-contain" />
                    </div>
                  </div>
                )}

                {/* Title */}
                <h2 className="font-sans-body text-[32px] font-bold text-black leading-tight mb-4">
                  {item.title}
                </h2>

                {/* Cyan divider */}
                <div className="h-[3px] w-12 bg-slide-cyan rounded-full mb-6" />

                {/* Bullets */}
                <ul className="space-y-5 flex-1">
                  {item.bullets.map((b, i) => (
                    <li key={i} className="flex items-start gap-4 font-sans-body text-[22px] text-black/75 leading-snug">
                      <span className="mt-2 w-2 h-2 rounded-full bg-slide-cyan shrink-0" />
                      {b}
                    </li>
                  ))}
                </ul>

                {/* Footer index */}
                <p className="font-mono-display text-[13px] tracking-[0.25em] uppercase text-slide-cyan/60 mt-8 border-t border-slide-line/10 pt-4">
                  {idx + 1} of {SLIDE_CONTENT.bestDeliverables.length} · Key Deliverable
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  </SlideLayout>
);

const useCountUp = (target: number, duration = 1800, active = true) => {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!active) return;
    let start: number | null = null;
    const step = (timestamp: number) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out-cubic
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration, active]);
  return count;
};

const ImpactCard = ({
  title, desc, stat, delay, active,
}: {
  title: string; desc: string;
  stat: { value: number; prefix: string; unit: string; label: string };
  delay: number; active: boolean;
}) => {
  const count = useCountUp(stat.value, 1600, active);
  return (
    <div className={`animate-fade-up-delay-${Math.min(delay, 5)} bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-5 flex flex-col gap-3 relative overflow-hidden group hover:bg-white/15 transition-colors duration-300`}>
      {/* Accent */}
      <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-white/80 via-slide-cyan/60 to-transparent" />

      {/* Big stat */}
      <div className="flex items-baseline gap-1 leading-none">
        {stat.prefix && <span className="font-mono-display text-[26px] font-bold text-white/70">{stat.prefix}</span>}
        <span className="font-mono-display text-[52px] font-bold text-white tracking-tight" style={{ textShadow: '0 0 30px rgba(255,255,255,0.3)' }}>
          {count.toLocaleString()}
        </span>
        {stat.unit && <span className="font-mono-display text-[28px] font-bold text-slide-cyan">{stat.unit}</span>}
      </div>

      <p className="font-mono-display text-[13px] text-white/50 tracking-widest uppercase -mt-2">{stat.label}</p>

      <div className="h-px w-full bg-white/15" />

      <h3 className="font-mono-display text-[18px] font-bold text-white leading-tight">{title}</h3>
      <p className="font-sans-body text-[16px] text-white/75 leading-relaxed">{desc}</p>
    </div>
  );
};

const BusinessOutcomesSlide = () => {
  const [active, setActive] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setActive(true), 300);
    return () => clearTimeout(t);
  }, []);

  return (
    <SlideLayout pageNumber={4} totalPages={TOTAL_PAGES} theme="mint">
      <div className="flex flex-col h-full">
        <div className="mb-4 animate-fade-up">
          <div className="flex items-center gap-6 mb-1">
            <div className="w-[6px] h-[44px] bg-white/60 rounded-full" />
            <h1 className="font-mono-display text-[48px] text-white leading-tight">Meaningful Business Outcomes</h1>
          </div>
          <p className="font-mono-display text-[14px] text-white/50 tracking-widest uppercase ml-10">Real impact · Real numbers</p>
        </div>

        <div className="grid grid-cols-3 gap-4 flex-1">
          {SLIDE_CONTENT.businessOutcomes.map((item, idx) => (
            <ImpactCard
              key={idx}
              title={item.title}
              desc={item.desc}
              stat={item.stat}
              delay={idx + 1}
              active={active}
            />
          ))}
        </div>
      </div>
    </SlideLayout>
  );
};

const SteamAMappingSlide = () => {
  const [flipped, setFlipped] = useState<number | null>(null);
  return (
    <SlideLayout pageNumber={9} totalPages={TOTAL_PAGES} theme="dark">
      <div className="flex flex-col h-full">
        <div className="mb-8 animate-fade-up">
          <div className="flex items-center gap-6 mb-2">
            <div className="w-[6px] h-[52px] bg-gradient-to-b from-slide-cyan to-slide-mint rounded-full" />
            <h1 className="font-mono-display text-[56px] text-slide-mint leading-tight">Steam-A Qualities</h1>
          </div>
          <p className="font-mono-display text-[18px] text-slide-muted tracking-widest uppercase ml-10">Hover to animate · Click to reveal detail</p>
        </div>

        <div className="grid grid-cols-3 gap-6 flex-1">
          {SLIDE_CONTENT.steamAMapping.map((item, idx) => (
            <FlipCard
              key={idx}
              label={item.label}
              rating={item.rating}
              desc={item.desc}
              delay={idx + 1}
              isFlipped={flipped === idx}
              onFlip={() => setFlipped(flipped === idx ? null : idx)}
            />
          ))}
        </div>
      </div>
    </SlideLayout>
  );
};

// Progress percentages per item for visual variety
const ACTIVITY_LEVELS = [95, 75, 30];

const CurrentlyOnSlide = () => {
  const items = SLIDE_CONTENT.currentlyOn;

  return (
    <SlideLayout pageNumber={10} totalPages={TOTAL_PAGES} theme="light" variant="plain">
      <div className="flex flex-col h-full">

        {/* ── Header bar ── */}
        <div className="flex items-center justify-between mb-10 animate-fade-up">
          <div className="flex items-center gap-5">
            <div className="w-[5px] h-[56px] bg-slide-cyan" />
            <h1 className="font-mono-display text-[54px] text-black leading-none">
              What's Currently <span className="text-slide-cyan">Going On?</span>
            </h1>
          </div>

          {/* Live pill — stronger border & bg */}
          <div className="flex items-center gap-3 px-5 py-2.5 rounded-full border-2 border-slide-cyan bg-slide-cyan/10">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-slide-cyan opacity-75" />
              <span className="relative inline-flex rounded-full h-3 w-3 bg-slide-cyan" />
            </span>
            <span className="font-mono-display text-[13px] text-slide-cyan tracking-[0.2em] uppercase font-bold">
              {items.length} active
            </span>
          </div>
        </div>

        {/* ── Status rows ── */}
        <div className="flex flex-col flex-1 justify-center gap-0 divide-y-2 divide-black/[0.07]">
          {items.map((item, idx) => {
            const level = ACTIVITY_LEVELS[idx % ACTIVITY_LEVELS.length];
            return (
              <div
                key={idx}
                className={`animate-fade-up-delay-${idx + 1} flex items-center gap-8 py-9 group`}
              >
                {/* ── Index — now solid, clearly visible ── */}
                <div className="w-14 shrink-0 text-right">
                  <span
                    className="font-mono-display text-[44px] font-bold leading-none"
                    style={{ color: 'transparent', WebkitTextStroke: '2px rgba(0,169,181,0.6)' }}
                  >
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </div>

                {/* ── Pulse dot ── */}
                <div className="shrink-0 flex items-center justify-center w-5">
                  <span className="relative flex h-4 w-4">
                    <span
                      className="animate-ping absolute inline-flex h-full w-full rounded-full bg-slide-cyan opacity-60"
                      style={{ animationDelay: `${idx * 0.4}s` }}
                    />
                    <span className="relative inline-flex rounded-full h-4 w-4 bg-slide-cyan shadow-[0_0_12px_rgba(0,169,181,0.7)]" />
                  </span>
                </div>

                {/* ── Content ── */}
                <div className="flex-1 min-w-0">
                  <h3 className="font-sans-body text-[28px] font-bold text-black leading-tight mb-1.5 group-hover:text-slide-cyan transition-colors duration-300">
                    {item.title}
                  </h3>
                  <p className="font-sans-body text-[18px] text-black/70 leading-snug">
                    {item.desc}
                  </p>
                </div>

                {/* ── Right: Tag + Progress ── */}
                <div className="shrink-0 flex flex-col items-end gap-3 w-60">
                  <span className="font-mono-display text-[11px] uppercase tracking-widest px-4 py-1.5 rounded-full bg-black/8 text-black/70 border border-black/15 font-semibold">
                    {item.tag}
                  </span>
                  <div className="w-full">
                    <div className="flex justify-between mb-2">
                      <span className="font-mono-display text-[11px] text-black/50 uppercase tracking-widest">Activity</span>
                      <span className="font-mono-display text-[11px] text-slide-cyan font-bold">{level}%</span>
                    </div>
                    <div className="h-2 w-full bg-black/10 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-slide-cyan to-slide-mint"
                        style={{ width: `${level}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* ── Footer ── */}
        <div className="flex items-center gap-3 mt-6 animate-fade-up">
          <div className="h-px flex-1 bg-black/15" />
          <span className="font-mono-display text-[11px] text-black/50 tracking-widest uppercase">
            Sprint · Q1 2025
          </span>
          <div className="h-px flex-1 bg-black/15" />
        </div>

      </div>
    </SlideLayout>
  );
};



const LearningsSlide = () => (
  <SlideLayout pageNumber={5} totalPages={TOTAL_PAGES} theme="light" variant="plain">
    <PlainSectionTitle>Key Learnings & Growth</PlainSectionTitle>
    <div className="mt-12 ml-4">
      {SLIDE_CONTENT.keyLearnings.map((item, idx) => (
        <PlainBullet
          key={idx}
          title={item.title}
          bullets={item.bullets}
          delay={idx + 1}
        />
      ))}
    </div>
  </SlideLayout>
);

const GoalsAndTeamSlide = () => (
  <SlideLayout pageNumber={7} totalPages={TOTAL_PAGES} theme="mint">
    <SectionTitle>Other Highlights</SectionTitle>
    <div className="space-y-10 mt-12">
      {SLIDE_CONTENT.goalsAndTeam.map((item, idx) => (
        <Bullet
          key={idx}
          title={item.title}
          desc={item.desc}
          delay={idx + 1}
        />
      ))}
    </div>
  </SlideLayout>
);

const ThankYouSlide = () => {
  const { thankYouSlide } = SLIDE_CONTENT;

  useEffect(() => {
    const duration = 3 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 100 };

    const interval: any = setInterval(function () {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      confetti({
        ...defaults, particleCount,
        origin: { x: Math.random(), y: Math.random() - 0.2 },
        colors: ['#00a9b5', '#2be4c5', '#ffffff'] // Theme colors: cyan, mint, white
      });
    }, 250);

    return () => clearInterval(interval);
  }, []);

  return (
    <SlideLayout pageNumber={14} totalPages={TOTAL_PAGES} variant="title" theme="dark">
      <div className="flex flex-col h-full items-center justify-center text-center">
        <div className="animate-fade-up">
          <img src={irisLogo} alt="Iris Logo" className="h-[120px] object-contain mb-8 mx-auto" />
          <h1 className="font-mono-display text-[120px] text-slide-mint leading-none mb-6">
            {thankYouSlide.heading}
          </h1>
          <p className="font-mono-display text-[32px] text-slide-cyan mb-12">
            {thankYouSlide.subheading}
          </p>
        </div>

        <div className="mt-12 h-px bg-slide-line/30 w-[600px] animate-fade-up-delay-2" />

        <div className="mt-12 flex flex-col gap-4 animate-fade-up-delay-3">
          <p className="font-mono-display text-[24px] text-slide-text">
            {thankYouSlide.email}
          </p>
          <p className="font-mono-display text-[20px] text-slide-muted">
            {thankYouSlide.website}
          </p>
        </div>
      </div>
    </SlideLayout>
  );
};

const TeamSlide = () => (
  <SlideLayout pageNumber={13} totalPages={TOTAL_PAGES} theme="dark">
    {/* Full-bleed image — overrides the SlideLayout padding by breaking out with negative margin */}
    <div className="absolute inset-0 overflow-hidden">
      <img
        src={teamPhoto}
        alt="Team Photo"
        className="w-full h-full object-cover"
      />
      {/* Subtle dark vignette at the edges so any page indicator stays readable */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-black/20 pointer-events-none" />
    </div>
  </SlideLayout>
);

const SKILL_IMAGES: Record<string, string> = {
  "bp-1": imgLiveNotifications,
  "rone-1": imgRoneRbac,
};

const ContributionTreeSlide = () => {
  const { contributionTree } = SLIDE_CONTENT;
  const [selectedSkill, setSelectedSkill] = useState<typeof contributionTree.categories[0]['skills'][0] | null>(null);
  const [activeCategory, setActiveCategory] = useState<typeof contributionTree.categories[0] | null>(null);
  const [previewImage, setPreviewImage] = useState<string | null>(null);

  const icons: Record<string, React.ElementType> = {
    zap: Zap,
    wrench: Wrench,
    cpu: Cpu,
    "trending-up": TrendingUp,
    smartphone: Smartphone,
    car: Car,
  };


  // Compute Layouts
  const R_RING = 190;

  const getCategoryLayout = () => {
    return contributionTree.categories.map((cat, idx) => {
      const angleDeg = (idx * 360) / contributionTree.categories.length - 90;
      const angleRad = (angleDeg * Math.PI) / 180;
      return {
        ...cat,
        angleRad,
        x: R_RING * Math.cos(angleRad),
        y: R_RING * Math.sin(angleRad)
      };
    });
  };

  const categories = getCategoryLayout();
  const activeCatLayout = activeCategory ? categories.find(c => c.id === activeCategory.id) : null;
  const getSkillLayout = (catLayout: typeof contributionTree.categories[0] & { angleRad: number, x: number, y: number }) => {
    return catLayout.skills.map((skill: typeof contributionTree.categories[0]['skills'][0], index: number) => {
      let r, aOffsetDeg, parentIndex;
      const len = catLayout.skills.length;

      if (len === 1) {
        if (index === 0) { r = 330; aOffsetDeg = 0; parentIndex = -1; }
      } else if (len === 2) {
        if (index === 0) { r = 330; aOffsetDeg = 0; parentIndex = -1; }
        if (index === 1) { r = 460; aOffsetDeg = 0; parentIndex = 0; }
      } else if (len === 3) {
        if (index === 0) { r = 370; aOffsetDeg = 0; parentIndex = -1; }
        if (index === 1) { r = 450; aOffsetDeg = -18; parentIndex = 0; }
        if (index === 2) { r = 450; aOffsetDeg = 18; parentIndex = 0; }
      } else {
        r = 350;
        aOffsetDeg = (index - (len - 1) / 2) * 20;
        parentIndex = -1;
      }

      const angleRad = catLayout.angleRad + (aOffsetDeg * Math.PI / 180);
      return {
        ...skill,
        x: r * Math.cos(angleRad),
        y: r * Math.sin(angleRad),
        parentIndex
      };
    });
  };

  const activeSkills = activeCatLayout ? getSkillLayout(activeCatLayout) : [];

  return (
    <SlideLayout pageNumber={3} totalPages={TOTAL_PAGES} theme="dark">
      {/* Lightbox Preview */}
      {previewImage && (
        <div
          className="absolute inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm"
          onClick={() => setPreviewImage(null)}
          style={{ animation: 'fadeUp 0.2s ease-out both' }}
        >
          <div className="relative max-w-[85%] max-h-[85%]" onClick={e => e.stopPropagation()}>
            <button
              onClick={() => setPreviewImage(null)}
              className="absolute -top-4 -right-4 w-10 h-10 rounded-full bg-slide-cyan text-black font-bold text-lg z-10 flex items-center justify-center hover:bg-white transition-colors shadow-xl"
            >✕</button>
            <img
              src={previewImage}
              alt="Full preview"
              className="max-w-full max-h-[80vh] object-contain rounded-lg shadow-[0_0_60px_rgba(0,169,181,0.3)] border border-slide-cyan/30"
            />
          </div>
          <p className="absolute bottom-12 left-1/2 -translate-x-1/2 text-slide-muted font-mono-display text-[14px] tracking-widest uppercase">Click anywhere to close</p>
        </div>
      )}

      <div className="absolute top-8 left-12 z-20">
        <img src={irisLogo} alt="Iris Logo" className="h-20 object-contain" />
      </div>

      <div className="absolute inset-0 bg-[#060a0d] watch-dogs-grid pointer-events-none" />
      <div className="absolute inset-0 scanline pointer-events-none" />

      <div className="absolute inset-0 z-10 flex pt-20 pb-16 px-8 gap-8 overflow-hidden">

        {/* Left Side: Circular Skill Tree */}
        <div className="flex-[1.8] relative flex items-center justify-center h-full ml-[-80px] scale-90 origin-center">


          <div className="relative w-[1000px] h-[1000px]">
            {/* SVG Overlay for Lines and Ring */}
            <svg key={activeCategory?.id ?? 'none'} className="absolute inset-0 w-full h-full pointer-events-none" viewBox="-500 -500 1000 1000">
              {/* Central Ring Background */}
              <circle cx="0" cy="0" r={R_RING} fill="none" stroke="#12222b" strokeWidth="12" />
              <circle cx="0" cy="0" r={R_RING} fill="none" stroke="rgba(0,169,181,0.15)" strokeWidth="3" />

              {/* Lines connecting skills */}
              {activeSkills.map((skill: ReturnType<typeof getSkillLayout>[0]) => {
                const parent = skill.parentIndex === -1 ? activeCatLayout : activeSkills[skill.parentIndex];
                const isUnlocked = skill.status === "unlocked";
                const isSelected = selectedSkill?.id === skill.id;


                return (
                  <line
                    key={`line-${skill.id}`}
                    x1={parent.x} y1={parent.y}
                    x2={skill.x} y2={skill.y}
                    stroke={isSelected || isUnlocked ? "rgba(163, 230, 53, 0.7)" : "rgba(0,169,181,0.4)"}
                    strokeWidth={isSelected || isUnlocked ? "3" : "2"}
                    strokeDasharray={skill.status === "in-progress" ? "5,5" : "none"}
                    className="transition-all duration-500 animate-draw"
                  />
                );
              })}
            </svg>

            {/* Central Text */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[60%] text-center pointer-events-none">
              <h2 className="font-mono-display text-[26px] text-slide-cyan tracking-[0.5em] uppercase flicker mb-3">Contributions</h2>
              <div className="h-[2px] w-32 bg-slide-cyan/40 mx-auto" />
            </div>

            {/* Category HTML Nodes */}
            {categories.map((cat) => {
              const isActive = activeCategory?.id === cat.id;

              const CategoryIcon = icons[cat.icon] || Info;
              return (
                <div
                  key={cat.id}
                  className="absolute z-20 flex flex-col items-center justify-center transition-all duration-500"
                  style={{
                    left: `calc(50% + ${cat.x}px)`,
                    top: `calc(50% + ${cat.y}px)`,
                    transform: 'translate(-50%, -50%)'
                  }}
                >
                  <div
                    onMouseEnter={() => {
                      setActiveCategory(cat);
                      setSelectedSkill(cat.skills[0]);
                    }}
                    className={`w-28 h-28 rounded-full flex items-center justify-center transition-all duration-300 relative group cursor-pointer
                      ${isActive ? "bg-slide-cyan text-white shadow-[0_0_40px_rgba(0,169,181,0.8)] scale-110" : "bg-[#0b141a] text-slide-cyan/70 border-[4px] border-slide-cyan/30 hover:border-slide-cyan hover:text-slide-cyan"}
                    `}
                  >
                    <CategoryIcon size={isActive ? 48 : 38} />
                  </div>
                  <span className={`absolute top-[calc(100%+20px)] left-1/2 -translate-x-1/2 font-mono-display text-[18px] whitespace-nowrap tracking-widest uppercase transition-colors
                    ${isActive ? "text-slide-cyan font-bold" : "text-slide-cyan/50"}
                  `}>
                    {cat.label}
                  </span>
                </div>
              );
            })}

            {/* Skill HTML Nodes */}
            {activeSkills.map((skill: ReturnType<typeof getSkillLayout>[0]) => {
              const isSelected = selectedSkill?.id === skill.id;

              const isUnlocked = skill.status === "unlocked";
              const isInProgress = skill.status === "in-progress";

              return (
                <div
                  key={`${activeCatLayout?.id}-${skill.id}`}
                  className="absolute z-10 transition-all duration-500 animate-node-pop"
                  style={{
                    left: `calc(50% + ${skill.x}px)`,
                    top: `calc(50% + ${skill.y}px)`,
                    transform: 'translate(-50%, -50%)'
                  }}
                >
                  <div
                    onMouseEnter={() => setSelectedSkill(skill)}
                    className={`rounded-full transition-all duration-300 flex items-center justify-center relative cursor-pointer
                      ${isSelected
                        ? (isUnlocked
                          ? "w-14 h-14 bg-lime-400 border-[3px] border-white scale-125 glow-lime z-30"
                          : isInProgress
                            ? "w-14 h-14 bg-[#0b141a] border-[3px] border-yellow-400 scale-125 shadow-[0_0_20px_rgba(250,204,21,0.5)] z-30 animate-pulse"
                            : "w-14 h-14 bg-black border-[3px] border-red-500 scale-125 shadow-[0_0_20px_rgba(239,68,68,0.5)] z-30")
                        : (isUnlocked
                          ? "w-12 h-12 bg-white border-[3px] border-lime-400 hover:scale-110"
                          : isInProgress
                            ? "w-12 h-12 bg-[#0b141a] border-[3px] border-yellow-400/60 hover:border-yellow-400 hover:scale-110 transition-all"
                            : "w-10 h-10 bg-black border-[2px] border-[#555] hover:scale-110")
                      }
                    `}
                  >
                    {/* Inner icon/dot */}
                    {isUnlocked && <CheckCircle2 size={isSelected ? 24 : 20} className={isSelected ? "text-black" : "text-lime-500"} />}
                    {isInProgress && <Circle size={isSelected ? 16 : 10} fill="currentColor" className="text-yellow-400 animate-pulse" />}
                    {skill.status === "locked" && <Lock size={16} className={isSelected ? "text-red-500" : "text-[#555]"} />}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Side: Skill Info Panel */}
        <div className="flex-1 flex flex-col justify-center pr-8 z-30">
          {selectedSkill ? (
            <div key={selectedSkill.id} className="animate-scan-in bg-[#0b141a]/95 border-[2px] border-slide-cyan/20 p-10 rounded-lg shadow-[0_20px_50px_rgba(0,0,0,0.5)] backdrop-blur-xl relative overflow-hidden">
              {/* Top scanning line effect inside panel */}
              <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-slide-cyan to-transparent opacity-80" />
              <div className="absolute top-0 right-0 p-4">
                <LayoutGrid size={24} className="text-slide-cyan/30" />
              </div>

              <div className="flex items-center gap-5 mb-8">
                <div className="w-14 h-14 bg-slide-cyan flex items-center justify-center rounded-md shadow-[0_0_15px_rgba(0,169,181,0.5)]">
                  {selectedSkill.status === "unlocked" ? <CheckCircle2 className="text-white" size={32} /> : <Target className="text-white" size={32} />}
                </div>
                <div>
                  <span className="font-mono-display text-[14px] text-slide-cyan tracking-widest uppercase opacity-80 block mb-1">Contribution Detail</span>
                  <h3 className="font-mono-display text-[46px] text-white leading-none tracking-tight">{selectedSkill.label}</h3>
                </div>
              </div>

              <div className="h-px w-full bg-gradient-to-r from-slide-cyan/40 to-transparent mb-8" />

              <p className="font-sans-body text-[24px] text-slide-text/90 leading-relaxed mb-6 min-h-[80px]">
                {selectedSkill.desc}
              </p>

              {/* Contribution Screenshot */}
              {SKILL_IMAGES[selectedSkill.id] && (
                <div
                  className="mb-6 rounded-lg overflow-hidden border border-slide-cyan/20 shadow-[0_8px_24px_rgba(0,0,0,0.6)] bg-black/40 flex items-center justify-center p-2 cursor-zoom-in group relative"
                  onClick={() => setPreviewImage(SKILL_IMAGES[selectedSkill.id])}
                >
                  <img
                    src={SKILL_IMAGES[selectedSkill.id]}
                    alt={selectedSkill.label}
                    className="max-h-[200px] w-full object-contain group-hover:scale-[1.02] transition-transform duration-300"
                  />
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/30 rounded-lg">
                    <span className="font-mono-display text-white text-[14px] tracking-widest uppercase bg-slide-cyan/80 px-4 py-2 rounded-full">Click to expand</span>
                  </div>
                </div>
              )}

              <div className="bg-black/40 p-6 rounded-lg border border-white/5">
                <div className="flex justify-between items-end">
                  <div>
                    <span className="font-mono-display text-[14px] text-slide-muted uppercase tracking-[0.2em] block mb-2">Development Status</span>
                    <div className={`inline-flex px-4 py-1.5 rounded font-mono-display text-[16px] uppercase tracking-widest border
                    ${selectedSkill.status === "unlocked" ? "bg-lime-400/10 text-lime-400 border-lime-400/40 shadow-[0_0_10px_rgba(163,230,53,0.2)]" :
                        selectedSkill.status === "in-progress" ? "bg-yellow-400/10 text-yellow-400 border-yellow-400/40" :
                          "bg-red-400/10 text-red-400 border-red-400/40"}
                  `}>
                      {selectedSkill.status === "unlocked" ? "Delivered" :
                        selectedSkill.status === "in-progress" ? "In-progress" : "Not Started"}
                    </div>
                  </div>


                </div>

                {selectedSkill.status === "locked" && (
                  <div className="mt-4 pt-4 border-t border-white/10 flex items-center gap-2 text-red-400 font-mono-display text-[14px] uppercase tracking-wider">
                    <Lock size={16} /> Blocked by prerequisites
                  </div>
                )}
              </div>

              <div className="mt-8 flex items-center justify-between px-2">
                <div className="flex items-center gap-6 text-slide-cyan/40">
                  <Terminal size={20} />
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5, 6].map(i => <div key={i} className="w-2 h-1 bg-slide-cyan/30" />)}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            /* Empty state — nothing hovered yet */
            <div className="flex flex-col items-center justify-center gap-6 text-center opacity-40">
              <div className="w-16 h-16 rounded-full border-2 border-slide-cyan/30 flex items-center justify-center">
                <Target size={28} className="text-slide-cyan/50" />
              </div>
              <div>
                <p className="font-mono-display text-[18px] text-slide-cyan tracking-widest uppercase mb-2">Hover a node</p>
                <p className="font-mono-display text-[14px] text-slide-muted tracking-widest uppercase">to explore contributions</p>
              </div>
            </div>
          )}
        </div>

      </div>
    </SlideLayout>
  );
};

const TOOLS = [
  { name: "React Native", logo: rnLogo },
  { name: "Flutter", logo: flutterLogo },
  { name: "Expo", logo: expoLogo },
  { name: "GraphQL", logo: graphqlLogo },
  { name: "Appium", logo: appiumLogo },
  { name: "LangChain", logo: langchainLogo },
  { name: "Airship", logo: airshipLogo },
  { name: "Prometheus", logo: prometheusLogo },
  { name: "Grafana", logo: grafanaLogo },
  { name: "Azure DevOps", logo: adoLogo },
];

const KeyLearningsToolsSlide = () => (
  <SlideLayout pageNumber={6} totalPages={TOTAL_PAGES} theme="light" variant="plain">
    <PlainSectionTitle>Tools added to my Arsenal this year</PlainSectionTitle>
    <div className="flex-1 flex flex-col justify-center -mt-8 pb-12">
      <div className="grid grid-cols-5 gap-8 mx-auto w-full max-w-[1300px]">
        {TOOLS.map((tool, idx) => (
          <div
            key={tool.name}
            className={`animate-fade-up-delay-${Math.min((idx % 5) + 1, 5)} flex flex-col items-center justify-center p-8 bg-white border border-slide-line/15 rounded-2xl shadow-[0_8px_30px_rgba(0,0,0,0.04)] relative overflow-hidden`}
          >
            <div className="h-[90px] w-full flex items-center justify-center mb-6">
              <img
                src={tool.logo}
                alt={tool.name}
                className="max-h-full max-w-[85%] object-contain"
              />
            </div>

            <div className="w-8 h-px bg-slide-cyan mb-5" />

            <p className="font-mono-display text-[15px] text-black font-semibold text-center tracking-widest uppercase">
              {tool.name}
            </p>
          </div>
        ))}
      </div>
    </div>
  </SlideLayout>
);

const TestimonialsSlide = () => {
  const images = [tJoe, tMatthew, tRetro, tVibby];
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((c) => (c + 1) % images.length);
  const prev = () => setCurrent((c) => (c - 1 + images.length) % images.length);

  return (
    <SlideLayout pageNumber={8} totalPages={TOTAL_PAGES} theme="dark">
      <SectionTitle>What Others Say</SectionTitle>

      <div className="flex-1 flex flex-col items-center justify-center -mt-8 relative animate-fade-up">
        <div className="w-full max-w-[1200px] relative">

          {/* Main Image Container */}
          <div className="absolute inset-0 bg-gradient-cyan rounded-2xl blur-xl opacity-10 transition duration-500" />
          <div className="relative rounded-2xl overflow-hidden border border-slide-cyan/20 shadow-2xl bg-[#0b141a] h-[600px] flex items-center justify-center p-4">
            {images.map((img, i) => (
              <img
                key={i}
                src={img}
                alt={`Testimonial ${i + 1}`}
                className={`absolute w-full h-full object-contain p-2 transition-all duration-700 ease-out ${i === current
                    ? "opacity-100 translate-x-0 scale-100"
                    : i < current
                      ? "opacity-0 -translate-x-12 scale-95 pointer-events-none"
                      : "opacity-0 translate-x-12 scale-95 pointer-events-none"
                  }`}
              />
            ))}
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={prev}
            className="absolute -left-20 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full border border-slide-cyan/30 flex items-center justify-center text-slide-cyan hover:bg-slide-cyan/10 hover:scale-110 transition-all"
          >
            <ArrowLeft size={24} />
          </button>

          <button
            onClick={next}
            className="absolute -right-20 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full border border-slide-cyan/30 flex items-center justify-center text-slide-cyan hover:bg-slide-cyan/10 hover:scale-110 transition-all"
          >
            <ArrowRight size={24} />
          </button>
        </div>

        {/* Indicators */}
        <div className="mt-8 flex gap-3">
          {images.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`h-2 rounded-full transition-all duration-500 ${i === current ? "w-8 bg-slide-cyan" : "w-2 bg-slide-cyan/30 hover:bg-slide-cyan/50"
                }`}
            />
          ))}
        </div>
      </div>
    </SlideLayout>
  );
};

const renderCustomAxisTick = ({ payload, x, y, textAnchor, stroke, radius }: any) => {
  const data = SLIDE_CONTENT.radarStats.find(item => item.subject === payload.value);
  return (
    <g className="recharts-layer recharts-polar-angle-axis-tick">
      <text radius={radius} stroke={stroke} x={x} y={y} className="recharts-text recharts-polar-angle-axis-tick-value" textAnchor={textAnchor} fill="#e2e8f0">
        <tspan x={x} dy="0em" fontSize="16" fontFamily="sans-serif" fontWeight="600">{payload.value}</tspan>
        {data && (
          <tspan x={x} dy="1.2em" fontSize="16" fill="#00f0ff" fontWeight="bold">{data.A}</tspan>
        )}
      </text>
    </g>
  );
};

const RadarChartSlide = () => (
  <SlideLayout pageNumber={10} totalPages={TOTAL_PAGES} theme="dark">
    <SectionTitle>Leadership Attributes</SectionTitle>
    <div className="flex-1 flex items-center justify-center -mt-12 w-full h-full animate-fade-up">
      <div className="w-full max-w-[1000px] h-[700px] relative flex items-center justify-center bg-slide-panel/40 border border-slide-line/10 rounded-3xl p-8 shadow-2xl backdrop-blur-sm">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart cx="50%" cy="50%" outerRadius="80%" data={SLIDE_CONTENT.radarStats}>
            <defs>
              <linearGradient id="colorA" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#00A9B5" stopOpacity={0.8} />
                <stop offset="95%" stopColor="#00A9B5" stopOpacity={0.1} />
              </linearGradient>
            </defs>
            <PolarGrid stroke="#00A9B5" strokeOpacity={0.3} gridType="polygon" />
            <PolarAngleAxis
              dataKey="subject"
              tick={renderCustomAxisTick}
            />
            <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />

            <Tooltip
              cursor={false}
              contentStyle={{ backgroundColor: 'rgba(11, 20, 26, 0.9)', borderColor: '#00A9B5', borderRadius: '12px', color: '#fff', padding: '12px 16px', boxShadow: '0 10px 25px -5px rgba(0,0,0,0.5)' }}
              itemStyle={{ color: '#00f0ff', fontWeight: 'bold' }}
            />

            {/* Background reference representing 100% */}
            {/* <Radar
              name="Max Reference"
              dataKey="fullMark"
              stroke="#ffffff"
              strokeOpacity={0.1}
              strokeWidth={1}
              fill="transparent"
            /> */}

            {/* Actual Data */}
            <Radar
              name="Score"
              dataKey="A"
              stroke="#00f0ff"
              strokeWidth={3}
              fill="url(#colorA)"
              dot={{ r: 5, fill: '#000', stroke: '#00f0ff', strokeWidth: 3 }}
              activeDot={{ r: 8, fill: '#fff', stroke: '#00f0ff', strokeWidth: 2 }}
            />
          </RadarChart>
        </ResponsiveContainer>
      </div>
    </div>
  </SlideLayout>
);

const WhatsNextSlide = () => (
  <SlideLayout pageNumber={11} totalPages={TOTAL_PAGES} theme="mint">
    <SectionTitle>What's Next</SectionTitle>
    <div className="space-y-10 mt-12">
      {SLIDE_CONTENT.whatsNext.map((item, idx) => (
        <Bullet
          key={idx}
          title={item.title}
          desc={item.desc}
          delay={idx + 1}
        />
      ))}
    </div>
  </SlideLayout>
);

export const slides: { id: string; title: string; component: () => JSX.Element }[] = [
  { id: "title", title: "Year in Review", component: TitleSlide },
  { id: "best-deliverables", title: "Best Deliverables", component: BestDeliverablesSlide },
  { id: "contribution-tree", title: "Contribution Tree", component: ContributionTreeSlide },
  { id: "business-outcomes", title: "Business Outcomes", component: BusinessOutcomesSlide },
  { id: "learnings", title: "Key Learnings", component: LearningsSlide },
  { id: "learnings-tools", title: "Tools & Tech", component: KeyLearningsToolsSlide },
  { id: "goals-team", title: "Goals & Nurturing", component: GoalsAndTeamSlide },
  { id: "testimonials", title: "Testimonials", component: TestimonialsSlide },
  { id: "steam-a-qualities", title: "Steam-A Qualities", component: SteamAMappingSlide },
  { id: "currently-on", title: "What's Currently Going On?", component: CurrentlyOnSlide },
  { id: "attributes", title: "Core Attributes", component: RadarChartSlide },
  { id: "whats-next", title: "What's Next", component: WhatsNextSlide },
  { id: "team", title: "The Team", component: TeamSlide },
  { id: "thank-you", title: "Thank You", component: ThankYouSlide },
];
