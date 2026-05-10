import { useState, useEffect, useCallback } from 'react';
import type { FearGreedData, FearGreedResponse } from '../types';

const API_BASE = 'https://api.alternative.me/fng/';

export function useFearGreedIndex() {
  const [data, setData] = useState<FearGreedData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await fetch(`${API_BASE}?limit=1`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json: FearGreedResponse = await res.json();
      if (json.metadata?.error) throw new Error(json.metadata.error);
      if (json.data && json.data.length > 0) {
        setData(json.data[0]);
      } else {
        throw new Error('No data available');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch data');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return { data, loading, error, refetch: fetchData };
}

export async function fetchHistory(limit: number = 30) {
  const res = await fetch(`${API_BASE}?limit=${limit}`);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const json: FearGreedResponse = await res.json();
  if (json.metadata?.error) throw new Error(json.metadata.error);
  return json.data;
}