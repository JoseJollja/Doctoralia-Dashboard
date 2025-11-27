import { ApiResponse } from '@/interfaces/api.interface';
import { useCallback, useEffect, useState } from 'react';

interface QueryProps<T> {
  dependencies?: unknown[];
  queryFn: () => Promise<ApiResponse<T>>;
}

export function useQuery<T>({ queryFn, dependencies }: QueryProps<T>) {
  const [fetch, setFetch] = useState<{
    isLoading: boolean;
    data?: ApiResponse<T>;
    isError: boolean;
    error: string;
  }>({ isError: false, isLoading: true, error: '' });

  const fetchData = useCallback(async () => {
    try {
      setFetch({
        isLoading: true,
        isError: false,
        error: '',
        data: undefined,
      });
      const data = await queryFn();
      setFetch({ isLoading: false, data, isError: false, error: '' });
    } catch (error: unknown) {
      setFetch({ isLoading: false, isError: true, error: String(error) });
    } finally {
      setFetch((prev) => ({ ...prev, isLoading: false }));
    }
  }, [queryFn]);

  useEffect(() => {
    fetchData();
  }, [...(dependencies || [])]);

  return {
    ...fetch,
    refetch: fetchData,
  };
}
