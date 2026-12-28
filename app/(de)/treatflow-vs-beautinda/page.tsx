import { ComparisonRoute, comparisonMetadata } from '@/app/components/comparison/ComparisonPage';
import { treatflowVsBeautinda as content } from '@/app/site/content/comparisons/treatflow-vs-beautinda';

export const metadata = comparisonMetadata(content);

/** Inhalt: app/site/content/comparisons/treatflow-vs-beautinda.ts, Aufbau: app/components/comparison/ComparisonPage.tsx */
export default function Page() {
    return <ComparisonRoute content={content} />;
}
