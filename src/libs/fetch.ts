import { ApiResponse } from '@/interfaces/api.interface';
import { AxiosRequestConfig } from 'axios';
import axios from './axios';

export async function fetcher<T>(
  path: string,
  config?: AxiosRequestConfig<unknown> | undefined,
): Promise<ApiResponse<T> | null> {
  try {
    const res = await axios.get(`${path}`, config);
    return res.data;
  } catch {
    return null;
  }
}
