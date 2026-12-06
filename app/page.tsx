import Image from "next/image";
import Link from "next/link";
import "./home.css";

const showMemberGarden = false;

export default function HomePage() {
  return (
    <main className="new-home">
      <section className="new-hero"><div className="home-wrap">
        <p className="eyebrow">Mom to mom help for neurodivergent kids to ease the pressure</p>
        <h1>You know your child best. You don&apos;t have to carry it all alone.</h1>
        <p className="new-lede">Practical, compassionate coaching for moms navigating ADHD, autism, anxiety, and the everyday overwhelm that can come with family life.</p>
        <p className="new-lede">Together, we&apos;ll find small, doable ways to bring more steadiness to your routines—without asking you to become a different kind of mom.</p>
        <div className="button-row"><Link className="button button-gold" href="/program-finder">Find your next step</Link><Link className="button button-secondary" href="/programs/calmer-family-week">Get the free family-week guide</Link></div>
        <div className="hero-call"><a className="button button-primary" href="https://calendly.com/thenourishedgardens/calm-call" target="_blank" rel="noreferrer">Book Your Free Family Wellness Call</a><p>A gentle conversation. No pressure to have it all figured out.</p></div>
        <p className="trust-line">🌿 Small habits · Strong roots · Healthier lives</p>
      </div></section>

      <section className="family-support-section"><div className="home-wrap">
        <h2>When your family&apos;s needs don&apos;t fit a tidy checklist, support should fit your family.</h2>
        <p className="new-lede">You may be juggling school emails, appointments, big feelings, food battles, and the invisible work of holding everyone together. You don&apos;t need another perfect routine to keep up with. You deserve practical support that starts with what is already hard—and what might actually help.</p>
        <div className="home-support-grid">
          <article className="home-support-card"><span className="home-card-number">01</span><h3>Less judgment</h3><p>Your child isn&apos;t a problem to solve, and neither are you. We make room for the whole person and the whole family.</p></article>
          <article className="home-support-card"><span className="home-card-number">02</span><h3>Smaller steps</h3><p>We turn big, exhausting goals into gentle next steps you can try in the middle of a normal week.</p></article>
          <article className="home-support-card"><span className="home-card-number">03</span><h3>More room to breathe</h3><p>The aim isn&apos;t a flawless home. It&apos;s a little more support, connection, and calm where your family needs it.</p></article>
        </div>
      </div></section>

      <section id="programs" className="program-ladder-section"><div className="home-wrap">
        <p className="eyebrow">FIND SUPPORT THAT MEETS YOU HERE</p><h2>Three ways to grow at your own pace.</h2>
        <p className="new-lede">Start with a conversation, explore private coaching, or make space for your own ADHD support. There&apos;s no one right way to begin.</p>
        <div className="program-ladder">
          <article className="ladder-step ladder-private"><div><p className="eyebrow">1 · Personal Support</p><h3>Rooted &amp; Regulated Private Coaching</h3><p>Private 12-week coaching for moms of neurodivergent kids. Six 30-minute sessions, every other week, to build routines and home systems that fit the way your family works.</p></div><strong className="ladder-price">$1,497</strong><Link className="ladder-link" href="/programs/rooted-regulated-private">Explore private coaching →</Link><a className="button button-primary" href="https://app.cohere.live/rootedregulatedprivatecoaching">Enroll in Rooted &amp; Regulated</a></article>
          <article className="ladder-step ladder-free"><div><p className="eyebrow">2 · Start</p><h3>5 Simple Changes for a Calmer Family Week</h3><p>A free seven-day guide with approachable ideas for calmer family routines.</p></div><strong className="ladder-price">Free</strong><Link className="ladder-link" href="/programs/calmer-family-week">Get the guide →</Link></article>
          <article className="ladder-step ladder-group"><div><p className="eyebrow">3 · Grow Together</p><h3>Focused &amp; Flourishing</h3><p>Eight-week live group coaching for adults with ADHD. Tuesdays, 5–6 PM Eastern, starting January 5, 2027.</p></div><strong className="ladder-price">$597</strong><Link className="ladder-link" href="/programs/focused-flourishing">Explore group coaching →</Link><a className="button button-primary" href="https://app.cohere.live/focusedflourishing">Join Focused &amp; Flourishing</a></article>
          {showMemberGarden && <article className="ladder-step ladder-membership"><div><p className="eyebrow">4 · Stay Connected</p><h3>Member Garden</h3><p>An ongoing membership community for steady encouragement and support.</p></div><strong className="ladder-price">$27/month</strong><Link className="ladder-link" href="/members">Explore Member Garden →</Link><a className="button button-primary" href="https://app.cohere.live/membergarden">Join Member Garden</a></article>}
        </div>
      </div></section>

      <section className="wellness-home-section"><div className="home-wrap">
        <p className="eyebrow">NOURISHING THE BODY FROM THE SOIL TO THE SOUL</p>
        <h2>Wellness isn&apos;t one more thing to get right.</h2>
        <p className="new-lede">When life feels like a lot, advice can feel like another list of things you should be doing. Our approach is gentler and more grounded: notice what your family needs, choose one manageable change, and give it room to take root.</p>
        <div className="home-support-grid wellness-grid">
          <article className="home-support-card"><h3>Everyday nourishment</h3><p>Explore food, rest, and movement in ways that work for your household, energy, and season of life.</p></article>
          <article className="home-support-card"><h3>Family rhythms</h3><p>Shape routines and home systems to support transitions, organization, and the moments that feel hardest.</p></article>
          <article className="home-support-card"><h3>Garden-grown skills</h3><p>Reconnect with simple, hands-on ways to care for yourself and your family, one small practice at a time.</p></article>
          <article className="home-support-card"><h3>Room for your real life</h3><p>No rigid plans or pressure to be perfect—just compassionate coaching and steps you can adapt as you go.</p></article>
        </div>
      </div></section>

      <section id="about" className="about-home-section"><div className="home-wrap about-home-grid">
        <Image className="about-photo" src="/images/kassandra.jpg" alt="Kassandra Huston smiling in front of her garden and red barn in Maine" width={900} height={1200} sizes="(max-width: 404px) calc(100vw - 44px), 360px" /><div><p className="eyebrow">Why this work matters</p><h2>Nourishing the body from the soil to the soul.</h2><p>When my son was 2, I started noticing the little things: hand-flapping when he was excited, not turning when I called his name. Even after 11 years in medicine, I felt lost as a mom. I built The Nourished Garden &amp; Farm to be the support I wish I&apos;d had: gentle, practical, and right beside you.</p><p>Kassandra created The Nourished Garden &amp; Farm after 11 years in the medical field and her own experience searching for realistic ways to support her family.</p><p>Her approach turns overwhelming wellness goals into manageable habits involving food, rest, movement, family routines, organization, and practical garden-grown skills. Coaching is compassionate, educational, and designed to work alongside—not replace—licensed healthcare.</p></div>
      </div></section>

      <section id="faq" className="faq-section"><div className="home-wrap">
        <p className="eyebrow">Common questions</p><h2>Before you begin</h2>
        <div className="faq-list"><details><summary>Is this medical advice?</summary><p>No. These programs provide educational health coaching, not medical advice, diagnosis, or treatment. Individual experiences and results vary.</p></details><details><summary>Will coaching replace my doctor or therapist?</summary><p>No. Coaching is designed to complement appropriate medical and mental-health care. Continue following your care team&apos;s guidance and consult them before making health-related changes.</p></details><details><summary>How do live group calls work?</summary><p>Call dates and times are shared before enrollment. Participants receive live coaching, practical weekly steps, and information about any available replay.</p></details><details><summary>Which program should I choose?</summary><p>Take the two-minute Program Finder Quiz, or book a free wellness call and we can talk through your goals.</p></details></div>
      </div></section>

      <section className="new-final-cta"><div className="home-wrap"><h2>Ready for a calmer week?</h2><p>Begin with the free guide, or talk with Kassandra about what fits you or your family.</p><div className="button-row centered-buttons"><Link className="button button-gold" href="/programs/calmer-family-week">Get the free guide</Link><a className="button button-light-outline" href="https://calendly.com/thenourishedgardens/calm-call" target="_blank" rel="noreferrer">Book a free call</a></div></div></section>
    </main>
  );
}
