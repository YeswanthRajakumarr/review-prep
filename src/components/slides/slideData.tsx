import { ReactNode } from "react";
import { SlideLayout } from "./SlideLayout";
import { SLIDE_CONTENT } from "./content";
import irisLogo from "@/assets/Iris-Logo.png";
import roneLogo from "@/assets/rone.png";
import bpLogo from "@/assets/bp-pulse-logo.png";
import aiLogo from "@/assets/ai-iniatives.png";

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
    <h3 className="font-sans-body text-[36px] font-bold text-black mb-4">{title}</h3>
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

const RatingRow = ({
  label,
  rating,
  desc,
  delay = 0,
}: { label: string; rating: string; desc: string; delay?: number }) => {
  const score = parseFloat(rating);
  return (
    <div className={`animate-fade-up-delay-${Math.min(delay, 5)}`}>
      <div className="flex items-baseline justify-between gap-4 mb-2">
        <h3 className="font-mono-display text-[28px] font-bold text-slide-text">
          {label}
        </h3>
        <span className="font-mono-display text-[28px] font-bold text-slide-mint">
          {rating} <span className="text-[20px] text-slide-muted">/ 5</span>
        </span>
      </div>
      <div className="h-[6px] w-full bg-slide-panel rounded-full overflow-hidden mb-3">
        <div
          className="h-full bg-gradient-mint rounded-full transition-all duration-1000 ease-out"
          style={{ width: `${(score / 5) * 100}%` }}
        />
      </div>
      <p className="font-sans-body text-[20px] text-slide-muted leading-snug">{desc}</p>
    </div>
  );
};

// ───────────────── SLIDES ─────────────────

const TOTAL_PAGES = 7;

const TitleSlide = () => {
  const { titleSlide } = SLIDE_CONTENT;
  return (
    <SlideLayout pageNumber={1} totalPages={TOTAL_PAGES} variant="title" theme="dark">
      <div className="flex flex-col h-full">
        <div className="animate-fade-up">
          <div className="flex items-baseline gap-1">
            <img src={irisLogo} alt="Iris Logo" className="h-[150px] object-contain" />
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
    <PlainSectionTitle>Best Deliverables of the Year</PlainSectionTitle>
    <div className="grid grid-cols-3 gap-8 mt-12 mx-4">
      {SLIDE_CONTENT.bestDeliverables.map((item, idx) => (
        <DeliverableCard
          key={item.id}
          title={item.title}
          logo={
            item.id === "bp" ? bpLogo : 
            item.id === "rone" ? roneLogo : 
            item.id === "ai" ? aiLogo : 
            undefined
          }
          bullets={item.bullets}
          delay={idx + 1}
        />
      ))}
    </div>
  </SlideLayout>
);

const BusinessOutcomesSlide = () => (
  <SlideLayout pageNumber={3} totalPages={TOTAL_PAGES} theme="mint">
    <SectionTitle>Meaningful Business Outcomes</SectionTitle>
    <div className="space-y-10 mt-12">
      {SLIDE_CONTENT.businessOutcomes.map((item, idx) => (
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

const SteamAMappingSlide = () => (
  <SlideLayout pageNumber={4} totalPages={TOTAL_PAGES} theme="dark">
    <SectionTitle>Mapping to Steam-A Qualities</SectionTitle>
    <div className="grid grid-cols-2 gap-x-16 gap-y-12 mt-6">
      {SLIDE_CONTENT.steamAMapping.map((item, idx) => (
        <RatingRow
          key={idx}
          label={item.label}
          rating={item.rating}
          desc={item.desc}
          delay={idx + 1}
        />
      ))}
    </div>
  </SlideLayout>
);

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
  <SlideLayout pageNumber={6} totalPages={TOTAL_PAGES} theme="mint">
    <SectionTitle>Goals & Nurturing the Team</SectionTitle>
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
  return (
    <SlideLayout pageNumber={7} totalPages={TOTAL_PAGES} variant="title" theme="dark">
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

export const slides: { id: string; title: string; component: () => JSX.Element }[] = [
  { id: "title", title: "Year in Review", component: TitleSlide },
  { id: "best-deliverables", title: "Best Deliverables", component: BestDeliverablesSlide },
  { id: "business-outcomes", title: "Business Outcomes", component: BusinessOutcomesSlide },
  { id: "steam-a-qualities", title: "Steam-A Qualities", component: SteamAMappingSlide },
  { id: "learnings", title: "Key Learnings", component: LearningsSlide },
  { id: "goals-team", title: "Goals & Nurturing", component: GoalsAndTeamSlide },
  { id: "thank-you", title: "Thank You", component: ThankYouSlide },
];
