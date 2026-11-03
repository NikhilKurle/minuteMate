// src/constants/API_URLS.ts
// ─────────────────────────────────────────────────────────
// MinuteMate API Endpoint Registry
//
// BASE_URL guide:
//   Android emulator → http://10.0.2.2:7205/api   (local API)
//   iOS simulator    → http://localhost:7205/api
//   Hosted           → https://api.minutemate.in/api
// ─────────────────────────────────────────────────────────

export const BASE_URL = 'https://api.minutemate.in/api';

export const getApiUrl = (endpoint: string) => `${BASE_URL}${endpoint}`;

// ==========================================
// AUTH
// ==========================================

export const REGISTER = () => getApiUrl('/Auth/register');
export const LOGIN = () => getApiUrl('/Auth/login');

// ==========================================
// SERVICE CATEGORIES
// ==========================================

export const GET_ALL_CATEGORIES = () =>
  getApiUrl('/ServiceCategories/GetAllServiceCategories');

export const GET_SERVICE_CATEGORY_TYPES = () =>
  getApiUrl('/ServiceCategories/GetServiceCategoryTypes');

export const GET_SERVICE_CATEGORY_BY_ID = (id: string) =>
  getApiUrl(`/ServiceCategories/GetServiceCategoryById/${id}`);

// ==========================================
// WORKERS
// ==========================================

export const REGISTER_WORKER = () =>
  getApiUrl('/Workers/RegisterWorker');

export const GET_ALL_WORKERS = () =>
  getApiUrl('/Workers/GetAllWorkers');

export const GET_WORKER_BY_ID = (id: string) =>
  getApiUrl(`/Workers/GetWorkerById/${id}`);

export const UPDATE_WORKER_SERVICES = () =>
  getApiUrl('/Workers/UpdateWorkerServices');

// ==========================================
// PROVIDERS (older endpoints, still in use)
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
  getApiUrl('/Seed/SeedServiceCategories');