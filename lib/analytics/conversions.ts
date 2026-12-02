import { track } from "@vercel/analytics";

/**
 * Conversion-Ereignisse für Vercel Web Analytics (cookielos, ohne Personendaten).
 * Namen bleiben stabil, damit Auswertungen über die Zeit vergleichbar sind.
 */
export type ConversionEvent =
    | "signup_click"
    | "login_click"
    | "demo_click"
    | "demo_booked"
    | "demo_request"
    | "lead_magnet_download"
    | "newsletter_signup"
    | "whatsapp_click"
    | "email_click"
    | "phone_click"
    | "website_scan_start"
    | "website_scan_done";

type ConversionProps = Record<string, string | number | boolean | null>;

/** Sendet ein Ereignis; Fehler im Tracking dürfen die Seite nie stören. */
export function trackConversion(name: ConversionEvent, props?: ConversionProps): void {
    if (typeof window === "undefined") return;
    try {
        track(name, props);
    } catch {
        // Tracking ist nie kritisch
    }
}
