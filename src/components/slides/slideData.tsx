import { ReactNode } from "react";
import { SlideLayout } from "./SlideLayout";
import irisLogo from "@/assets/Iris-Logo.png";

const SectionTitle = ({ children }: { children: ReactNode }) => (
  <h1 className="font-mono-display text-[64px] leading-tight text-slide-mint animate-fade-up mb-12">
    {children}
  </h1>
);

const Bullet = ({
  title,
  desc,
  delay = 0,
}: { title: string; desc: string; delay?: number }) => (
  <div className={`flex gap-6 animate-fade-up-delay-${Math.min(delay, 5)}`}>
    <div className="mt-3 w-3 h-3 rounded-full bg-gradient-mint shrink-0 shadow-[0_0_12px_hsl(var(--slide-cyan))]" />
    <div className="flex-1">
      <h3 className="font-mono-display text-[30px] font-bold text-slide-text mb-2">{title}</h3>
      <p className="font-sans-body text-[22px] text-slide-muted leading-relaxed">{desc}</p>
    </div>
  </div>
);

const RatingRow = ({
  label,
  rating,
  desc,
  delay = 0,
}: { label: string; rating: string; desc: string; delay?: number }) => {
  const score = parseInt(rating);
  return (
    <div className={`animate-fade-up-delay-${Math.min(delay, 5)}`}>
      <div className="flex items-baseline justify-between gap-6 mb-2">
        <h3 className="font-mono-display text-[28px] font-bold text-slide-text">
          {label}
        </h3>
        <span className="font-mono-display text-[28px] font-bold text-slide-mint">
          {rating}
        </span>
      </div>
      <div className="h-[6px] w-full bg-slide-panel rounded-full overflow-hidden mb-2">
        <div
          className="h-full bg-gradient-mint rounded-full"
          style={{ width: `${score * 10}%` }}
        />
      </div>
      <p className="font-sans-body text-[20px] text-slide-muted">{desc}</p>
    </div>
  );
};

const StatCard = ({ value, label, delay = 0 }: { value: string; label: string; delay?: number }) => (
  <div
    className={`bg-slide-panel/40 border border-slide-line/30 rounded-2xl p-8 backdrop-blur-sm animate-fade-up-delay-${Math.min(delay, 5)}`}
  >
    <div className="font-mono-display text-[56px] font-bold bg-gradient-mint bg-clip-text text-transparent leading-none mb-3">
      {value}
    </div>
    <div className="font-sans-body text-[20px] text-slide-muted leading-snug">{label}</div>
  </div>
);

// ───────────────── SLIDES ─────────────────

const TitleSlide = () => (
  <SlideLayout pageNumber={1} totalPages={9} variant="title">
    <div className="flex flex-col h-full">
      {/* iris logo */}
      <div className="animate-fade-up">
        <div className="flex items-baseline gap-1">
          <img src={irisLogo} alt="Iris Logo" className="h-[150px] object-contain" />
        </div>
        <div className="mt-8 max-w-[700px]">
          <p className="font-sans-body text-[26px] text-slide-text/90">
            Making EV charging reliable with our AI enabled
          </p>
          <p className="font-sans-body text-[26px] text-slide-cyan">digital twin</p>
        </div>
      </div>

      <div className="flex-1 flex flex-col justify-center mt-16 animate-fade-up-delay-2">
        <h1 className="font-mono-display text-[68px] text-slide-mint leading-tight max-w-[1500px]">
          Year in Review &amp; Growth Journey
        </h1>
        <div className="mt-4 h-px bg-slide-line/50 max-w-[1500px]" />
        <div className="mt-12 flex justify-end">
          <div className="text-right">
            <p className="font-mono-display text-[32px] text-slide-text">— Yeswanth Rajakumar</p>
            <p className="font-mono-display text-[22px] text-slide-muted mt-2">SDE 2 · 2025 – 2026</p>
          </div>
        </div>
      </div>
    </div>
  </SlideLayout>
);

const JourneySlide = () => (
  <SlideLayout pageNumber={2} totalPages={9}>
    <SectionTitle>My Journey · 2025 – 2026</SectionTitle>

    <div className="grid grid-cols-4 gap-6 mb-16">
      <StatCard value="2" label="Major products shipped (Steam-A · BP)" delay={1} />
      <StatCard value="365" label="Days of consistent delivery" delay={2} />
      <StatCard value="100%" label="Production-ready release rate" delay={3} />
      <StatCard value="3+" label="Critical apps owned end-to-end" delay={4} />
    </div>

    <div className="relative pl-12 border-l-2 border-slide-line/40 space-y-10">
      <div className="animate-fade-up-delay-2 relative">
        <div className="absolute -left-[58px] top-2 w-4 h-4 rounded-full bg-slide-cyan shadow-[0_0_20px_hsl(var(--slide-cyan))]" />
        <p className="font-mono-display text-[22px] text-slide-mint mb-1">Q1 – Q2 · Onboarding & Ownership</p>
        <p className="font-sans-body text-[22px] text-slide-muted">Took independent ownership of critical apps and dove deep into the Iris platform.</p>
      </div>
      <div className="animate-fade-up-delay-3 relative">
        <div className="absolute -left-[58px] top-2 w-4 h-4 rounded-full bg-slide-cyan shadow-[0_0_20px_hsl(var(--slide-cyan))]" />
        <p className="font-mono-display text-[22px] text-slide-mint mb-1">Q3 · Scaling Impact</p>
        <p className="font-sans-body text-[22px] text-slide-muted">Delivered Steam-A milestones, debugged complex iOS, payment, and performance issues.</p>
      </div>
      <div className="animate-fade-up-delay-4 relative">
        <div className="absolute -left-[58px] top-2 w-4 h-4 rounded-full bg-slide-cyan shadow-[0_0_20px_hsl(var(--slide-cyan))]" />
        <p className="font-mono-display text-[22px] text-slide-mint mb-1">Q4 · Cross-Product Contribution</p>
        <p className="font-sans-body text-[22px] text-slide-muted">Extended impact to BP — production-ready features and fixes shipped consistently.</p>
      </div>
    </div>
  </SlideLayout>
);

const LearningsSlide = () => (
  <SlideLayout pageNumber={3} totalPages={9}>
    <SectionTitle>Key Learnings</SectionTitle>
    <div className="grid grid-cols-2 gap-x-16 gap-y-10">
      <Bullet
        title="Deep Debugging"
        desc="Built fluency diagnosing iOS, payment, and performance issues end-to-end."
        delay={1}
      />
      <Bullet
        title="Independent Ownership"
        desc="Owning critical apps taught me to make confident technical decisions."
        delay={2}
      />
      <Bullet
        title="Production Discipline"
        desc="Internalised what it takes to ship features that hold up in production."
        delay={3}
      />
      <Bullet
        title="Cross-Product Thinking"
        desc="Working across Steam-A and BP sharpened my ability to switch contexts fast."
        delay={4}
      />
      <Bullet
        title="Resilience under Load"
        desc="Stayed consistent and positive through peak workload windows."
        delay={5}
      />
      <Bullet
        title="Communication Gaps"
        desc="Identified storytelling & technical communication as the next growth edge."
        delay={5}
      />
    </div>
  </SlideLayout>
);

const SteamAOutcomesSlide = () => (
  <SlideLayout pageNumber={4} totalPages={9}>
    <SectionTitle>Outcomes Delivered · Steam-A</SectionTitle>
    <div className="space-y-8">
      <Bullet
        title="End-to-End Ownership of Critical Apps"
        desc="Ran multiple core Steam-A apps independently — design, delivery, and on-call."
        delay={1}
      />
      <Bullet
        title="Consistent Production-Ready Releases"
        desc="Delivered features and fixes that shipped clean, with minimal rollback cost."
        delay={2}
      />
      <Bullet
        title="Deep Issue Resolution"
        desc="Closed long-standing iOS, payments, and performance bugs others had paused on."
        delay={3}
      />
      <Bullet
        title="Reliability under High Workload"
        desc="Maintained delivery cadence and energy through demanding sprints."
        delay={4}
      />
    </div>
  </SlideLayout>
);

const BPOutcomesSlide = () => (
  <SlideLayout pageNumber={5} totalPages={9}>
    <SectionTitle>Outcomes Delivered · BP</SectionTitle>
    <div className="space-y-8">
      <Bullet
        title="Cross-Product Contribution"
        desc="Stepped into BP alongside Steam-A and added value from week one."
        delay={1}
      />
      <Bullet
        title="Production-Ready Feature Delivery"
        desc="Shipped BP features at the same quality bar set on Steam-A."
        delay={2}
      />
      <Bullet
        title="Critical Bug Closures"
        desc="Triaged and resolved high-impact defects affecting customer journeys."
        delay={3}
      />
      <Bullet
        title="Team Multiplier"
        desc="Reduced load on senior engineers by absorbing complex tickets independently."
        delay={4}
      />
    </div>
  </SlideLayout>
);

const AccomplishmentsSlide = () => (
  <SlideLayout pageNumber={6} totalPages={9}>
    <SectionTitle>Major Accomplishments</SectionTitle>

    <div className="grid grid-cols-3 gap-6 mb-12">
      <StatCard value="2" label="Products contributed to in parallel" delay={1} />
      <StatCard value="100%" label="Of owned releases shipped to production" delay={2} />
      <StatCard value="0" label="Critical regressions in owned modules" delay={3} />
    </div>

    <div className="space-y-6">
      <Bullet
        title="Owned Critical Apps Independently"
        desc="Trusted with autonomous delivery of revenue-impacting modules."
        delay={4}
      />
      <Bullet
        title="Solved Long-Standing Deep Issues"
        desc="iOS, payments, performance — areas the team had struggled to close."
        delay={5}
      />
      <Bullet
        title="Stretched Across Steam-A and BP"
        desc="Sustained quality and cadence while working two products in the same cycle."
        delay={5}
      />
    </div>
  </SlideLayout>
);

const SteamAMappingSlide = () => (
  <SlideLayout pageNumber={7} totalPages={9}>
    <SectionTitle>Mapping to Steam-A Qualities</SectionTitle>
    <div className="grid grid-cols-2 gap-x-16 gap-y-8">
      <RatingRow label="Courage to Promise" rating="8 / 10" desc="Took ownership of critical apps independently" delay={1} />
      <RatingRow label="Committed to Deliver" rating="8 / 10" desc="Delivered production-ready features & fixes consistently" delay={2} />
      <RatingRow label="Attention to Details" rating="8 / 10" desc="Debugged deep issues (iOS, payments, performance)" delay={3} />
      <RatingRow label="Smart Storytelling" rating="7 / 10" desc="Improving in presenting ideas & technical communication" delay={4} />
      <RatingRow label="Positive in Energy" rating="8 / 10" desc="Maintained consistency during high workload" delay={5} />
      <RatingRow label="Life Outside Work" rating="6 / 10" desc="Working on improving balance" delay={5} />
    </div>
  </SlideLayout>
);

const SupportNeededSlide = () => (
  <SlideLayout pageNumber={8} totalPages={9}>
    <SectionTitle>Support Needed from Organization</SectionTitle>
    <div className="grid grid-cols-2 gap-x-16 gap-y-10">
      <Bullet
        title="Storytelling & Communication Coaching"
        desc="Structured opportunities to present technical work to wider audiences."
        delay={1}
      />
      <Bullet
        title="Mentorship from Senior Engineers"
        desc="Periodic 1:1s focused on architecture decisions and design trade-offs."
        delay={2}
      />
      <Bullet
        title="Exposure to System Design"
        desc="Inclusion in early-stage design discussions across Iris."
        delay={3}
      />
      <Bullet
        title="Protected Focus Time"
        desc="Predictable deep-work blocks to support quality and balance."
        delay={4}
      />
    </div>
  </SlideLayout>
);

const AspirationsSlide = () => (
  <SlideLayout pageNumber={9} totalPages={9}>
    <SectionTitle>Aspirations & Current Focus</SectionTitle>

    <div className="grid grid-cols-2 gap-12">
      <div>
        <h2 className="font-mono-display text-[30px] text-slide-cyan mb-6 animate-fade-up-delay-1">
          Professional Aspirations
        </h2>
        <div className="space-y-6">
          <Bullet title="Grow into SDE 3" desc="Own larger surfaces with architectural responsibility." delay={2} />
          <Bullet title="Become a Domain Anchor" desc="Be the go-to engineer for a critical Iris domain." delay={3} />
          <Bullet title="Lead by Craft" desc="Set the technical quality bar for the team through example." delay={4} />
        </div>
      </div>

      <div>
        <h2 className="font-mono-display text-[30px] text-slide-cyan mb-6 animate-fade-up-delay-1">
          Current Focus
        </h2>
        <div className="space-y-6">
          <Bullet title="Sharpen Storytelling" desc="Deliberate practice in writing & presenting technical ideas." delay={2} />
          <Bullet title="Deepen System Thinking" desc="Move from feature-level to system-level design fluency." delay={3} />
          <Bullet title="Sustainable Pace" desc="Protect Life-Outside-Work to compound long-term output." delay={4} />
        </div>
      </div>
    </div>
  </SlideLayout>
);

export const slides: { id: string; title: string; component: () => JSX.Element }[] = [
  { id: "title", title: "Title", component: TitleSlide },
  { id: "journey", title: "My Journey", component: JourneySlide },
  { id: "learnings", title: "Key Learnings", component: LearningsSlide },
  { id: "steam-a-outcomes", title: "Outcomes · Steam-A", component: SteamAOutcomesSlide },
  { id: "bp-outcomes", title: "Outcomes · BP", component: BPOutcomesSlide },
  { id: "accomplishments", title: "Major Accomplishments", component: AccomplishmentsSlide },
  { id: "steam-a-mapping", title: "Steam-A Qualities", component: SteamAMappingSlide },
  { id: "support", title: "Support Needed", component: SupportNeededSlide },
  { id: "aspirations", title: "Aspirations & Focus", component: AspirationsSlide },
];
