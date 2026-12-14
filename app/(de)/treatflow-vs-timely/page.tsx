import { ComparisonRoute, comparisonMetadata } from '@/app/components/comparison/ComparisonPage';
import { treatflowVsTimely as content } from '@/app/site/content/comparisons/treatflow-vs-timely';

export const metadata = comparisonMetadata(content);

/** Inhalt: app/site/content/comparisons/treatflow-vs-timely.ts, Aufbau: app/components/comparison/ComparisonPage.tsx */
export default function Page() {
    return <ComparisonRoute content={content} />;
}
