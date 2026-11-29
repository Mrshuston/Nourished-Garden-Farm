export type Program = {
  slug: string;
  title: string;
  eyebrow: string;
  description: string;
  outcome: string;
  length: string;
  price: string;
  priceEnv?: string;
  free?: boolean;
  inquiryOnly?: boolean;
  level: "start" | "learn" | "grow" | "personal";
  delivery: string;
  lessons: string[];
};

export const programs: Program[] = [
  {
    slug: "calmer-family-week",
    title: "5 Simple Changes for a Calmer Family Week",
    eyebrow: "Free guide",
    description: "A gentle seven-day starting point for neurodivergent families seeking more ease, predictability, and connection.",
    outcome: "Explore five small, practical changes that can make family routines feel calmer and more manageable.",
    length: "7 days",
    price: "Free",
    free: true,
    level: "start",
    delivery: "Free guide",
    lessons: ["Five small changes for the week", "A family calm checklist", "Simple routine prompts"],
  },
  {
    slug: "rooted-regulated-private",
    title: "Rooted & Regulated Private Coaching",
    eyebrow: "Private neurodivergent coaching",
    description: "Private 12-week coaching for neurodivergent adults, parents, and families navigating ADHD, anxiety, depression, autism, or overlapping needs.",
    outcome: "Build practical routines and supports around your needs, strengths, sensory preferences, and capacity.",
    length: "12 weeks",
    price: "$1,497",
    inquiryOnly: true,
    level: "personal",
    delivery: "Private coaching",
    lessons: ["Six private 30-minute sessions every other week", "Personalized routines and practical supports", "Coaching shaped around your priorities and capacity"],
  },
  {
    slug: "focused-flourishing",
    title: "Focused & Flourishing",
    eyebrow: "Live group coaching · Adult ADHD",
    description: "An 8-week live group coaching experience for adults with ADHD who want practical support for focus, energy, and everyday routines.",
    outcome: "Build workable systems for time, attention, energy, and daily responsibilities with a supportive group.",
    length: "8 weeks",
    price: "$597",
    inquiryOnly: true,
    level: "grow",
    delivery: "Live group coaching · Tuesdays, 5–6 PM Eastern",
    lessons: ["Eight weekly live group sessions", "Practical ADHD-friendly routines and tools", "Group support and accountability", "Starts January 5, 2027 · Tuesdays, 5–6 PM Eastern"],
  },
];

export function getProgram(slug: string) {
  return programs.find((program) => program.slug === slug);
}
