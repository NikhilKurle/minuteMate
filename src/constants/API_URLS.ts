// src/constants/API_URLS.ts
// ─────────────────────────────────────────────────────────
// MinuteMate API Endpoint Registry
// Usage: import API_URLS from '../constants/API_URLS';
//        then use API_URLS.auth.login
//
// BASE_URL guide:
//   Android emulator → http://10.0.2.2:7001/api
//   iOS simulator    → http://localhost:7001/api
//   Real device      → http://192.168.x.x:7001/api  ← your PC's LAN IP
// ─────────────────────────────────────────────────────────

export const BASE_URL = "https://api.minutemate.in/api";

export const getApiUrl = (endpoint: string) =>
  `${BASE_URL}${endpoint}`;

// ==========================================
// AUTH
// ==========================================

export const REGISTER = () => getApiUrl('/auth/register');
export const LOGIN = () => getApiUrl('/auth/login');

// ==========================================
// CATEGORIES
// ==========================================

export const GET_ALL_CATEGORIES = () =>
  getApiUrl('/servicecategories');

// ==========================================
// PROVIDERS
// ==========================================

export const REGISTER_PROVIDER = () =>
  getApiUrl('/providers/register');

export const GET_ALL_PROVIDERS = () =>
  getApiUrl('/providers');

export const TOGGLE_PROVIDER_ONLINE = () =>
  getApiUrl('/providers/toggle-online');

// ==========================================
// BOOKINGS
// ==========================================

export const CREATE_BOOKING = () =>
  getApiUrl('/bookings');

export const GET_BOOKING_BY_ID = (id: string) =>
  getApiUrl(`/bookings/${id}`);

export const GET_MY_BOOKINGS = () =>
  getApiUrl('/bookings/my');

export const UPDATE_BOOKING_STATUS = (id: string) =>
  getApiUrl(`/bookings/${id}/status`);

// ==========================================
// PAYMENTS
// ==========================================

export const CREATE_PAYMENT = () =>
  getApiUrl('/payments');

export const GET_PAYMENT_BY_BOOKING = (bookingId: string) =>
  getApiUrl(`/payments/${bookingId}`);

// ==========================================
// REVIEWS
// ==========================================

export const CREATE_REVIEW = () =>
  getApiUrl('/reviews');

export const GET_REVIEWS_BY_PROVIDER = (providerId: string) =>
  getApiUrl(`/reviews/${providerId}`);

// ==========================================
// SUBSCRIPTIONS
// ==========================================

export const GET_SUBSCRIPTION_PLANS = () =>
  getApiUrl('/subscriptions/plans');

export const SUBSCRIBE = () =>
  getApiUrl('/subscriptions/subscribe');

export const GET_MY_SUBSCRIPTIONS = () =>
  getApiUrl('/subscriptions/my');

export const CANCEL_SUBSCRIPTION = () =>
  getApiUrl('/subscriptions/cancel');

export const SEED_SUBSCRIPTION_PLANS = () =>
  getApiUrl('/subscriptions/seed-plans');

// ==========================================
// SEED
// ==========================================

export const SEED_DATA = () =>
  getApiUrl('/seed');
