import type { Metadata } from "next";
import Link from "next/link";
import { ProgramCard } from "@/components/program-card";
import { programs } from "@/lib/programs";

export const metadata: Metadata = { title: "Programs", description: "Explore neurodivergent-affirming resources, ADHD group coaching, and private coaching." };

const startPrograms = programs.filter((program) => program.level === "start");
const growPrograms = programs.filter((program) => program.level === "grow");
const personalPrograms = programs.filter((program) => program.level === "personal");
const showMemberGarden = false;

function ProgramSection({ step, title, price, description, items }: { step: string; title: string; price: string; description: string; items: typeof programs }) {
  return <section className="program-level-section"><div className="program-level-heading"><div><p className="eyebrow">{step}</p><h2>{title}</h2><p>{description}</p></div><strong>{price}</strong></div><div className="program-grid">{items.map((program) => <ProgramCard key={program.slug} program={program}/>)}</div></section>;
}

export default function ProgramsPage() {
  return <main><section className="page-hero"><p className="eyebrow">Support for neurodivergent lives</p><h1>Choose the support that fits you now</h1><p>Explore a free family guide, ADHD group coaching, or private 12-week coaching.</p><div className="button-row"><Link className="button button-primary" href="/program-finder">Find your next step</Link></div></section><div className="content-section program-levels"><ProgramSection step="1 · Start" title="A gentle place to begin" price="Free" description="A practical guide for calmer family routines." items={startPrograms}/><ProgramSection step="2 · Grow Together" title="Focused & Flourishing" price="$597" description="Eight weeks of live group coaching for adults with ADHD. Tuesdays, 5–6 PM Eastern, starting January 5, 2027." items={growPrograms}/><ProgramSection step="3 · Personal Support" title="Rooted & Regulated Private Coaching" price="$1,497" description="Private 12-week coaching for moms of neurodivergent kids. Six 30-minute sessions, every other week, to build routines and home systems that fit the way your family works." items={personalPrograms}/>{showMemberGarden && <section className="program-level-section"><div className="program-level-heading"><div><p className="eyebrow">4 · Stay Connected</p><h2>Member Garden</h2><p>Ongoing membership community for continued encouragement and support.</p></div><strong>$27/month</strong></div><div className="button-row"><Link className="button button-primary" href="/members">Explore Member Garden</Link><a className="button button-primary" href="https://app.cohere.live/membergarden">Join Member Garden</a></div></section>}</div></main>;
}
