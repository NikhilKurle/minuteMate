
export interface AuthResponse {
  token: string;
  userId: string;
  role: string;
  roleKey: number;
}

// ==========================================
// CATEGORY RESPONSES
// ==========================================

export interface ServiceCategory {
  id: string;
  type: string;        // e.g. "Cleaning", "AcRepair". Sent to the workers endpoint.
  name: string;
  iconSlug: string;
  isActive: boolean;
  displayOrder: number;
}

// ==========================================
// PROVIDER RESPONSES
// ==========================================

export interface Provider {
  id: string;
  userId: string;
  bio: string | null;
  experienceYears: number;
  isVerified: boolean;
  isOnline: boolean;
  averageRating: number;
  totalJobs: number;
}

// ==========================================
// BOOKING RESPONSES
// ==========================================

export interface Booking {
  id: string;
  customerId: string;
  providerId: string;
  serviceCategoryId: string;
  addressId: string;
  scheduledAt: string;
  status: string;
  totalAmount: number;
  notes: string | null;
}

// ==========================================
// PAYMENT RESPONSES
// ==========================================

export interface Payment {
  id: string;
  bookingId: string;
  amount: number;
  method: string;
  status: string;
  gatewayTransactionId: string | null;
  paidAt: string | null;
}

// ==========================================
// REVIEW RESPONSES
// ==========================================

export interface Review {
  id: string;
  bookingId: string;
  reviewerId: string;
  revieweeId: string;
  rating: number;
  comment: string | null;
}

// ==========================================
// SUBSCRIPTION RESPONSES
// ==========================================

export interface SubscriptionPlan {
  id: string;
  name: string;
  targetRole: string;
  price: number;
  durationDays: number;
  description: string;
}

export interface UserSubscription {
  id: string;
  userId: string;
  subscriptionPlanId: string;
  startDate: string;
  endDate: string;
  isActive: boolean;
}

export interface WorkerService {
  type: string;        // e.g. "Cleaning", "AcRepair"
  name: string;
  basePrice: number;
  isAvailable: boolean;
}

export interface Worker {
  id: string;
  name: string;
  bio: string | null;
  experienceYears: number;
  isVerified: boolean;
  isOnline: boolean;
  averageRating: number;
  totalJobs: number;
  services: WorkerService[];
}