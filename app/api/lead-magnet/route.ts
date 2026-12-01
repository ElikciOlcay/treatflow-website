import { NextRequest, NextResponse } from 'next/server';
import { identifyLead, localeFromReferer } from '@/lib/lead-revisit/identify';
import { NO_SHOW_RECHNER_LEAD_SOURCE } from '@/lib/noShowRechner';
import { PREISRECHNER_LEAD_SOURCE } from '@/lib/preisrechner';
import {
    ensureLoopsContactProperties,
    formatViennaTimestamp,
    isValidEmail,
    LEAD_MAGNET_MAILING_LISTS,
    sendLoopsTransactional,
    upsertLoopsContact,
} from '@/lib/loops';
import { normalizePhone } from '@/lib/phone';

const NOTIFY_TRANSACTIONAL_ID = 'cmpwetiyf21im0jybyi331fig';
const NOTIFY_EMAIL = 'olcay.elikci@treatflow.io';

/** Lead-Quellen, bei denen die Telefonnummer freiwillig ist (Rechner statt PDF-Vorlage). */
const PHONE_OPTIONAL_SOURCES = new Set<string>([PREISRECHNER_LEAD_SOURCE, NO_SHOW_RECHNER_LEAD_SOURCE]);

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { email, studioName, phone, phoneCountry, leadSource, contactConsent } = body;

        if (contactConsent !== true) {
            return NextResponse.json(
                { error: 'Bitte stimme der Kontaktaufnahme zu, um den Download zu starten.' },
                { status: 400 }
            );
        }

        if (!email || typeof email !== 'string') {
            return NextResponse.json(
                { error: 'E-Mail-Adresse ist erforderlich.' },
                { status: 400 }
            );
        }

        if (!isValidEmail(email)) {
            return NextResponse.json(
                { error: 'Bitte gib eine gültige E-Mail-Adresse ein.' },
                { status: 400 }
            );
        }

        // Bei den Rechnern ist die Telefonnummer freiwillig; eine angegebene Nummer muss gültig sein.
        const phoneOptional = PHONE_OPTIONAL_SOURCES.has(leadSource);
        const phoneGiven = typeof phone === 'string' && phone.trim() !== '';
        const normalizedPhone = phoneGiven || !phoneOptional ? normalizePhone(phone, phoneCountry) : null;
        if (!normalizedPhone && (phoneGiven || !phoneOptional)) {
            return NextResponse.json(
                { error: 'Bitte gib eine gültige Telefonnummer ein.' },
                { status: 400 }
            );
        }

        const source = leadSource || 'Unbekannt';
        const studio = studioName?.trim() || 'Nicht angegeben';
        const timestamp = formatViennaTimestamp();
        const mailingListId = LEAD_MAGNET_MAILING_LISTS[source];

        const contactPayload: Record<string, unknown> = {
            email,
            source,
            studioName: studio,
            ...(normalizedPhone ? { phone: normalizedPhone } : {}),
            // Nachweis der Einwilligung (E-Mail + Telefon inkl. KI-Anruf), § 174 TKG / § 7 UWG
            contactConsentAt: new Date().toISOString(),
            userType: 'lead_magnet',
            subscribed: true,
        };

        if (mailingListId) {
            contactPayload.mailingLists = {
                [mailingListId]: true,
            };
        }

        await ensureLoopsContactProperties({ phone: 'string', contactConsentAt: 'date' });

        await Promise.all([
            upsertLoopsContact(contactPayload),
            sendLoopsTransactional(NOTIFY_TRANSACTIONAL_ID, NOTIFY_EMAIL, {
                email,
                studioName: studio,
                phone: normalizedPhone || 'Nicht angegeben',
                leadSource: source,
                timestamp,
                contactConsent: normalizedPhone ? 'Ja (E-Mail + Telefon/KI)' : 'Ja (E-Mail)',
            }),
        ]);

        const response = NextResponse.json({ success: true });
        // Wiedererkennung auf der Website (nur mit Marketing-Einwilligung im Cookie-Banner)
        await identifyLead(request, response, {
            source: 'download',
            email,
            studioName: studio,
            phone: normalizedPhone || undefined,
            detail: source,
            locale: localeFromReferer(request),
        });
        return response;
    } catch {
        return NextResponse.json(
            { error: 'Ein Fehler ist aufgetreten. Bitte versuche es erneut.' },
            { status: 500 }
        );
    }
}
