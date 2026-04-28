export const SLIDE_CONTENT = {
  titleSlide: {
    name: "Yeswanth Rajakumar",
    period: "Appraisal Review · 2025 – 2026",
    tagline: "Making EV charging reliable with our AI enabled",
    highlight: "digital twin",
    heading: "Year in Review & Growth Journey",
  },
  bestDeliverables: [
    {
      title: "BP Pulse Engagement",
      bullets: [
        "Live Charging status",
        "React Native SDK upgrade & Android 16 compatibility",
        "Outstanding Balance Blocker",
        "CDR Processing Improvements"
      ],
      id: "bp",
    },
    {
      title: "R-One Support",
      bullets: [
        "Delivered critical flows including RBAC",
        "Projects with Multi-Chargers",
      ],
      id: "rone",
    },
    {
      title: "Data & AI Initiatives",
      bullets: [
        "Successfully kickstarted AI initiatives at Steam-A",
      ],
      id: "ai",
    },
  ],
  businessOutcomes: [
    {
      title: "Unblocked BP Pulse Users & Revenue",
      desc: "Cleared the blocker for German users to add cards, and successfully recovered outstanding balances.",
      stat: { value: 3000, prefix: "€ ~", unit: "", label: "Revenue Recovered" },
    },
    {
      title: "German Users Unblocked",
      desc: "647 German users were re-enabled to add payment cards and complete their sessions without friction.",
      stat: { value: 647, prefix: "", unit: "+", label: "Users Unblocked" },
    },
    {
      title: "Salesforce + Airship",
      desc: "Completed Salesforce EMSP integration & Airship personalized CX, delivering two integrations in one cycle.",
      stat: { value: 2, prefix: "", unit: "x", label: "Integrations Shipped" },
    },
    {
      title: "Android 16 & RN Version Upgrade",
      desc: "Cleared the Android 16 compatibility blocker by upgrading the React Native version, ensuring BP Pulse remains store-compliant.",
      stat: { value: 3, prefix: "", unit: " apps", label: "Future-proofed" },
    },
    {
      title: "Rapid Prototyping",
      desc: "Kickstarted AI initiatives and delivered prototypes for systems that enhance CPO and customer experience in Iris.",
      stat: { value: 4, prefix: "", unit: "prototypes", label: "Delivered" },
    },
    {
      title: "Feature Velocity",
      desc: "Maintained high delivery standards across BP Pulse, R-One, and Fleet modules throughout the year.",
      stat: { value: 120, prefix: "", unit: "+ User Stories", label: "Delivered" },
    },
  ],
  steamAMapping: [
    {
      label: "Courage to make promises",
      rating: "4.5",
      desc: "Navigated early project ambiguity to build clarity, align stakeholders, and deliver critical flows.",
    },
    {
      label: "Commitment to deliver",
      rating: "5",
      desc: "Consistently delivered what was committed with style. Guided R-One to a full product release, clearing blockers and shipping core features like RBAC.",
    },
    {
      label: "Attention to detail",
      rating: "4",
      desc: "Prioritized clean architecture and scalability. Consistently caught edge cases early, which is crucial for a zero-failure payment environment.",
    },
    {
      label: "Smart storytelling",
      rating: "4.5",
      desc: "Turned technical discussions into effective storytelling opportunities. Focused on improving how I articulate complex technical ideas to different stakeholders.",
    },
    {
      label: "Positive & vibrant attitude",
      rating: "5",
      desc: "Maintained high professionalism and focus despite cultural and organizational dynamics. Kept a positive, constructive mindset.",
    },
    {
      label: "Life outside of work",
      rating: "4.2",
      desc: "Maintained a healthy balance. Running daily and training for a 42km marathon this September.",
    },
  ],
  keyLearnings: [
    {
      title: "Going Beyond the Expected",
      bullets: [
        "Learned to be flexible and step outside the strict boundaries of my role",
        "Delivered value where it was needed most",
      ],
    },
    {
      title: "Cross-functional Adaptability",
      bullets: [
        "Navigated varying timezone challenges and cultural dynamics",
        "Adapted communication style while maintaining professionalism",
      ],
    },
    {
      title: "Brand Building Opportunity",
      bullets: [
        "Showcasing our brand and quality to both BP Pulse and Infosys",
      ],
    },
    {
      title: "Trusting the process",
      bullets: [
        "Learned to be patient and trust the process",
        "It's okay to not have all the answers",
      ],
    },
  ],
  goalsAndTeam: [
    {
      title: "Promise Wall: Product Hunt Launch by 2028",
      desc: "On track. Developing an indie app to improve developer posture. Currently working on optimizing battery usage, aiming to publish on Product Hunt this year.",
    },
    {
      title: "Nurturing Team Members",
      desc: "Created personalized roadmaps for my team members, detailing what to learn and how to incorporate it into their day-to-day work.",
    },
    {
      title: "Spot Award",
      desc: "Received a Spot Award for my contributions and proactive presence within the Airship team.",
    },
    {
      title: "ISO recertification",
      desc: "Played an instrumental role in the successful ISO recertification of Steam-A on behalf of the AI initiatives.",
    },
    {
      title: "Presentation @ BP Pulse Global All Hands",
      desc: "Presented Live activities to Leadership team @ BP Pulse Global All Hands call",
    },
  ],
  contributionTree: {
    categories: [
      {
        id: "bp",
        label: "BP PULSE",
        icon: "zap",
        skills: [
          { id: "bp-2", label: "CX & User Analytics", desc: "Integrated advanced analytics to track and improve user experience.", status: "unlocked" },
          { id: "bp-1", label: "Live Notifications", desc: "Implemented real-time charging status updates for millions of users.", status: "unlocked" },
          { id: "bp-3", label: "Android 16 & RN Upgrade", desc: "Enabled Android 16 compatibility by upgrading the React Native version.", status: "unlocked" },
          { id: "bp-4", label: "Outstanding Balance Blocker", desc: "Automated outstanding balance recovery system.", status: "unlocked" },
          { id: "bp-5", label: "CDR Processing Improvements", desc: "Improved CDR processing to reduce manual intervention.", status: "unlocked" },
        ]
      },
      {
        id: "rone",
        label: "R-ONE",
        icon: "wrench",
        skills: [
          { id: "rone-2", label: "Multi-Charger Projects", desc: "Engineered support for managing multiple chargers within a single project.", status: "unlocked" },
          { id: "rone-1", label: "Resource:Action based RBAC", desc: "Developed a robust Role-Based Access Control system for the platform.", status: "unlocked" },
  
        ]
      },
      {
        id: "ai",
        label: "AI PROTOTYPES",
        icon: "cpu",
        skills: [
          { id: "ai-1", label: "Failed Session Analysis", desc: "Led the initial research and development of AI prototypes.", status: "unlocked" },
          { id: "ai-2", label: "Iris.Chat", desc: "Chat with your CSMS in Natural Language", status: "in-progress" },
          { id: "ai-3", label: "Voice Agent", desc: "Building an AI-powered voice agent for EV charger interactions and support.", status: "in-progress" },
        ]
      },
      {
        id: "mobile",
        label: "MOBILE TEAM",
        icon: "smartphone",
        skills: [
          { id: "mobile-1", label: "Mobile Team Internal Goals", desc: "Monorepo setup for the Network layer and Git secrets.", status: "in-progress" },
          { id: "mobile-2", label: "Mobile Automation", desc: "Mentoring Sree Yeswanth to streamline the automation process for the mobile team", status: "unlocked" },
          { id: "mobile-3", label: "New Client Onboarding", desc: "Scripted the onboarding process for new clients with custom app flavors.", status: "unlocked" },
        ]
      },
      {
        id: "fleet",
        label: "FLEET",
        icon: "car",
        skills: [
          { id: "fleet-1", label: "Iris.Fleet", desc: "Delivered V0 of Iris.Fleet, opening up a new market in the fleet business starting with Jio-BP.", status: "in-progress" }
        ]
      }
    ]
  },
  currentlyOn: [
     {
      title: "Mobile Team Hiring",
      tag: "Ongoing",
      desc: "Conducting interviews for hiring a new mobile team member",
    },
    {
      title: "BP Pulse Team Onboarding",
      tag: "Ongoing",
      desc: "Currently onboarding the new BP Pulse team members, helping them navigate through ambiguity"
    },
    {
      title: "Team AI Upskilling",
      tag: "Ongoing",
      desc: "Planning for internal workshops and creating learning paths for the team on Gen AI tools, prompt engineering, and agentic patterns.",
    },
  ],
  whatsNext: [
    { title: "More Domain <> Less Tech", desc: "Focus deeply on understanding the problem space and customer perspective, with the goal of owning a product end-to-end (likely Fleet)." },
    { title: "Mobile App Improvement", desc: "Improving app performance, reliability, and overall user experience." },
    { title: "AI-Ready Engineers", desc: "Training all the team members on Gen AI concepts and tools, which can be used in their daily workflows." },
    { title: "Agentic Iris", desc: "Building agentic capabilities into Iris to handle more complex user queries and actions autonomously." },
  ],
  radarStats: [
    { subject: "Empathy", A: 90, fullMark: 100 },
    { subject: "Vision", A: 80, fullMark: 100 },
    { subject: "Credibility", A: 95, fullMark: 100 },
    { subject: "Positivity", A: 94, fullMark: 100 },
    { subject: "Solution Maker", A: 100, fullMark: 100 },
    { subject: "Debonaire", A: 75, fullMark: 100 },
    { subject: "Fearless", A: 80, fullMark: 100 },
    { subject: "Resilient", A: 95, fullMark: 100 },
  ],
  testimonials: [
    { text: "Pending testimonial content...", author: "Name", role: "Role" },
    { text: "Pending testimonial content...", author: "Name", role: "Role" }
  ],
  thankYouSlide: {
    heading: "Thank You",
    subheading: "Questions & Discussion",
    email: "yeswanth@steam-a.com",
    website: "www.iris.steam-a.com",
  },
};
