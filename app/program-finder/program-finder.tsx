"use client";

import { useState } from "react";
import Link from "next/link";

type Audience = "adult" | "parentFamily";
type Match = { title: string; slug: string; description: string; firstStep: string };

const matches: Record<string, Match> = {
  "calmer-family-week": { title: "5 Simple Changes for a Calmer Family Week", slug: "calmer-family-week", description: "A free gentle starting point for families who want more ease and predictability.", firstStep: "Choose one family moment you would like to make a little easier." },
  "focused-flourishing": { title: "Focused & Flourishing", slug: "focused-flourishing", description: "Eight weeks of live group coaching for adults with ADHD, beginning January 5, 2027.", firstStep: "Name one part of daily life where more support would help." },
  "rooted-regulated-private": { title: "Rooted & Regulated Private Coaching", slug: "rooted-regulated-private", description: "Private 12-week coaching for neurodivergent adults, parents, and families.", firstStep: "Write down one routine or challenge you would like personalized support with." },
};

export function ProgramFinder() {
  const [step, setStep] = useState(0);
  const [audience, setAudience] = useState<Audience | null>(null);
  const [slug, setSlug] = useState<string | null>(null);
  const [match, setMatch] = useState<Match | null>(null);

  function restart() { setStep(0); setAudience(null); setSlug(null); setMatch(null); }

  const choices = audience === "adult"
    ? [
        { label: "I have ADHD and want group coaching", slug: "focused-flourishing" },
        { label: "I want private, personalized support", slug: "rooted-regulated-private" },
        { label: "I would like a gentle free place to start", slug: "calmer-family-week" },
      ]
    : [
        { label: "I want a free guide to start", slug: "calmer-family-week" },
        { label: "I want private support for my family", slug: "rooted-regulated-private" },
      ];

  return <main className="finder-page"><div className="finder-shell garden-surface">
    <p className="eyebrow">The Nourished Garden &amp; Farm</p>
    <h1>Find a supportive next step</h1>
    <p className="finder-intro">Explore support for neurodivergent adults, parents, and families, including experiences related to ADHD, anxiety, depression, and autism.</p>
    {step === 2 && match ? <div className="finder-result" aria-live="polite">
      <p className="finder-kicker">A place to begin</p><h2>{match.title}</h2><p>{match.description}</p>
      <div className="finder-tip"><strong>A gentle first step:</strong> {match.firstStep}</div>
      <div className="button-row"><Link className="button button-primary" href={`/programs/${match.slug}`}>Explore this offer</Link><Link className="button button-secondary" href="/programs">See all offers</Link></div>
      <button className="finder-text-button" onClick={restart}>Start again</button>
      <p className="fine-print">Health coaching provides educational and lifestyle support, not medical advice, diagnosis, or treatment. It does not replace care from a qualified healthcare professional. Individual results vary.</p>
    </div> : <div className="finder-question">
      <p className="finder-count">Question {step + 1} of 2</p><div className="finder-progress" role="progressbar" aria-label="Quiz progress" aria-valuenow={step + 1} aria-valuemin={1} aria-valuemax={2}><span style={{ width: `${(step + 1) / 2 * 100}%` }} /></div>
      {step === 0 && <><h2>Who are you looking for support for?</h2><div className="finder-options">
        <button type="button" className={`finder-option ${audience === "adult" ? "selected" : ""}`} aria-pressed={audience === "adult"} onClick={() => { setAudience("adult"); setSlug(null); }}>Myself as a neurodivergent adult</button>
        <button type="button" className={`finder-option ${audience === "parentFamily" ? "selected" : ""}`} aria-pressed={audience === "parentFamily"} onClick={() => { setAudience("parentFamily"); setSlug(null); }}>My child, family, or household</button>
      </div></>}
      {step === 1 && audience && <><h2>What kind of support feels right?</h2><div className="finder-options">{choices.map((item) => <button key={item.slug} type="button" className={`finder-option ${slug === item.slug ? "selected" : ""}`} aria-pressed={slug === item.slug} onClick={() => setSlug(item.slug)}>{item.label}</button>)}</div></>}
      <div className="finder-controls"><button className="button button-secondary" disabled={step === 0} onClick={() => setStep(0)}>Back</button><button className="button button-primary" disabled={(step === 0 && !audience) || (step === 1 && !slug)} onClick={() => { if (step === 0) setStep(1); else if (slug) { setMatch(matches[slug]); setStep(2); } }}>{step === 1 ? "See my suggestion" : "Next"}</button></div>
    </div>}
  </div></main>;
}
