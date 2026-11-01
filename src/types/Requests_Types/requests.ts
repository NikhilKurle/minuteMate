
export type UserRole = 'Admin' | 'Customer' | 'Provider';

// ==========================================
// AUTH REQUESTS
// ==========================================

export interface RegisterRequest {
  name: string;
  phone: string;
  email?: string;
  password: string;
  role: UserRole;
  roleKey: number;
}

export interface LoginRequest {
  phone: string;
  password: string;
  roleKey: number;
}

// ==========================================
// PROVIDER REQUESTS
// ==========================================

export interface RegisterProviderRequest {
  bio?: string;
  experienceYears: number;
}

// ==========================================
// BOOKING REQUESTS
// ==========================================

export interface CreateBookingRequest {
  providerId: string;
  serviceCategoryId: string;
  addressId: string;
  scheduledAt: string;
  totalAmount: number;
  notes?: string;
}

export interface UpdateBookingStatusRequest {
  id: string;
  status: string;
}

// ==========================================
// PAYMENT REQUESTS
// ==========================================

export type PaymentMethod = 'UPI' | 'Card' | 'Cash';

export interface CreatePaymentRequest {
  bookingId: string;
  amount: number;
  method: PaymentMethod;
}

// ==========================================
// REVIEW REQUESTS
// ==========================================

export interface CreateReviewRequest {
  bookingId: string;
  revieweeId: string;
  rating: number;
  comment?: string;
}

// ==========================================
// SUBSCRIPTION REQUESTS
// ==========================================

export interface SubscribeRequest {
  subscriptionPlanId: string;
  paymentMethod: string;
}

export interface CancelSubscriptionRequest {
  subscriptionId: string;
}
