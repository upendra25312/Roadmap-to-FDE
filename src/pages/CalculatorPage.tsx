import { CostCalculator } from '../components/interactive/CostCalculator';
import { ExamplesToggle } from '../components/ui/ExamplesToggle';
import { PageHeader } from '../components/ui/Primitives';
import { useApp } from '../context/app';
import { useItemFocus } from '../hooks/useItemFocus';

export default function CalculatorPage() {
  const azure = useApp().state.stackLens === 'azure';
  useItemFocus();
  return (
    <div className="space-y-6">
      <PageHeader title="Cost-per-task calculator" lead="The starting values are samples, not quotes. Enter your own volumes and current prices." />
      <ExamplesToggle />
      <CostCalculator showFinopsLink={azure} />
    </div>
  );
}
