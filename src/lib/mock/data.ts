import type {
  Summit,
  Speaker,
  AgendaItem,
  FaqEntry,
  Venue,
  Navigation,
  Footer,
  Page,
} from "@/types";

// ─── Helper to build PortableText paragraphs ─────────────────────────────────

function pt(text: string) {
  return {
    _type: "block" as const,
    _key: Math.random().toString(36).slice(2),
    style: "normal" as const,
    markDefs: [],
    children: [{ _type: "span" as const, _key: Math.random().toString(36).slice(2), text, marks: [] }],
  };
}

// ─── Summit ───────────────────────────────────────────────────────────────────

export const MOCK_SUMMIT: Summit = {
  _id: "mock-summit",
  _type: "summit",
  name: "Apex Summit 2025",
  tagline: "Where bold ideas ignite lasting movements.",
  description: [
    pt(
      "Apex Summit 2025 is the premier gathering for leaders who refuse to accept the status quo. Over two transformative days, you will be immersed in high-calibre conversations with the most consequential minds in business, technology, and social change."
    ),
    pt(
      "Whether you are scaling a startup, steering a legacy enterprise, or building the next wave of regional innovation — this summit is engineered to sharpen your thinking, expand your network, and send you home with a clear mandate for action."
    ),
    pt(
      "Strictly limited attendance. Every seat is curated for maximum peer value. Applications close when capacity is reached."
    ),
  ],
  startDate: "2025-11-14",
  endDate: "2025-11-15",
  location: "Dubai, UAE",
  heroImage: null as unknown as Summit["heroImage"],
  logo: null as unknown as Summit["logo"],
  registrationOpen: true,
};

// ─── Speaker photo URLs — pre-generated AI images cached in public/generated/ ──
// Keys match speaker._id values; images are served as static assets (no API call)

export const MOCK_SPEAKER_PHOTOS: Record<string, string> = {
  "spk-1": "/generated/22f2d799aec47e5e71c2b9a5d546dd84.png", // Layla Al-Rashid
  "spk-2": "/generated/07334583d64bbe41b3315c43b3bef06e.png", // Marcus Osei
  "spk-3": "/generated/aed26c8d3b9e599f715ea4e804d0f572.png", // Sophia Reinholt
  "spk-4": "/generated/a6e4534adec1754e4d126d205d00d8d8.png", // Tariq Mansoor
  "spk-5": "/generated/6b29676331651a6f317992c825233fed.png", // Nadia Kovačević
  "spk-6": "/generated/73483ea5440b2cb48dacc3fe036e8d9a.png", // James Whitmore
};

// ─── Speakers ─────────────────────────────────────────────────────────────────

export const MOCK_SPEAKERS: Speaker[] = [
  {
    _id: "spk-1",
    _type: "speaker",
    name: "Layla Al-Rashid",
    slug: { current: "layla-al-rashid" },
    photo: null as unknown as Speaker["photo"],
    bio: [pt("Layla Al-Rashid is the CEO of Meridian Ventures and a driving force behind MENA's tech renaissance. A two-time Forbes 40 Under 40 honoree, she has built and exited three companies exceeding $500M in combined valuation.")],
    jobTitle: "CEO",
    company: "Meridian Ventures",
    talkTitle: "Building Category-Defining Companies in Emerging Markets",
    socialLinks: [{ platform: "linkedin", url: "#" }],
    order: 1,
  },
  {
    _id: "spk-2",
    _type: "speaker",
    name: "Marcus Osei",
    slug: { current: "marcus-osei" },
    photo: null as unknown as Speaker["photo"],
    bio: [pt("Marcus Osei is a strategic advisor to Fortune 100 boards and the author of 'The Leverage Point'. He has guided over 80 organizational transformations across five continents.")],
    jobTitle: "Principal",
    company: "Osei & Partners",
    talkTitle: "The Leverage Point: Systemic Change Without Systemic Chaos",
    socialLinks: [{ platform: "linkedin", url: "#" }],
    order: 2,
  },
  {
    _id: "spk-3",
    _type: "speaker",
    name: "Sophia Reinholt",
    slug: { current: "sophia-reinholt" },
    photo: null as unknown as Speaker["photo"],
    bio: [pt("Sophia leads AI policy and ethics at the Global Technology Consortium, shaping frameworks adopted by 27 governments. She is a frequent keynote speaker at Davos and TEDGlobal.")],
    jobTitle: "Director, AI Ethics",
    company: "Global Technology Consortium",
    talkTitle: "Governing the Ungovernable: AI Policy for the Next Decade",
    socialLinks: [{ platform: "linkedin", url: "#" }],
    order: 3,
  },
  {
    _id: "spk-4",
    _type: "speaker",
    name: "Tariq Mansoor",
    slug: { current: "tariq-mansoor" },
    photo: null as unknown as Speaker["photo"],
    bio: [pt("Tariq is the co-founder of Altitude Capital, which manages $3.2B in growth equity. He is renowned for identifying inflection-point companies before they become household names.")],
    jobTitle: "Co-Founder & GP",
    company: "Altitude Capital",
    talkTitle: "Pattern Recognition: How Top Investors Spot Breakout Founders",
    socialLinks: [{ platform: "linkedin", url: "#" }],
    order: 4,
  },
  {
    _id: "spk-5",
    _type: "speaker",
    name: "Nadia Kovačević",
    slug: { current: "nadia-kovacevic" },
    photo: null as unknown as Speaker["photo"],
    bio: [pt("Nadia is a behavioural economist and the architect of the region's most ambitious financial inclusion initiative, bringing 2.4 million unbanked citizens into the formal economy.")],
    jobTitle: "Chief Impact Officer",
    company: "Nexus Foundation",
    talkTitle: "Designing for Trust: Systems That Bring People In",
    socialLinks: [{ platform: "linkedin", url: "#" }],
    order: 5,
  },
  {
    _id: "spk-6",
    _type: "speaker",
    name: "James Whitmore",
    slug: { current: "james-whitmore" },
    photo: null as unknown as Speaker["photo"],
    bio: [pt("James is the Chairman of Whitmore Group, a conglomerate spanning infrastructure, real estate, and hospitality across the Gulf. His family office has invested in over 120 ventures.")],
    jobTitle: "Chairman",
    company: "Whitmore Group",
    talkTitle: "Generational Wealth in a Disrupted World",
    socialLinks: [{ platform: "linkedin", url: "#" }],
    order: 6,
  },
];

// ─── Agenda ───────────────────────────────────────────────────────────────────

const DAY_1 = "2025-11-14";
const DAY_2 = "2025-11-15";

export const MOCK_AGENDA: AgendaItem[] = [
  // Day 1
  {
    _id: "ag-1-1",
    _type: "agendaItem",
    title: "Registration & Welcome Coffee",
    day: DAY_1,
    startTime: "08:00",
    endTime: "09:00",
    sessionType: "networking",
    order: 1,
  },
  {
    _id: "ag-1-2",
    _type: "agendaItem",
    title: "Opening Keynote: The Decade Ahead",
    description: [pt("A scene-setting address that frames the opportunities and risks that will define the next ten years for leaders in this region and beyond.")],
    day: DAY_1,
    startTime: "09:00",
    endTime: "10:00",
    speaker: MOCK_SPEAKERS[0],
    sessionType: "talk",
    order: 2,
  },
  {
    _id: "ag-1-3",
    _type: "agendaItem",
    title: "Pattern Recognition: How Top Investors Spot Breakout Founders",
    description: [pt("Tariq Mansoor decodes the non-obvious signals he looks for in founders and markets — and how anyone can train this muscle.")],
    day: DAY_1,
    startTime: "10:15",
    endTime: "11:00",
    speaker: MOCK_SPEAKERS[3],
    sessionType: "talk",
    order: 3,
  },
  {
    _id: "ag-1-4",
    _type: "agendaItem",
    title: "Panel: Building in Emerging Markets",
    description: [pt("Four founders share hard-won lessons on capital, talent, and cultural nuance when building in high-growth but resource-constrained environments.")],
    day: DAY_1,
    startTime: "11:15",
    endTime: "12:15",
    sessionType: "panel",
    order: 4,
  },
  {
    _id: "ag-1-5",
    _type: "agendaItem",
    title: "Networking Lunch",
    day: DAY_1,
    startTime: "12:15",
    endTime: "13:30",
    sessionType: "break",
    order: 5,
  },
  {
    _id: "ag-1-6",
    _type: "agendaItem",
    title: "Designing for Trust: Systems That Bring People In",
    description: [pt("Nadia Kovačević shares frameworks for building institutions and products that earn the trust of historically excluded communities.")],
    day: DAY_1,
    startTime: "13:30",
    endTime: "14:15",
    speaker: MOCK_SPEAKERS[4],
    sessionType: "talk",
    order: 6,
  },
  {
    _id: "ag-1-7",
    _type: "agendaItem",
    title: "Workshop: The Leverage Point Framework",
    description: [pt("An interactive deep-dive with Marcus Osei, applying the Leverage Point method to real organizational challenges brought by attendees.")],
    day: DAY_1,
    startTime: "14:30",
    endTime: "16:00",
    speaker: MOCK_SPEAKERS[1],
    sessionType: "workshop",
    order: 7,
  },
  {
    _id: "ag-1-8",
    _type: "agendaItem",
    title: "Evening Reception & Networking",
    day: DAY_1,
    startTime: "18:00",
    endTime: "20:30",
    sessionType: "networking",
    order: 8,
  },
  // Day 2
  {
    _id: "ag-2-1",
    _type: "agendaItem",
    title: "Breakfast & Peer Tables",
    day: DAY_2,
    startTime: "08:30",
    endTime: "09:30",
    sessionType: "networking",
    order: 1,
  },
  {
    _id: "ag-2-2",
    _type: "agendaItem",
    title: "Governing the Ungovernable: AI Policy for the Next Decade",
    description: [pt("Sophia Reinholt presents the frameworks being adopted globally and what business leaders must understand to operate responsibly — and competitively — in an AI-saturated world.")],
    day: DAY_2,
    startTime: "09:30",
    endTime: "10:30",
    speaker: MOCK_SPEAKERS[2],
    sessionType: "talk",
    order: 2,
  },
  {
    _id: "ag-2-3",
    _type: "agendaItem",
    title: "Generational Wealth in a Disrupted World",
    description: [pt("James Whitmore explores how family offices and multi-generational businesses can protect and grow legacy capital in an era of rapid disruption.")],
    day: DAY_2,
    startTime: "10:45",
    endTime: "11:30",
    speaker: MOCK_SPEAKERS[5],
    sessionType: "talk",
    order: 3,
  },
  {
    _id: "ag-2-4",
    _type: "agendaItem",
    title: "Panel: The Future of Regional Capital",
    description: [pt("A candid conversation on where money is moving, what investors are avoiding, and the emerging sectors attracting serious attention.")],
    day: DAY_2,
    startTime: "11:45",
    endTime: "12:45",
    sessionType: "panel",
    order: 4,
  },
  {
    _id: "ag-2-5",
    _type: "agendaItem",
    title: "Closing Lunch & Reflections",
    day: DAY_2,
    startTime: "12:45",
    endTime: "14:00",
    sessionType: "break",
    order: 5,
  },
  {
    _id: "ag-2-6",
    _type: "agendaItem",
    title: "Closing Keynote: Action Over Insight",
    description: [pt("A closing address that challenges attendees to leave with three concrete commitments — not just ideas — that will define how they lead differently starting Monday.")],
    day: DAY_2,
    startTime: "14:00",
    endTime: "15:00",
    speaker: MOCK_SPEAKERS[0],
    sessionType: "talk",
    order: 6,
  },
];

// ─── FAQs ─────────────────────────────────────────────────────────────────────

export const MOCK_FAQS: FaqEntry[] = [
  {
    _id: "faq-1",
    _type: "faqEntry",
    question: "Who is the summit designed for?",
    answer: [
      pt(
        "Apex Summit is designed for founders, C-suite executives, family office principals, and senior investors who are actively shaping their organizations or portfolios. Attendance is capped at 300 to ensure every interaction is high-value."
      ),
    ],
    order: 1,
    category: "General",
  },
  {
    _id: "faq-2",
    _type: "faqEntry",
    question: "How does the application process work?",
    answer: [
      pt(
        "We review every application individually. You'll share your professional background and why this summit is relevant to your current work. Decisions are communicated within 7 business days. Accepted attendees receive a detailed onboarding pack and a curated pre-event introduction to five peers we think you should know."
      ),
    ],
    order: 2,
    category: "Application",
  },
  {
    _id: "faq-3",
    _type: "faqEntry",
    question: "Is there a registration fee?",
    answer: [
      pt(
        "Yes. Attendance investment is disclosed upon application approval and varies by attendee category (general, traveler, sponsor delegate). All fees include accommodation for two nights, all meals, and access to the full programme and recordings."
      ),
    ],
    order: 3,
    category: "Application",
  },
  {
    _id: "faq-4",
    _type: "faqEntry",
    question: "What does 'Traveler' vs 'Local' mean?",
    answer: [
      pt(
        "Local attendees are based in the UAE and do not require accommodation or travel logistics. Traveler attendees are arriving from outside the UAE — they provide flight details during their application so we can coordinate transfers, hotel rooms, and welcome packs. Both categories enjoy identical programme access."
      ),
    ],
    order: 4,
    category: "Logistics",
  },
  {
    _id: "faq-5",
    _type: "faqEntry",
    question: "Where exactly is the event held?",
    answer: [
      pt(
        "The summit takes place at The Nexus Conference Centre, Jumeirah Beach Road, Dubai. It is a 20-minute drive from Dubai International Airport and 15 minutes from Downtown Dubai. Valet parking and shuttle transfers from partner hotels are included."
      ),
    ],
    order: 5,
    category: "Logistics",
  },
  {
    _id: "faq-6",
    _type: "faqEntry",
    question: "Can I speak or sponsor the summit?",
    answer: [
      pt(
        "Speaker and partnership enquiries are welcome. Please use the 'Apply to Attend' form and select the relevant category, or reach out directly via the contact details on the venue page. We have a limited number of sponsor positions available, each with tailored engagement opportunities."
      ),
    ],
    order: 6,
    category: "General",
  },
  {
    _id: "faq-7",
    _type: "faqEntry",
    question: "Is there a recording or livestream?",
    answer: [
      pt(
        "All mainstage sessions are recorded. Accepted attendees receive post-event access to the session library within two weeks of the summit. There is no public livestream — the intimate, off-the-record format is a core part of the experience."
      ),
    ],
    order: 7,
    category: "General",
  },
  {
    _id: "faq-8",
    _type: "faqEntry",
    question: "What is the dress code?",
    answer: [
      pt(
        "Business professional for all daytime sessions and the evening reception. We ask attendees to dress in a way that reflects the calibre of the room."
      ),
    ],
    order: 8,
    category: "Logistics",
  },
];

// ─── Venue ────────────────────────────────────────────────────────────────────

export const MOCK_VENUE: Venue = {
  _id: "mock-venue",
  _type: "venue",
  name: "The Nexus Conference Centre",
  address: "Jumeirah Beach Road, Jumeirah 1, Dubai, UAE",
  description: [
    pt(
      "Nestled along Dubai's iconic beachfront, The Nexus Conference Centre redefines what a business venue can feel like. The 4,000 sqm space was designed by Snøhetta and features floor-to-ceiling views of the Arabian Gulf, state-of-the-art acoustic systems, and curated breakout spaces that encourage spontaneous collaboration."
    ),
    pt(
      "Guests enjoy on-site five-star dining, a rooftop terrace reserved exclusively for summit attendees, and direct beach access during networking breaks."
    ),
  ],
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d57754.77385878903!2d55.21!3d25.19!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f43496ad9c645%3A0xbde66e5084295162!2sDubai%2C%20United%20Arab%20Emirates!5e0!3m2!1sen!2sus!4v1600000000000!5m2!1sen!2sus",
  directions: [
    pt(
      "From Dubai International Airport (DXB): Take the E11 Sheikh Zayed Road toward Jumeirah. Exit at Jumeirah Beach Road and continue south for 2.5 km. The venue entrance is on the right. Total journey: approximately 20 minutes."
    ),
    pt(
      "From Downtown Dubai: Head north along Al Wasl Road, turn left onto Jumeirah Beach Road. The Nexus Centre is 1.2 km on your left. Ample valet parking on site. Complimentary shuttle runs every 30 minutes from Burj Khalifa Metro Station."
    ),
  ],
  photos: [],
};

// ─── Navigation ───────────────────────────────────────────────────────────────

export const MOCK_NAVIGATION: Navigation = {
  _id: "mock-nav",
  _type: "navigation",
  items: [
    { label: "Speakers", href: "/speakers", order: 1 },
    { label: "Agenda", href: "/agenda", order: 2 },
    { label: "Venue", href: "/venue", order: 3 },
    { label: "FAQ", href: "/faq", order: 4 },
  ],
  ctaLabel: "Apply Now",
  ctaHref: "/apply",
};

// ─── About Page ───────────────────────────────────────────────────────────────

export const MOCK_ABOUT_PAGE: Page = {
  _id: "mock-about",
  _type: "page",
  title: "About Apex Summit",
  slug: { current: "about" },
  seoTitle: "About — Apex Summit 2025",
  seoDescription:
    "Apex Summit was founded on a simple conviction: the most transformative conversations happen in small rooms with the right people.",
  content: [
    pt(
      "Apex Summit was founded on a single conviction: the most transformative conversations in business happen in small rooms with the right people — not on stages in front of thousands."
    ),
    pt(
      "Too many conferences have become performative. Speakers read from polished decks. Attendees collect business cards they will never follow up on. The real value — the candid conversation, the unexpected introduction, the idea that changes your trajectory — gets crowded out by the noise."
    ),
    pt(
      "We built Apex Summit differently. Attendance is strictly capped at 300 and every applicant is reviewed individually. We do not sell tickets. We curate a room."
    ),
    pt(
      "Every aspect of the programme — from the session formats to the table configurations at lunch — is designed to maximise the quality of conversation you will have. We apply Chatham House rules throughout, which is precisely why the people in this room speak more freely than they do anywhere else."
    ),
    pt(
      "Our speakers are selected not just for their credentials, but for their willingness to share what they have actually learned — including what failed. Our workshops are interactive, not passive. Our networking sessions are structured with purpose, not left to chance."
    ),
    pt(
      "The result is two days that consistently rank among the highest-impact professional experiences our alumni have ever had. We do not make that claim lightly — we hear it back from them, year after year."
    ),
    pt(
      "If you believe that the quality of your thinking is shaped by the quality of your conversations, you belong here."
    ),
  ],
};

// ─── Footer ───────────────────────────────────────────────────────────────────

export const MOCK_FOOTER: Footer = {
  _id: "mock-footer",
  _type: "footer",
  copyrightText: `© ${new Date().getFullYear()} Apex Summit. All rights reserved.`,
  socialLinks: [
    { platform: "LinkedIn", url: "#" },
    { platform: "Twitter / X", url: "#" },
    { platform: "Instagram", url: "#" },
  ],
  links: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Use", href: "/terms" },
    { label: "Contact", href: "/contact" },
  ],
};
