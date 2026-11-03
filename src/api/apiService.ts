import { createApi } from '@reduxjs/toolkit/query/react';

import axiosBaseQuery from './apiBaseQuery';
import {
  REGISTER,
  LOGIN,
  GET_ALL_CATEGORIES,
  REGISTER_PROVIDER,
  GET_ALL_PROVIDERS,
  TOGGLE_PROVIDER_ONLINE,
  CREATE_BOOKING,
  GET_BOOKING_BY_ID,
  GET_MY_BOOKINGS,
  UPDATE_BOOKING_STATUS,
  CREATE_PAYMENT,
  GET_PAYMENT_BY_BOOKING,
  CREATE_REVIEW,
  GET_REVIEWS_BY_PROVIDER,
  GET_SUBSCRIPTION_PLANS,
  SUBSCRIBE,
  GET_MY_SUBSCRIPTIONS,
  CANCEL_SUBSCRIPTION,
  GET_ALL_WORKERS,
} from '../constants/API_URLS';
import {
  RegisterRequest,
  LoginRequest,
  RegisterProviderRequest,
  CreateBookingRequest,
  UpdateBookingStatusRequest,
  CreatePaymentRequest,
  CreateReviewRequest,
  SubscribeRequest,
  CancelSubscriptionRequest,
} from '../types/Requests_Types/requests';
import {
  AuthResponse,
  ServiceCategory,
  Booking,
  Payment,
  Review,
  SubscriptionPlan,
  UserSubscription,
  Provider as ProviderResponse,
  Worker
} from '../types/Response_Types/responses';

// ==========================================
// API SERVICE
// ==========================================

export const apiService = createApi({
  reducerPath: 'apiService',

  baseQuery: axiosBaseQuery(),

  tagTypes: [
    'Category',
    'Provider',
    'Booking',
    'Payment',
    'Review',
    'Subscription',
  ],

  endpoints: builder => ({
    // ==========================================
    // AUTH
    // ==========================================

    register: builder.mutation<AuthResponse, RegisterRequest>({
      query: data => ({
        url: REGISTER(),
        method: 'post',
        data,
        headers: {
          'Content-Type': 'application/json',
        },
      }),
    }),

    login: builder.mutation<AuthResponse, LoginRequest>({
      query: data => ({
        url: LOGIN(),
        method: 'post',
        data,
        headers: {
          'Content-Type': 'application/json',
        },
      }),
    }),

    // ==========================================
    // CATEGORIES
    // ==========================================

    getAllCategories: builder.query<ServiceCategory[], void>({
      query: () => ({
        url: GET_ALL_CATEGORIES(),
        method: 'get',
      }),
      providesTags: ['Category'],
    }),

    // ==========================================
    // PROVIDERS
    // ==========================================

    registerProvider: builder.mutation<ProviderResponse, RegisterProviderRequest>({
      query: data => ({
        url: REGISTER_PROVIDER(),
        method: 'post',
        data,
      }),
      invalidatesTags: ['Provider'],
    }),

    getAllProviders: builder.query<ProviderResponse[], void>({
      query: () => ({
        url: GET_ALL_PROVIDERS(),
        method: 'get',
      }),
      providesTags: ['Provider'],
    }),

    toggleProviderOnline: builder.mutation<{ isOnline: boolean }, void>({
      query: () => ({
        url: TOGGLE_PROVIDER_ONLINE(),
        method: 'put',
      }),
      invalidatesTags: ['Provider'],
    }),

    // ==========================================
    // BOOKINGS
    // ==========================================

    createBooking: builder.mutation<Booking, CreateBookingRequest>({
      query: data => ({
        url: CREATE_BOOKING(),
        method: 'post',
        data,
      }),
      invalidatesTags: ['Booking'],
    }),

    getBookingById: builder.query<Booking, string>({
      query: id => ({
        url: GET_BOOKING_BY_ID(id),
        method: 'get',
      }),
      providesTags: ['Booking'],
    }),

    getMyBookings: builder.query<Booking[], void>({
      query: () => ({
        url: GET_MY_BOOKINGS(),
        method: 'get',
      }),
      providesTags: ['Booking'],
    }),

    updateBookingStatus: builder.mutation<Booking, UpdateBookingStatusRequest>({
      query: ({ id, status }) => ({
        url: UPDATE_BOOKING_STATUS(id),
        method: 'put',
        data: { status },
        headers: {
          'Content-Type': 'application/json',
        },
      }),
      invalidatesTags: ['Booking'],
    }),

    // ==========================================
    // PAYMENTS
    // ==========================================

    createPayment: builder.mutation<Payment, CreatePaymentRequest>({
      query: data => ({
        url: CREATE_PAYMENT(),
        method: 'post',
        data,
      }),
      invalidatesTags: ['Payment'],
    }),

    getPaymentByBooking: builder.query<Payment, string>({
      query: bookingId => ({
        url: GET_PAYMENT_BY_BOOKING(bookingId),
        method: 'get',
      }),
      providesTags: ['Payment'],
    }),

    // ==========================================
    // REVIEWS
    // ==========================================

    createReview: builder.mutation<Review, CreateReviewRequest>({
      query: data => ({
        url: CREATE_REVIEW(),
        method: 'post',
        data,
      }),
      invalidatesTags: ['Review'],
    }),

    getReviewsByProvider: builder.query<Review[], string>({
      query: providerId => ({
        url: GET_REVIEWS_BY_PROVIDER(providerId),
        method: 'get',
      }),
      providesTags: ['Review'],
    }),

    // ==========================================
    // SUBSCRIPTIONS
    // ==========================================

    getSubscriptionPlans: builder.query<SubscriptionPlan[], void>({
      query: () => ({
        url: GET_SUBSCRIPTION_PLANS(),
        method: 'get',
      }),
      providesTags: ['Subscription'],
    }),

    subscribe: builder.mutation<UserSubscription, SubscribeRequest>({
      query: data => ({
        url: SUBSCRIBE(),
        method: 'post',
        data,
      }),
      invalidatesTags: ['Subscription'],
    }),

    getMySubscriptions: builder.query<UserSubscription[], void>({
      query: () => ({
        url: GET_MY_SUBSCRIPTIONS(),
        method: 'get',
      }),
      providesTags: ['Subscription'],
    }),

    cancelSubscription: builder.mutation<void, CancelSubscriptionRequest>({
      query: data => ({
        url: CANCEL_SUBSCRIPTION(),
        method: 'post',
        data,
      }),
      invalidatesTags: ['Subscription'],
    }),

    getAllWorkers: builder.query<Worker[], string | void>({
      query: serviceType => ({
        url: GET_ALL_WORKERS(),
        method: 'get',
        params: serviceType ? { serviceType } : undefined,
      }),
      providesTags: ['Provider'],
    }),
  }),
});

// ==========================================
// GENERATED HOOKS
// ==========================================

export const {
  useRegisterMutation,
  useLoginMutation,

  useGetAllCategoriesQuery,

  useRegisterProviderMutation,
  useGetAllProvidersQuery,
  useToggleProviderOnlineMutation,

  useCreateBookingMutation,
  useGetBookingByIdQuery,
  useGetMyBookingsQuery,
  useUpdateBookingStatusMutation,

  useCreatePaymentMutation,
  useGetPaymentByBookingQuery,

  useCreateReviewMutation,
  useGetReviewsByProviderQuery,

  useGetSubscriptionPlansQuery,
  useSubscribeMutation,
  useGetMySubscriptionsQuery,
  useCancelSubscriptionMutation,
  useGetAllWorkersQuery,
} = apiService;
