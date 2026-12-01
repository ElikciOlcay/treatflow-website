import type { Metadata } from 'next';
import Navigation from '@/app/components/Navigation';
import Footer from '@/app/components/Footer';
import InvoicesPage from '@/app/site/pages/InvoicesPage';
import { buildHreflangAlternates, withDeOpenGraph } from '@/app/i18n/seo';
import { getInvoicesContent } from '@/app/site/content/invoices';

const { meta } = getInvoicesContent();

export const metadata: Metadata = withDeOpenGraph('invoices', {
    title: meta.title,
    description: meta.description,
    keywords: meta.keywords,
    alternates: {
        canonical: 'https://www.treatflow.io/rechnungen',
        ...buildHreflangAlternates('invoices'),
    },
    openGraph: meta.openGraph && {
        title: meta.openGraph.title,
        description: meta.openGraph.description,
        url: 'https://www.treatflow.io/rechnungen',
        images: [{ url: meta.openGraph.image.url, width: 1200, height: 630, alt: meta.openGraph.image.alt }],
    },
});

/** Deutsche Seite. Sektionen: app/site/pages/InvoicesPage.tsx, Texte: app/site/content/invoices/de.ts */
export default function Page() {
    return (
        <div className="min-h-screen bg-white">
            <Navigation />
            <InvoicesPage />
            <Footer />
        </div>
    );
}
