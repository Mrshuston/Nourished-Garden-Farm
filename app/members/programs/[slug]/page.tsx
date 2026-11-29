import { notFound, redirect } from "next/navigation";
import { getProgram } from "@/lib/programs";
import { createClient } from "@/lib/supabase/server";

export default async function MemberProgramPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const program = getProgram(slug);
  if (!program) notFound();

  const { data: { user } } = await (await createClient()).auth.getUser();
  if (!user) redirect(`/sign-in?next=/members/programs/${slug}`);
  const access = Array.isArray(user.user_metadata.programs) ? user.user_metadata.programs : [];
  if (!access.includes(slug)) redirect(`/programs/${slug}`);

  return <main><section className="lesson-page"><p className="eyebrow">Member program</p><h1>{program.title}</h1><p className="hero-lede">{program.outcome}</p><div className="lesson-list">{program.lessons.map((lesson, index) => <article key={lesson}><span>{String(index + 1).padStart(2, "0")}</span><div><h2>{lesson}</h2><p>Contact the team through your existing booking link to discuss access and next steps.</p></div></article>)}</div><p className="fine-print">Health coaching is educational and does not provide medical advice, diagnosis, or treatment. It does not replace care from a qualified healthcare or mental-health professional. Individual experiences and results vary.</p></section></main>;
}
