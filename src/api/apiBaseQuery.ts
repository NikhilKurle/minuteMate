
import { BaseQueryFn } from '@reduxjs/toolkit/query';
import { AxiosError, AxiosRequestConfig } from 'axios';
import axiosInstance from './axiosInstance';

// ==========================================
// AXIOS BASE QUERY TYPES
// ==========================================

interface AxiosBaseQueryArgs {
  url: string;
  method: NonNullable<AxiosRequestConfig['method']>;
  data?: AxiosRequestConfig['data'];
  params?: AxiosRequestConfig['params'];
  headers?: AxiosRequestConfig['headers'];
}

interface AxiosBaseQueryError {
  status: number | string;
  data: unknown;
}

// ==========================================
// AXIOS BASE QUERY
// ==========================================

const axiosBaseQuery =
  (): BaseQueryFn<
    AxiosBaseQueryArgs,
    unknown,
    AxiosBaseQueryError
  > =>
  async ({ url, method, data, params, headers }) => {
    try {
      const response = await axiosInstance({
        url,
        method,
        data,
        params,
        headers,
      });

      return {
        data: response.data,
      };

    } catch (error) {
      const err = error as AxiosError;

      return {
        error: {
          status: err.response?.status ?? 'FETCH_ERROR',
          data: err.response?.data ?? err.message,
        },
      };
    }
  };

export default axiosBaseQuery;
