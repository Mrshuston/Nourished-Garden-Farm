import Link from "next/link";
import "./home.css";

const showMemberGarden = false;

export default function HomePage() {
  return (
    <main className="new-home">
      <section className="new-hero"><div className="home-wrap">
        <p className="eyebrow">Mom to mom help for neurodivergent kids to ease the pressure</p>
        <h1>You know your child best. You don&apos;t have to carry it all alone.</h1>
        <p className="new-lede">Practical coaching from a mom who&apos;s been there, with gentle routines and home systems for families navigating ADHD, anxiety, autism and everyday overwhelm.</p>
        <div className="button-row"><Link className="button button-gold" href="/program-finder">Find your next step</Link><Link className="button button-secondary" href="/programs/calmer-family-week">Get the free family-week guide</Link></div>
        <p className="trust-line">🌿 Small habits · Strong roots · Healthier lives</p>
      </div></section>

      <section id="programs" className="program-ladder-section"><div className="home-wrap">
        <p className="eyebrow">A path that grows with you</p><h2>Three ways to find support that fits.</h2>
        <p className="new-lede">Choose a gentle free resource, a supportive group, or private coaching.</p>
        <div className="program-ladder">
          <article className="ladder-step ladder-free"><div><p className="eyebrow">1 · Start</p><h3>5 Simple Changes for a Calmer Family Week</h3><p>A free seven-day guide with approachable ideas for calmer family routines.</p></div><strong className="ladder-price">Free</strong><Link className="ladder-link" href="/programs/calmer-family-week">Get the guide →</Link></article>
          <article className="ladder-step ladder-group"><div><p className="eyebrow">2 · Grow Together</p><h3>Focused &amp; Flourishing</h3><p>Eight-week live group coaching for adults with ADHD. Tuesdays, 5–6 PM Eastern, starting January 5, 2027.</p></div><strong className="ladder-price">$597</strong><Link className="ladder-link" href="/programs/focused-flourishing">Explore group coaching →</Link><a className="button button-primary" href="https://app.cohere.live/focusedflourishing">Join Focused &amp; Flourishing</a></article>
          <article className="ladder-step ladder-private"><div><p className="eyebrow">3 · Personal Support</p><h3>Rooted &amp; Regulated Private Coaching</h3><p>Private 12-week coaching for moms of neurodivergent kids. Six 30-minute sessions, every other week, to build routines and home systems that fit the way your family works.</p></div><strong className="ladder-price">$1,497</strong><Link className="ladder-link" href="/programs/rooted-regulated-private">Explore private coaching →</Link><a className="button button-primary" href="https://app.cohere.live/rootedregulatedprivatecoaching">Enroll in Rooted &amp; Regulated</a></article>
          {showMemberGarden && <article className="ladder-step ladder-membership"><div><p className="eyebrow">4 · Stay Connected</p><h3>Member Garden</h3><p>An ongoing membership community for steady encouragement and support.</p></div><strong className="ladder-price">$27/month</strong><Link className="ladder-link" href="/members">Explore Member Garden →</Link><a className="button button-primary" href="https://app.cohere.live/membergarden">Join Member Garden</a></article>}
        </div>
      </div></section>

      <section id="about" className="about-home-section"><div className="home-wrap about-home-grid">
        <div className="about-symbol" aria-hidden="true">🌻</div><div><p className="eyebrow">Why this work matters</p><h2>Nourishing the body from the soil to the soul.</h2><p>Kassandra created The Nourished Garden &amp; Farm after 11 years in the medical field and her own experience searching for realistic ways to support her family.</p><p>Her approach turns overwhelming wellness goals into manageable habits involving food, rest, movement, family routines, organization, and practical garden-grown skills. Coaching is compassionate, educational, and designed to work alongside—not replace—licensed healthcare.</p></div>
      </div></section>

      <section id="faq" className="faq-section"><div className="home-wrap">
        <p className="eyebrow">Common questions</p><h2>Before you begin</h2>
        <div className="faq-list"><details><summary>Is this medical advice?</summary><p>No. These programs provide educational health coaching, not medical advice, diagnosis, or treatment. Individual experiences and results vary.</p></details><details><summary>Will coaching replace my doctor or therapist?</summary><p>No. Coaching is designed to complement appropriate medical and mental-health care. Continue following your care team&apos;s guidance and consult them before making health-related changes.</p></details><details><summary>How do live group calls work?</summary><p>Call dates and times are shared before enrollment. Participants receive live coaching, practical weekly steps, and information about any available replay.</p></details><details><summary>Which program should I choose?</summary><p>Take the two-minute Program Finder Quiz, or book a free wellness call and we can talk through your goals.</p></details></div>
      </div></section>

      <section className="new-final-cta"><div className="home-wrap"><h2>Ready for a calmer week?</h2><p>Begin with the free guide, or talk with Kassandra about what fits you or your family.</p><div className="button-row centered-buttons"><Link className="button button-gold" href="/programs/calmer-family-week">Get the free guide</Link><a className="button button-light-outline" href="https://calendly.com/thenourishedgardens/calm-call" target="_blank" rel="noreferrer">Book a free call</a></div></div></section>
    </main>
  );
}
