import { ComparisonRoute, comparisonMetadata } from '@/app/components/comparison/ComparisonPage';
import { studiolutionAlternative as content } from '@/app/site/content/comparisons/studiolution-alternative';

export const metadata = comparisonMetadata(content);

/** Inhalt: app/site/content/comparisons/studiolution-alternative.ts, Aufbau: app/components/comparison/ComparisonPage.tsx */
export default function Page() {
    return <ComparisonRoute content={content} />;
}
