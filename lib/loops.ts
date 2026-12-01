const LOOPS_API_BASE = 'https://app.loops.so/api/v1';

/** Gemeinsame Loops-Liste für Lead-Magnet-Nurturing (Hygieneplan + Anamnese) */
export const LEAD_MAGNET_MAILING_LIST_ID = 'cmq7r8nvt5uiy0jxi1atv03zb';

export const LEAD_MAGNET_MAILING_LISTS: Record<string, string> = {
    'Hygieneplan Kosmetikstudio PDF': LEAD_MAGNET_MAILING_LIST_ID,
    'Anamnesebogen Kosmetik PDF': LEAD_MAGNET_MAILING_LIST_ID,
    'NiSV-Checkliste Kosmetikstudio PDF': LEAD_MAGNET_MAILING_LIST_ID,
    'Kundenkartei Vorlage Kosmetikstudio PDF': LEAD_MAGNET_MAILING_LIST_ID,
    'No-Show-Playbook Kosmetikstudio PDF': LEAD_MAGNET_MAILING_LIST_ID,
    'Preisliste Vorlage Kosmetikstudio PDF': LEAD_MAGNET_MAILING_LIST_ID,
    'Preisrechner Kosmetikstudio': LEAD_MAGNET_MAILING_LIST_ID,
    'No-Show-Rechner Kosmetikstudio': LEAD_MAGNET_MAILING_LIST_ID,
};

export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isValidEmail(email: string) {
    return EMAIL_REGEX.test(email);
}

export function formatViennaTimestamp(date = new Date()) {
    return (
        date.toLocaleString('de-DE', {
            timeZone: 'Europe/Vienna',
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
        }) + ' Uhr'
    );
}

type LoopsPropertyType = 'string' | 'number' | 'boolean' | 'date';

let ensuredProperties: Promise<void> | null = null;

/**
 * Loops akzeptiert eigene Kontakt-Properties nur, wenn sie im Account existieren.
 * Legt fehlende Properties einmal pro Server-Instanz an.
 */
export function ensureLoopsContactProperties(properties: Record<string, LoopsPropertyType>) {
    if (ensuredProperties) return ensuredProperties;

    ensuredProperties = (async () => {
        const apiKey = process.env.LOOPS_API_KEY;
        if (!apiKey) {
            throw new Error('LOOPS_API_KEY nicht konfiguriert');
        }
        const headers = {
            Authorization: `Bearer ${apiKey}`,
            'Content-Type': 'application/json',
        };

        const listRes = await fetch(`${LOOPS_API_BASE}/contacts/properties?list=custom`, { headers });
        if (!listRes.ok) {
            throw new Error(`Loops Properties API Error: ${listRes.status} ${await listRes.text()}`);
        }
        const existing = (await listRes.json()) as Array<{ key: string }>;
        const existingKeys = new Set(existing.map((p) => p.key));

        for (const [name, type] of Object.entries(properties)) {
            if (existingKeys.has(name)) continue;
            const createRes = await fetch(`${LOOPS_API_BASE}/contacts/properties`, {
                method: 'POST',
                headers,
                body: JSON.stringify({ name, type }),
            });
            if (!createRes.ok) {
                throw new Error(`Loops Property "${name}" konnte nicht angelegt werden: ${createRes.status} ${await createRes.text()}`);
            }
        }
    })().catch((error) => {
        ensuredProperties = null; // beim nächsten Request erneut versuchen
        throw error;
    });

    return ensuredProperties;
}

export async function upsertLoopsContact(payload: Record<string, unknown>) {
    const apiKey = process.env.LOOPS_API_KEY;
    if (!apiKey) {
        throw new Error('LOOPS_API_KEY nicht konfiguriert');
    }

    const response = await fetch(`${LOOPS_API_BASE}/contacts/update`, {
        method: 'PUT',
        headers: {
            Authorization: `Bearer ${apiKey}`,
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
    });

    if (!response.ok) {
        const error = await response.text();
        throw new Error(`Loops Contact API Error: ${response.status} ${error}`);
    }

    return response.json().catch(() => ({ success: true }));
}

export async function sendLoopsTransactional(
    transactionalId: string,
    email: string,
    dataVariables: Record<string, string>
) {
    const apiKey = process.env.LOOPS_API_KEY;
    if (!apiKey) {
        throw new Error('LOOPS_API_KEY nicht konfiguriert');
    }

    const response = await fetch(`${LOOPS_API_BASE}/transactional`, {
        method: 'POST',
        headers: {
            Authorization: `Bearer ${apiKey}`,
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            transactionalId,
            email,
            dataVariables,
        }),
    });

    if (!response.ok) {
        const error = await response.text();
        throw new Error(`Loops Transactional API Error: ${response.status} ${error}`);
    }

    const text = await response.text();
    if (!text.trim()) {
        return { success: true };
    }
    try {
        return JSON.parse(text);
    } catch {
        return { success: true };
    }
}
