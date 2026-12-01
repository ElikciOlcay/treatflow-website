import type { Metadata } from 'next';
import Navigation from '@/app/components/Navigation';
import Footer from '@/app/components/Footer';
import StatisticsPage from '@/app/site/pages/StatisticsPage';
import { buildHreflangAlternates, withDeOpenGraph } from '@/app/i18n/seo';
import { getStatisticsContent } from '@/app/site/content/statistics';

const { meta } = getStatisticsContent('de');

export const metadata: Metadata = withDeOpenGraph('statistics', {
    title: meta.title,
    description: meta.description,
    keywords: meta.keywords,
    alternates: {
        canonical: 'https://www.treatflow.io/statistiken',
        ...buildHreflangAlternates('statistics'),
    },
    openGraph: meta.openGraph && {
        title: meta.openGraph.title,
        description: meta.openGraph.description,
        url: 'https://www.treatflow.io/statistiken',
        images: [{ url: meta.openGraph.image.url, width: 1200, height: 630, alt: meta.openGraph.image.alt }],
    },
});

/** Deutsche Seite. Sektionen: app/site/pages/StatisticsPage.tsx, Texte: app/site/content/statistics/de.ts */
export default function Page() {
    return (
        <div className="min-h-screen bg-white">
            <Navigation />
            <StatisticsPage market="de" />
            <Footer />
        </div>
    );
}
