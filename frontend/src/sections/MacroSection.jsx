import { fetchMacro } from '../api/indicators';
import useIndicator from '../hooks/useIndicator';
import IndicatorCard from '../components/IndicatorCard';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';

export default function MacroSection({ start, end }) {
  const { data, loading, error } = useIndicator(fetchMacro, start, end);

  return (
    <section>
      <h2 className="mb-4 text-lg font-bold text-gray-800">Macro Economic Indicators</h2>
      {loading && <LoadingSpinner />}
      {error && <ErrorMessage message={error} />}
      {!loading && !error && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {data.map((indicator, i) => (
            <IndicatorCard key={indicator.key} indicator={indicator} index={i} />
          ))}
        </div>
      )}
    </section>
  );
}
