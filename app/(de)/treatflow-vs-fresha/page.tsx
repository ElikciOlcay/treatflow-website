import { ComparisonRoute, comparisonMetadata } from '@/app/components/comparison/ComparisonPage';
import { treatflowVsFresha as content } from '@/app/site/content/comparisons/treatflow-vs-fresha';

export const metadata = comparisonMetadata(content);

/** Inhalt: app/site/content/comparisons/treatflow-vs-fresha.ts, Aufbau: app/components/comparison/ComparisonPage.tsx */
export default function Page() {
    return <ComparisonRoute content={content} />;
}
