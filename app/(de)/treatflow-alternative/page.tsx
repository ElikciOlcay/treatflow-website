import { ComparisonRoute, comparisonMetadata } from '@/app/components/comparison/ComparisonPage';
import { treatflowAlternative as content } from '@/app/site/content/comparisons/treatflow-alternative';

export const metadata = comparisonMetadata(content);

/** Inhalt: app/site/content/comparisons/treatflow-alternative.ts, Aufbau: app/components/comparison/ComparisonPage.tsx */
export default function Page() {
    return <ComparisonRoute content={content} />;
}
