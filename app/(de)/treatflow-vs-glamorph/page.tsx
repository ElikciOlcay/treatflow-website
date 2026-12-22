import { ComparisonRoute, comparisonMetadata } from '@/app/components/comparison/ComparisonPage';
import { treatflowVsGlamorph as content } from '@/app/site/content/comparisons/treatflow-vs-glamorph';

export const metadata = comparisonMetadata(content);

/** Inhalt: app/site/content/comparisons/treatflow-vs-glamorph.ts, Aufbau: app/components/comparison/ComparisonPage.tsx */
export default function Page() {
    return <ComparisonRoute content={content} />;
}
