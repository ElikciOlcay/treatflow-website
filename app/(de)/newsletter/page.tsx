import type { Metadata } from 'next';
import Navigation from '@/app/components/Navigation';
import Footer from '@/app/components/Footer';
import NewsletterPage from '@/app/site/pages/NewsletterPage';
import { buildHreflangAlternates, withDeOpenGraph } from '@/app/i18n/seo';
import { getNewsletterContent } from '@/app/site/content/newsletter';

const { meta } = getNewsletterContent('de');

export const metadata: Metadata = withDeOpenGraph('newsletter', {
    title: meta.title,
    description: meta.description,
    keywords: meta.keywords,
    alternates: {
        canonical: 'https://www.treatflow.io/newsletter',
        ...buildHreflangAlternates('newsletter'),
    },
    openGraph: meta.openGraph && {
        title: meta.openGraph.title,
        description: meta.openGraph.description,
        url: 'https://www.treatflow.io/newsletter',
        images: [{ url: meta.openGraph.image.url, width: 1200, height: 630, alt: meta.openGraph.image.alt }],
    },
});

/** Deutsche Seite. Sektionen: app/site/pages/NewsletterPage.tsx, Texte: app/site/content/newsletter/de.ts */
export default function Page() {
    return (
        <div className="min-h-screen bg-white">
            <Navigation />
            <NewsletterPage market="de" />
            <Footer />
        </div>
    );
}
