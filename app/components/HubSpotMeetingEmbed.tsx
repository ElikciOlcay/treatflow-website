'use client';

import { useEffect, useRef, useState } from 'react';
import { withAiSearchUtm } from '@/app/components/AiSearchTrafficCapture';
import { applyStoredAttributionToUrl } from '@/lib/analytics/adsAttribution';
import { DEMO_BOOKING_URL } from '@/app/i18n/market-access';
import { trackConversion } from '@/lib/analytics/conversions';

const HUBSPOT_ORIGIN = 'https://meetings-eu1.hubspot.com';

type Props = {
    /** Kennung der Seite für die Auswertung, z. B. "kosmetikstudio-software-oesterreich". */
    landingPage: string;
    title?: string;
    className?: string;
};

function readCookie(name: string): string | null {
    const match = document.cookie.split('; ').find((row) => row.startsWith(`${name}=`));
    return match ? match.slice(name.length + 1) : null;
}

/**
 * Baut die Adresse des eingebetteten Kalenders so, wie es das HubSpot-Einbettungsskript tut
 * (embed, parentHubspotUtk, parentPageUrl, Parameter der Seite), und ergänzt die gespeicherte
 * Herkunft (Anzeigen-Klick, UTM, KI-Suche). So bleibt die Quelle der Anfrage bei der Buchung erhalten.
 */
function buildEmbedUrl(): string {
    const url = new URL(applyStoredAttributionToUrl(withAiSearchUtm(DEMO_BOOKING_URL)));
    url.searchParams.set('embed', 'true');

    new URLSearchParams(window.location.search).forEach((value, key) => {
        if (!url.searchParams.has(key)) url.searchParams.set(key, value);
    });

    const utk = readCookie('hubspotutk');
    if (utk) url.searchParams.set('parentHubspotUtk', utk);
    url.searchParams.set('parentPageUrl', `${window.location.origin}${window.location.pathname}`);

    return url.toString();
}

/** HubSpot-Terminkalender direkt auf der Seite (statt Link in neuem Tab). */
export default function HubSpotMeetingEmbed({
    landingPage,
    title = 'Demo-Termin buchen',
    className = '',
}: Props) {
    const frameRef = useRef<HTMLIFrameElement>(null);
    const [src, setSrc] = useState<string | null>(null);
    const [height, setHeight] = useState(756);

    useEffect(() => {
        setSrc(buildEmbedUrl());

        const onMessage = (event: MessageEvent) => {
            if (event.origin !== HUBSPOT_ORIGIN) return;
            if (event.source !== frameRef.current?.contentWindow) return;
            const data = event.data as { height?: unknown; meetingBookSucceeded?: unknown } | null;
            if (!data || typeof data !== 'object') return;

            if (typeof data.height === 'number' && data.height > 0) {
                setHeight(Math.ceil(data.height));
            }
            if (data.meetingBookSucceeded) {
                const w = window as Window & { dataLayer?: Record<string, unknown>[] };
                w.dataLayer = w.dataLayer || [];
                w.dataLayer.push({ event: 'demo_meeting_booked', landing_page: landingPage });
                trackConversion('demo_booked', { source: landingPage });
            }
        };

        window.addEventListener('message', onMessage);
        return () => window.removeEventListener('message', onMessage);
    }, [landingPage]);

    return (
        <div className={`overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm ${className}`}>
            {src ? (
                <iframe
                    ref={frameRef}
                    src={src}
                    title={title}
                    loading="lazy"
                    className="block w-full"
                    style={{ minWidth: 312, minHeight: 615, height, border: 'none' }}
                />
            ) : (
                <div style={{ height }} aria-hidden="true" />
            )}
        </div>
    );
}
