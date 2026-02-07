import { useState, useEffect, useRef } from 'react';

export default function useIndicator(fetchFn, start, end) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const abortRef = useRef(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);

    fetchFn(start, end)
      .then((result) => {
        if (!cancelled) {
          setData(result);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err.message || 'Failed to fetch data');
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [fetchFn, start, end]);

  return { data, loading, error };
}
