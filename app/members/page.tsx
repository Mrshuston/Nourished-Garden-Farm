import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { CustomerPortalButton } from "@/components/customer-portal-button";
import { programs } from "@/lib/programs";
import { DailyCheckIn } from "@/components/daily-check-in";
import { DailyInspiration } from "@/components/daily-inspiration";
import { HighProteinMeals } from "@/components/high-protein-meals";
import { ProteinTracker } from "@/components/protein-tracker";
import { isOwnerEmail } from "@/lib/client-garden";

const showMemberGarden = false;

export default async function MembersPage() {
  const { data: { user } } = await (await createClient()).auth.getUser();
  if (!user) redirect("/sign-in?next=/members");
  const access = Array.isArray(user.user_metadata.programs)
    ? user.user_metadata.programs.filter((value: unknown): value is string => typeof value === "string")
    : [];
  const owned = programs.filter((program) => access.includes(program.slug));
  const discover = programs.filter((program) => !access.includes(program.slug));

  return (
    <main>
      <section className="member-hero">
        <div>
          <p className="eyebrow">Your member garden</p>
          <h1>Welcome{user.user_metadata.full_name ? `, ${String(user.user_metadata.full_name).split(" ")[0]}` : ""}.</h1>
          <p>Your purchased programs and free resources live here. Return anytime and continue at your own pace.</p>
        </div>
        <div className="button-row">{showMemberGarden && <a className="button button-primary" href="https://app.cohere.live/membergarden">Join Member Garden</a>}<CustomerPortalButton /></div>
      </section>
      <DailyInspiration />
      {isOwnerEmail(user.email) && (
        <section className="owner-garden-card">
          <div><p className="eyebrow">Private business tools</p><h2>Nourished Client Garden</h2><p>Plan social posts, track interested families, manage follow-ups and watch your coaching revenue grow.</p></div>
          <Link className="button button-primary" href="/client-garden">Open client dashboard</Link>
        </section>
      )}
      <DailyCheckIn />
      <ProteinTracker />
      <HighProteinMeals />
      <details className="install-help"><summary>Install The Nourished Garden &amp; Farm on your phone</summary><p><strong>iPhone:</strong> Open this page in Safari, tap Share, then Add to Home Screen.</p><p><strong>Android:</strong> Open this page in Chrome, tap the menu, then Install app or Add to Home screen.</p><p>Sign in with the same email and password you use on the website to see your programs.</p></details>
      <section className="content-section">
        <h2>Your programs</h2>
        {owned.length ? (
          <div className="member-grid">
            {owned.map((program) => (
              <article className="member-card" key={program.slug}>
                <span className="access-pill">Access active</span>
                <h3>{program.title}</h3>
                <p>{program.outcome}</p>
                <ul>{program.lessons.map((lesson) => <li key={lesson}>{lesson}</li>)}</ul>
                {program.free ? (
                  <a className="button button-primary" href="/downloads/calmer-family-week.txt">Download guide</a>
                ) : (
                  <Link className="button button-primary" href={`/members/programs/${program.slug}`}>Open program</Link>
                )}
              </article>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <span>🌱</span>
            <h3>Your garden is ready to grow</h3>
            <p>Choose a program and it will appear here after checkout.</p>
            <Link className="button button-primary" href="/programs">Browse programs</Link>
          </div>
        )}
      </section>
      {discover.length > 0 && (
        <section className="discover-section">
          <h2>Explore more support</h2>
          <div className="mini-grid">
            {discover.map((program) => (
              <Link key={program.slug} href={`/programs/${program.slug}`}>
                <span>{program.eyebrow}</span>
                <strong>{program.title}</strong>
                <small>{program.price}</small>
              </Link>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
