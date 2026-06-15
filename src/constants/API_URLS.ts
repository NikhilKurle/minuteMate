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

const API_URLS = {
  // ── Auth
  auth: {
    register:   '/auth/register',
    login:      '/auth/login',
  },

  // ── Service Categories
  categories: {
    getAll:     '/servicecategories',
  },

  // ── Providers
  providers: {
    register:       '/providers/register',
    getAll:         '/providers',
    toggleOnline:   '/providers/toggle-online',
  },

  // ── Bookings
  bookings: {
    create:         '/bookings',
    getById:        (id: string) => `/bookings/${id}`,
    getMy:          '/bookings/my',
    updateStatus:   (id: string) => `/bookings/${id}/status`,
  },

  // ── Payments
  payments: {
    create:         '/payments',
    getByBooking:   (bookingId: string) => `/payments/${bookingId}`,
  },

  // ── Reviews
  reviews: {
    create:         '/reviews',
    getByProvider:  (providerId: string) => `/reviews/${providerId}`,
  },

  // ── Subscriptions
  subscriptions: {
    getPlans:       '/subscriptions/plans',
    subscribe:      '/subscriptions/subscribe',
    getMy:          '/subscriptions/my',
    cancel:         '/subscriptions/cancel',
    seedPlans:      '/subscriptions/seed-plans',
  },

  // ── Seed (dev only)
  seed:             '/seed',
};

export default API_URLS;