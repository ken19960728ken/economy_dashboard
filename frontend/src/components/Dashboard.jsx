import DateRangeSelector from './DateRangeSelector';
import MacroSection from '../sections/MacroSection';
import MarketsSection from '../sections/MarketsSection';
import useDateRange from '../hooks/useDateRange';

export default function Dashboard() {
  const { start, end, setStart, setEnd, setPreset } = useDateRange();

  return (
    <div className="space-y-6">
      <DateRangeSelector
        start={start}
        end={end}
        onStartChange={setStart}
        onEndChange={setEnd}
        onPreset={setPreset}
      />
      <MacroSection start={start} end={end} />
      <MarketsSection start={start} end={end} />
    </div>
  );
}
