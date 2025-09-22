// src/hooks/useFetch.ts
import { useEffect, useState } from 'react';

interface FetchState<T> {
    data: T | null;
    loading: boolean;
    error: string | null;
}

export function useFetch<T = unknown>(url: string): FetchState<T> {
    const [data, setData] = useState<T | null>(null);
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!url) return;

        const controller = new AbortController();
        const signal = controller.signal;

        async function fetchData() {
            setLoading(true);
            setError(null);

            try {
                const response = await fetch(url, { signal });
                if (!response.ok) throw new Error(`HTTP error: ${response.status}`);
                const json: T = await response.json();
                setData(json);
            } catch (err: any) {
                if (err.name !== 'AbortError') {
                    setError(err.message || 'Unknown error');
                }
            } finally {
                setLoading(false);
            }
        }

        fetchData();

        return () => controller.abort(); // cleanup
    }, [url]);

    return { data, loading, error };
}
