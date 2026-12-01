"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { hasCookiebotMarketingConsent, onCookiebotVisibilityChange } from "@/lib/cookiebot";
import { resolveVisitPage } from "@/lib/lead-revisit/pages";

/**
 * Meldet Aufrufe von Preisen, Kasse und Funktionen an /api/visit, damit
 * registrierte Studios wiedererkannt werden. Nur mit Marketing-Einwilligung
 * im Cookie-Banner; ohne Einwilligung gibt es keinen Aufruf.
 */
export default function LeadRevisitPing() {
  const pathname = usePathname();
  const sentFor = useRef<string | null>(null);

  useEffect(() => {
    const page = resolveVisitPage(pathname);
    if (!page) return;

    const send = () => {
      if (sentFor.current === page.path || !hasCookiebotMarketingConsent()) return;
      sentFor.current = page.path;
      fetch("/api/visit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ path: page.path }),
        keepalive: true,
      }).catch(() => undefined);
    };

    send();
    return onCookiebotVisibilityChange(send);
  }, [pathname]);

  return null;
}
