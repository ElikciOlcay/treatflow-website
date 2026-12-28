import { ComparisonRoute, comparisonMetadata } from '@/app/components/comparison/ComparisonPage';
import { shoreAlternative as content } from '@/app/site/content/comparisons/shore-alternative';

export const metadata = comparisonMetadata(content);

/** Inhalt: app/site/content/comparisons/shore-alternative.ts, Aufbau: app/components/comparison/ComparisonPage.tsx */
export default function Page() {
    return <ComparisonRoute content={content} />;
}
