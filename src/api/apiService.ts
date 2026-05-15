// src/api/apiService.ts
import axiosInstance from './axiosInstance';
import API_URLS from '../constants/API_URLS';

// ── Type Definitions ─────────────────────────────────────

export type UserRole = 'Admin' | 'Customer' | 'Provider';

export const RoleMap: Record<number, UserRole> = {
  1: 'Admin',
  2: 'Customer',
  3: 'Provider',
};

export const RoleKeyMap: Record<UserRole, number> = {
  Admin:    1,
  Customer: 2,
  Provider: 3,
};

export interface AuthResponse {
  token:   string;
  userId:  string;
  role:    string;   // "Customer" / "Provider" / "Admin"
  roleKey: number;   // ✅ 1 / 2 / 3
}

export interface ServiceCategory {
  id:           string;
  name:         string;
  iconSlug:     string;
  displayOrder: number;
  isActive:     boolean;
}

export interface Provider {
  id:              string;
  userId:          string;
  bio:             string | null;
  experienceYears: number;
  isVerified:      boolean;
  isOnline:        boolean;
  averageRating:   number;
  totalJobs:       number;
}

export interface Booking {
  id:                string;
  customerId:        string;
  providerId:        string;
  serviceCategoryId: string;
  addressId:         string;
  scheduledAt:       string;
  status:            string;
  totalAmount:       number;
  notes:             string | null;
}

export interface Payment {
  id:                   string;
  bookingId:            string;
  amount:               number;
  method:               string;
  status:               string;
  gatewayTransactionId: string | null;
  paidAt:               string | null;
}

export interface Review {
  id:         string;
  bookingId:  string;
  reviewerId: string;
  revieweeId: string;
  rating:     number;
  comment:    string | null;
}

export interface SubscriptionPlan {
  id:           string;
  name:         string;
  targetRole:   string;
  price:        number;
  durationDays: number;
  description:  string;
}

export interface UserSubscription {
  id:                 string;
  userId:             string;
  subscriptionPlanId: string;
  startDate:          string;
  endDate:            string;
  isActive:           boolean;
}

// ── API Service ──────────────────────────────────────────

const ApiService = {

  // ── AUTH ──────────────────────────────────────────────
  auth: {
    register: async (data: {
      name:      string;
      phone:     string;
      email?:    string;
      password:  string;
      role:      UserRole;
      roleKey:  number;
    }): Promise<AuthResponse> => {
      const res = await axiosInstance.post(API_URLS.auth.register, data);
      return res.data;
    },

    login: async (data: {
      phone:    string;
      password: string;
      roleKey:number;
    }): Promise<AuthResponse> => {
      const res = await axiosInstance.post(API_URLS.auth.login, data);
      return res.data;
    },
  },

  // ── CATEGORIES ────────────────────────────────────────
  categories: {
    getAll: async (): Promise<ServiceCategory[]> => {
      const res = await axiosInstance.get(API_URLS.categories.getAll);
      return res.data;
    },
  },

  // ── PROVIDERS ─────────────────────────────────────────
  providers: {
    register: async (data: {
      bio?:            string;
      experienceYears: number;
    }): Promise<Provider> => {
      const res = await axiosInstance.post(API_URLS.providers.register, data);
      return res.data;
    },

    getAll: async (): Promise<Provider[]> => {
      const res = await axiosInstance.get(API_URLS.providers.getAll);
      return res.data;
    },

    toggleOnline: async (): Promise<{ isOnline: boolean }> => {
      const res = await axiosInstance.put(API_URLS.providers.toggleOnline);
      return res.data;
    },
  },

  // ── BOOKINGS ──────────────────────────────────────────
  bookings: {
    create: async (data: {
      providerId:        string;
      serviceCategoryId: string;
      addressId:         string;
      scheduledAt:       string;
      totalAmount:       number;
      notes?:            string;
    }): Promise<Booking> => {
      const res = await axiosInstance.post(API_URLS.bookings.create, data);
      return res.data;
    },

    getById: async (id: string): Promise<Booking> => {
      const res = await axiosInstance.get(API_URLS.bookings.getById(id));
      return res.data;
    },

    getMy: async (): Promise<Booking[]> => {
      const res = await axiosInstance.get(API_URLS.bookings.getMy);
      return res.data;
    },

    updateStatus: async (id: string, status: string): Promise<Booking> => {
      const res = await axiosInstance.put(
        API_URLS.bookings.updateStatus(id),
        { status }
      );
      return res.data;
    },
  },

  // ── PAYMENTS ──────────────────────────────────────────
  payments: {
    create: async (data: {
      bookingId: string;
      amount:    number;
      method:    'UPI' | 'Card' | 'Cash';
    }): Promise<Payment> => {
      const res = await axiosInstance.post(API_URLS.payments.create, data);
      return res.data;
    },

    getByBooking: async (bookingId: string): Promise<Payment> => {
      const res = await axiosInstance.get(API_URLS.payments.getByBooking(bookingId));
      return res.data;
    },
  },

  // ── REVIEWS ───────────────────────────────────────────
  reviews: {
    create: async (data: {
      bookingId:  string;
      revieweeId: string;
      rating:     number;
      comment?:   string;
    }): Promise<Review> => {
      const res = await axiosInstance.post(API_URLS.reviews.create, data);
      return res.data;
    },

    getByProvider: async (providerId: string): Promise<Review[]> => {
      const res = await axiosInstance.get(
        API_URLS.reviews.getByProvider(providerId)
      );
      return res.data;
    },
  },

  // ── SUBSCRIPTIONS ─────────────────────────────────────
  subscriptions: {
    getPlans: async (): Promise<SubscriptionPlan[]> => {
      const res = await axiosInstance.get(API_URLS.subscriptions.getPlans);
      return res.data;
    },

    subscribe: async (data: {
      subscriptionPlanId: string;
      paymentMethod:      string;
    }): Promise<UserSubscription> => {
      const res = await axiosInstance.post(API_URLS.subscriptions.subscribe, data);
      return res.data;
    },

    getMy: async (): Promise<UserSubscription[]> => {
      const res = await axiosInstance.get(API_URLS.subscriptions.getMy);
      return res.data;
    },

    cancel: async (subscriptionId: string): Promise<void> => {
      await axiosInstance.post(API_URLS.subscriptions.cancel, { subscriptionId });
    },
  },
};

export default ApiService;