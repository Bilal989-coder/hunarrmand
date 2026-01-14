// User types
export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  city: string;
  status: 'active' | 'blocked';
  createdAt: string;
  avatar?: string;
}

// Provider types
export interface Provider {
  id: string;
  name: string;
  email: string;
  phone1: string;
  phone2?: string;
  cnic: string;
  city: string;
  address: string;
  verified: boolean;
  active: boolean;
  rating: number;
  reviewCount: number;
  createdAt: string;
  avatar?: string;
}

// Service types
export interface Service {
  id: string;
  name: string;
  description: string;
  parentId: string | null;
  image?: string;
  active: boolean;
  createdAt: string;
  children?: Service[];
}

// Provider Service types
export interface ProviderService {
  id: string;
  providerId: string;
  providerName: string;
  serviceId: string;
  serviceName: string;
  price: number;
  description: string;
  image?: string;
  active: boolean;
  createdAt: string;
}

// Booking types
export type BookingStatus = 'pending' | 'accepted' | 'in_progress' | 'completed' | 'cancelled' | 'rejected';

export interface Booking {
  id: string;
  userId: string;
  userName: string;
  providerId: string;
  providerName: string;
  serviceId: string;
  serviceName: string;
  date: string;
  time: string;
  amount: number;
  status: BookingStatus;
  address: string;
  notes?: string;
  createdAt: string;
  // Commission fields
  commissionRate?: number;
  commissionAmount?: number;
  providerEarning?: number;
  isPaid?: boolean;
  paidAt?: string;
}

// Review types
export interface Review {
  id: string;
  bookingId: string;
  userId: string;
  userName: string;
  providerId: string;
  providerName: string;
  serviceId: string;
  serviceName: string;
  rating: number;
  comment: string;
  hidden: boolean;
  createdAt: string;
}

// Dashboard stats
export interface DashboardStats {
  totalUsers: number;
  totalProviders: number;
  verifiedProviders: number;
  pendingProviders: number;
  totalServices: number;
  todayBookings: number;
  weekBookings: number;
  monthBookings: number;
  totalRevenue: number;
  averageRating: number;
  // Commission stats
  totalCommission: number;
  pendingCommission: number;
  completedBookingsRevenue: number;
}

// Chart data
export interface ChartDataPoint {
  name: string;
  value: number;
}

// System Settings
export interface SystemSettings {
  commissionRate: number;
  higherRateThreshold: number; // Amount threshold for higher rate
  higherCommissionRate: number; // Rate for bookings above threshold
  minBookingAmount: number;
  enableNotifications: boolean;
  enableEmailAlerts: boolean;
  requireVerification: boolean;
  autoApproveProviders: boolean;
  maxActiveBookingsPerUser: number;
}

// Commission Rate Tier
export interface CommissionTier {
  id: string;
  name: string;
  minAmount: number;
  maxAmount: number | null;
  rate: number;
  active: boolean;
}

// API response wrapper
export interface ApiResponse<T> {
  data: T;
  message?: string;
  success: boolean;
}
