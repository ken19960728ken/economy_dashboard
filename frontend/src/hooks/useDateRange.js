import { useState, useCallback } from 'react';

function formatDate(date) {
  return date.toISOString().split('T')[0];
}

function yearsAgo(n) {
  const d = new Date();
  d.setFullYear(d.getFullYear() - n);
  return formatDate(d);
}

export default function useDateRange() {
  const [start, setStart] = useState(() => yearsAgo(5));
  const [end, setEnd] = useState(() => formatDate(new Date()));

  const setPreset = useCallback((years) => {
    setStart(yearsAgo(years));
    setEnd(formatDate(new Date()));
  }, []);

  return { start, end, setStart, setEnd, setPreset };
}
