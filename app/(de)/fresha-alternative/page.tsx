import { ComparisonRoute, comparisonMetadata } from '@/app/components/comparison/ComparisonPage';
import { freshaAlternative as content } from '@/app/site/content/comparisons/fresha-alternative';

export const metadata = comparisonMetadata(content);

/** Inhalt: app/site/content/comparisons/fresha-alternative.ts, Aufbau: app/components/comparison/ComparisonPage.tsx */
export default function Page() {
    return <ComparisonRoute content={content} />;
}
