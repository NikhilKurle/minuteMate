// src/api/axiosInstance.ts

import axios, { AxiosResponse, AxiosError, InternalAxiosRequestConfig } from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { BASE_URL } from '../constants/API_URLS';

// ─────────────────────────────────────────────
// Axios Instance
// ─────────────────────────────────────────────
const axiosInstance = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// ─────────────────────────────────────────────
// Helpers
// ─────────────────────────────────────────────
const isDev = __DEV__;

const logRequest = (config: InternalAxiosRequestConfig): void => {
  if (!isDev) return;
  console.log(`│Request  ${config.method?.toUpperCase()} ${config.baseURL}${config.url}`);
  if (config.params)  console.log('│ PARAMS  :', JSON.stringify(config.params,  null, 2));
  if (config.data)    console.log('│ BODY    :', JSON.stringify(config.data,    null, 2));
  console.log('└──────────────────────────────────────────\n');
};

const logResponse = (response: AxiosResponse): void => {
  if (!isDev) return;
  console.log('\n┌─────────────── ✅ RESPONSE ──────────────');
  console.log(`│ ${response.status} ${response.config.method?.toUpperCase()} ${response.config.baseURL}${response.config.url}`);
  console.log('│ DATA    :', JSON.stringify(response.data, null, 2));
  console.log('└──────────────────────────────────────────\n');
};

const logError = (error: AxiosError): void => {
  if (!isDev) return;
  console.log('\n┌─────────────── ❌ ERROR ─────────────────');
  console.log(`│ ${error.config?.method?.toUpperCase()} ${error.config?.baseURL}${error.config?.url}`);
  console.log('│ STATUS  :', error.response?.status ?? 'Network Error');
  console.log('│ MESSAGE :', error.message);
  if (error.response?.data) console.log('│ DATA    :', JSON.stringify(error.response.data, null, 2));
  console.log('└──────────────────────────────────────────\n');
};

// ─────────────────────────────────────────────
// Request Interceptor
// Attaches JWT token to every outgoing request
// ─────────────────────────────────────────────
axiosInstance.interceptors.request.use(
  async (config: InternalAxiosRequestConfig) => {
    try {
      const token = await AsyncStorage.getItem('token');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    } catch (e) {
      console.warn('[axiosInstance] Failed to read token from AsyncStorage:', e);
    }

    logRequest(config);
    return config;
  },
  (error: AxiosError) => {
    logError(error);
    return Promise.reject(error);
  }
);

// ─────────────────────────────────────────────
// Response Interceptor
// Handles global errors (401, 500, network etc.)
// ─────────────────────────────────────────────
axiosInstance.interceptors.response.use(
  (response: AxiosResponse) => {
    logResponse(response);
    return response;
  },
  async (error: AxiosError) => {
    logError(error);

    // Token expired or unauthorized → clear session
    if (error.response?.status === 401) {
      try {
        await AsyncStorage.multiRemove(['token', 'userId', 'role']);
        console.warn('[axiosInstance] Session cleared due to 401 Unauthorized.');
      } catch (e) {
        console.warn('[axiosInstance] Failed to clear session:', e);
      }
    }

    // Network error (no response from server)
    if (!error.response) {
      console.warn('[axiosInstance] Network error — server unreachable.');
    }

    return Promise.reject(error);
  }
);

export default axiosInstance;