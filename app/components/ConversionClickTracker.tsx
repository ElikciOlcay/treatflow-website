"use client";

import { useEffect } from "react";
import { trackConversion, type ConversionEvent } from "@/lib/analytics/conversions";

/** Ordnet ein Link-Ziel einem Conversion-Ereignis zu (oder keinem). */
function classify(href: string): ConversionEvent | null {
    const lower = href.toLowerCase();
    if (lower.startsWith("mailto:")) return "email_click";
    if (lower.startsWith("tel:")) return "phone_click";
    if (lower.startsWith("whatsapp:")) return "whatsapp_click";

    let url: URL;
    try {
        url = new URL(href, window.location.href);
    } catch {
        return null;
    }
    const host = url.hostname.toLowerCase();
    if (host === "wa.me" || host === "api.whatsapp.com") return "whatsapp_click";
    if (host === "meetings-eu1.hubspot.com") return "demo_click";
    if (host === "app.treatflow.io") {
        if (url.pathname.startsWith("/auth/register")) return "signup_click";
        if (url.pathname.startsWith("/auth/login")) return "login_click";
    }
    return null;
}

/** Wo auf der Seite der Link sitzt: eigene Kennung per data-cta, sonst Kopf, Fuß oder Inhalt. */
function placementOf(link: Element): string {
    const marked = link.closest("[data-cta]");
    if (marked) return marked.getAttribute("data-cta") || "content";
    if (link.closest("header, nav")) return "header";
    if (link.closest("footer")) return "footer";
    return "content";
}

/**
 * Zählt Klicks auf die wichtigen Ziele der Website (Registrierung, Demo-Termin, WhatsApp, Mail, Telefon)
 * an einer Stelle für alle Seiten und Sprachen, statt jeden Button einzeln zu verdrahten.
 */
export default function ConversionClickTracker() {
    useEffect(() => {
        const onClick = (event: MouseEvent) => {
            const target = event.target;
            if (!(target instanceof Element)) return;
            const link = target.closest("a[href]");
            if (!link) return;
            const name = classify(link.getAttribute("href") || "");
            if (!name) return;
            trackConversion(name, {
                placement: placementOf(link),
                label: (link.textContent || "").replace(/\s+/g, " ").trim().slice(0, 60),
            });
        };
        document.addEventListener("click", onClick, true);
        return () => document.removeEventListener("click", onClick, true);
    }, []);

    return null;
}
