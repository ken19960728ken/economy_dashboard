import client from './client';

export async function fetchMacro(start, end) {
  const params = {};
  if (start) params.start = start;
  if (end) params.end = end;
  const { data } = await client.get('/macro/', { params });
  return data.indicators;
}

export async function fetchMarkets(start, end) {
  const params = {};
  if (start) params.start = start;
  if (end) params.end = end;
  const { data } = await client.get('/markets/', { params });
  return data.indicators;
}
