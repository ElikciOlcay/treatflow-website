import { ComparisonRoute, comparisonMetadata } from '@/app/components/comparison/ComparisonPage';
import { treatflowVsShore as content } from '@/app/site/content/comparisons/treatflow-vs-shore';

export const metadata = comparisonMetadata(content);

/** Inhalt: app/site/content/comparisons/treatflow-vs-shore.ts, Aufbau: app/components/comparison/ComparisonPage.tsx */
export default function Page() {
    return <ComparisonRoute content={content} />;
}
