"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { SignOutButton } from "@/components/sign-out-button";

const showMemberGarden = false;

export function SiteHeader() {
  const [signedIn, setSignedIn] = useState(false);
  useEffect(() => {
    const supabase = createClient();
    supabase.auth.getUser().then(({ data }) => setSignedIn(Boolean(data.user)));
    const { data } = supabase.auth.onAuthStateChange((_event, session) => setSignedIn(Boolean(session?.user)));
    return () => data.subscription.unsubscribe();
  }, []);
  return (
    <header className="site-header">
      <Link className="brand" href="/" aria-label="The Nourished Garden and Farm home">
        <Image
          className="brand-logo"
          src="/images/clothing-logo.png"
          alt="The Nourished Garden and Farm"
          width={160}
          height={133}
          priority
        />
      </Link>
      <nav aria-label="Main navigation">
        <Link href="/#about">About</Link>
        <Link href="/programs">Programs</Link>
        {showMemberGarden && <Link href="/members">Member Garden</Link>}
        <Link href="/program-finder">Find my program</Link>
        <Link href="/#coaching">Coaching</Link>
      </nav>
      <div className="header-actions">
        {!signedIn && <Link className="button button-ghost" href="/sign-in">Sign in</Link>}
        {signedIn && <><Link className="button button-ghost" href="/members">My programs</Link><SignOutButton /></>}
        <a className="button button-primary wellness-call-button" href="https://calendly.com/thenourishedgardens/calm-call" target="_blank" rel="noreferrer">Book Your Free Family Wellness Call</a>
      </div>
    </header>
  );
}
