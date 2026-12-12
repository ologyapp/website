"use client";

// OLG-518. The one way in from the site. Same address and same words
// wherever it appears. On the server and at first paint it is the plain
// address, then the referral code and campaign tags are added (see
// lib/joinHref.ts), so the link works with scripts off too.

import { useEffect, useState } from "react";
import Cookies from "js-cookie";
import { JOIN_LABEL, JOIN_URL } from "@/lib/site";
import { joinHref } from "@/lib/joinHref";

export default function JoinLink({
  className,
  onClick,
  children,
}: {
  className?: string;
  onClick?: () => void;
  children?: React.ReactNode;
}) {
  const [href, setHref] = useState(JOIN_URL);

  useEffect(() => {
    const build = () => setHref(joinHref((name) => Cookies.get(name), window.location.search));
    build();
    // The cookies are written by an effect on the home page. Build once
    // more after it has run.
    const id = window.setTimeout(build, 0);
    return () => window.clearTimeout(id);
  }, []);

  return (
    <a href={href} className={className} onClick={onClick} data-join-link>
      {children ?? JOIN_LABEL}
    </a>
  );
}
