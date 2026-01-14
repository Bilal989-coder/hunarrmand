import type { User, Provider, Service, ProviderService, Booking, Review, DashboardStats, CommissionTier } from '@/types';

// Mock Users
export const mockUsers: User[] = [
  { id: '1', name: 'Ahmed Khan', email: 'ahmed@example.com', phone: '+92 300 1234567', city: 'Lahore', status: 'active', createdAt: '2024-01-15' },
  { id: '2', name: 'Sara Ali', email: 'sara@example.com', phone: '+92 301 2345678', city: 'Karachi', status: 'active', createdAt: '2024-01-20' },
  { id: '3', name: 'Usman Malik', email: 'usman@example.com', phone: '+92 302 3456789', city: 'Islamabad', status: 'blocked', createdAt: '2024-02-01' },
  { id: '4', name: 'Fatima Zahra', email: 'fatima@example.com', phone: '+92 303 4567890', city: 'Lahore', status: 'active', createdAt: '2024-02-10' },
  { id: '5', name: 'Hassan Raza', email: 'hassan@example.com', phone: '+92 304 5678901', city: 'Multan', status: 'active', createdAt: '2024-02-15' },
  { id: '6', name: 'Ayesha Siddiqui', email: 'ayesha@example.com', phone: '+92 305 6789012', city: 'Rawalpindi', status: 'active', createdAt: '2024-02-20' },
  { id: '7', name: 'Bilal Ahmed', email: 'bilal@example.com', phone: '+92 306 7890123', city: 'Faisalabad', status: 'active', createdAt: '2024-03-01' },
  { id: '8', name: 'Zainab Noor', email: 'zainab@example.com', phone: '+92 307 8901234', city: 'Peshawar', status: 'blocked', createdAt: '2024-03-05' },
];

// Mock Providers
export const mockProviders: Provider[] = [
  { id: '1', name: 'Muhammad Aslam', email: 'aslam@provider.com', phone1: '+92 310 1111111', cnic: '35201-1234567-1', city: 'Lahore', address: 'Model Town, Lahore', verified: true, active: true, rating: 4.8, reviewCount: 156, createdAt: '2024-01-10' },
  { id: '2', name: 'Rashid Mehmood', email: 'rashid@provider.com', phone1: '+92 311 2222222', cnic: '42101-2345678-2', city: 'Karachi', address: 'DHA Phase 5, Karachi', verified: true, active: true, rating: 4.5, reviewCount: 89, createdAt: '2024-01-15' },
  { id: '3', name: 'Imran Ali', email: 'imran@provider.com', phone1: '+92 312 3333333', cnic: '61101-3456789-3', city: 'Islamabad', address: 'F-10, Islamabad', verified: false, active: false, rating: 0, reviewCount: 0, createdAt: '2024-02-05' },
  { id: '4', name: 'Tariq Hussain', email: 'tariq@provider.com', phone1: '+92 313 4444444', cnic: '35202-4567890-4', city: 'Lahore', address: 'Gulberg III, Lahore', verified: true, active: false, rating: 4.2, reviewCount: 45, createdAt: '2024-02-10' },
  { id: '5', name: 'Akbar Shah', email: 'akbar@provider.com', phone1: '+92 314 5555555', cnic: '36601-5678901-5', city: 'Multan', address: 'Cantt Area, Multan', verified: true, active: true, rating: 4.7, reviewCount: 112, createdAt: '2024-02-15' },
  { id: '6', name: 'Nasir Khan', email: 'nasir@provider.com', phone1: '+92 315 6666666', cnic: '17301-6789012-6', city: 'Peshawar', address: 'University Town, Peshawar', verified: false, active: false, rating: 0, reviewCount: 0, createdAt: '2024-03-01' },
];

// Mock Services (with parent-child structure)
export const mockServices: Service[] = [
  { id: '1', name: 'Home Services', description: 'All home-related services', parentId: null, active: true, createdAt: '2024-01-01' },
  { id: '2', name: 'Plumbing', description: 'Plumbing and water-related services', parentId: '1', active: true, createdAt: '2024-01-01' },
  { id: '3', name: 'Electrical', description: 'Electrical repairs and installations', parentId: '1', active: true, createdAt: '2024-01-01' },
  { id: '4', name: 'Cleaning', description: 'Home and office cleaning services', parentId: '1', active: true, createdAt: '2024-01-01' },
  { id: '5', name: 'AC Services', description: 'Air conditioning installation and repair', parentId: '1', active: true, createdAt: '2024-01-01' },
  { id: '6', name: 'Beauty & Wellness', description: 'Beauty and wellness services', parentId: null, active: true, createdAt: '2024-01-01' },
  { id: '7', name: 'Salon at Home', description: 'Beauty salon services at your doorstep', parentId: '6', active: true, createdAt: '2024-01-01' },
  { id: '8', name: 'Massage Therapy', description: 'Professional massage services', parentId: '6', active: true, createdAt: '2024-01-01' },
  { id: '9', name: 'Automotive', description: 'Vehicle-related services', parentId: null, active: true, createdAt: '2024-01-01' },
  { id: '10', name: 'Car Wash', description: 'Professional car washing services', parentId: '9', active: true, createdAt: '2024-01-01' },
  { id: '11', name: 'Mechanic', description: 'Car repair and maintenance', parentId: '9', active: false, createdAt: '2024-01-01' },
];

// Mock Provider Services
export const mockProviderServices: ProviderService[] = [
  { id: '1', providerId: '1', providerName: 'Muhammad Aslam', serviceId: '2', serviceName: 'Plumbing', price: 2000, description: 'Complete plumbing solutions', active: true, createdAt: '2024-01-15' },
  { id: '2', providerId: '1', providerName: 'Muhammad Aslam', serviceId: '3', serviceName: 'Electrical', price: 2500, description: 'Electrical repairs and wiring', active: true, createdAt: '2024-01-15' },
  { id: '3', providerId: '2', providerName: 'Rashid Mehmood', serviceId: '5', serviceName: 'AC Services', price: 3500, description: 'AC installation, repair and maintenance', active: true, createdAt: '2024-01-20' },
  { id: '4', providerId: '5', providerName: 'Akbar Shah', serviceId: '4', serviceName: 'Cleaning', price: 1500, description: 'Deep cleaning for homes and offices', active: true, createdAt: '2024-02-20' },
  { id: '5', providerId: '5', providerName: 'Akbar Shah', serviceId: '2', serviceName: 'Plumbing', price: 1800, description: 'Affordable plumbing services', active: true, createdAt: '2024-02-20' },
];

// Mock Bookings with commission data
export const mockBookings: Booking[] = [
  { id: 'BK001', userId: '1', userName: 'Ahmed Khan', providerId: '1', providerName: 'Muhammad Aslam', serviceId: '2', serviceName: 'Plumbing', date: '2024-03-15', time: '10:00 AM', amount: 2000, status: 'completed', address: 'Model Town, Lahore', createdAt: '2024-03-14', commissionRate: 10, commissionAmount: 200, providerEarning: 1800, isPaid: true, paidAt: '2024-03-16' },
  { id: 'BK002', userId: '2', userName: 'Sara Ali', providerId: '2', providerName: 'Rashid Mehmood', serviceId: '5', serviceName: 'AC Services', date: '2024-03-16', time: '2:00 PM', amount: 3500, status: 'completed', address: 'DHA Phase 6, Karachi', createdAt: '2024-03-15', commissionRate: 12, commissionAmount: 420, providerEarning: 3080, isPaid: true, paidAt: '2024-03-17' },
  { id: 'BK003', userId: '4', userName: 'Fatima Zahra', providerId: '1', providerName: 'Muhammad Aslam', serviceId: '3', serviceName: 'Electrical', date: '2024-03-17', time: '11:00 AM', amount: 2500, status: 'in_progress', address: 'Johar Town, Lahore', createdAt: '2024-03-16' },
  { id: 'BK004', userId: '5', userName: 'Hassan Raza', providerId: '5', providerName: 'Akbar Shah', serviceId: '4', serviceName: 'Cleaning', date: '2024-03-17', time: '9:00 AM', amount: 1500, status: 'accepted', address: 'Cantt Area, Multan', createdAt: '2024-03-16' },
  { id: 'BK005', userId: '1', userName: 'Ahmed Khan', providerId: '5', providerName: 'Akbar Shah', serviceId: '2', serviceName: 'Plumbing', date: '2024-03-18', time: '3:00 PM', amount: 1800, status: 'pending', address: 'Model Town, Lahore', createdAt: '2024-03-17' },
  { id: 'BK006', userId: '6', userName: 'Ayesha Siddiqui', providerId: '2', providerName: 'Rashid Mehmood', serviceId: '5', serviceName: 'AC Services', date: '2024-03-18', time: '10:00 AM', amount: 3500, status: 'pending', address: 'Bahria Town, Rawalpindi', createdAt: '2024-03-17' },
  { id: 'BK007', userId: '7', userName: 'Bilal Ahmed', providerId: '1', providerName: 'Muhammad Aslam', serviceId: '2', serviceName: 'Plumbing', date: '2024-03-14', time: '4:00 PM', amount: 2000, status: 'cancelled', address: 'Susan Road, Faisalabad', notes: 'Customer cancelled', createdAt: '2024-03-13' },
  { id: 'BK008', userId: '2', userName: 'Sara Ali', providerId: '5', providerName: 'Akbar Shah', serviceId: '4', serviceName: 'Cleaning', date: '2024-03-13', time: '1:00 PM', amount: 1500, status: 'completed', address: 'Clifton, Karachi', createdAt: '2024-03-12', commissionRate: 10, commissionAmount: 150, providerEarning: 1350, isPaid: true, paidAt: '2024-03-14' },
  { id: 'BK009', userId: '3', userName: 'Usman Malik', providerId: '1', providerName: 'Muhammad Aslam', serviceId: '3', serviceName: 'Electrical', date: '2024-03-19', time: '2:00 PM', amount: 5000, status: 'completed', address: 'F-7, Islamabad', createdAt: '2024-03-18', commissionRate: 12, commissionAmount: 600, providerEarning: 4400, isPaid: false },
  { id: 'BK010', userId: '4', userName: 'Fatima Zahra', providerId: '2', providerName: 'Rashid Mehmood', serviceId: '5', serviceName: 'AC Services', date: '2024-03-20', time: '11:00 AM', amount: 7500, status: 'completed', address: 'Gulberg, Lahore', createdAt: '2024-03-19', commissionRate: 15, commissionAmount: 1125, providerEarning: 6375, isPaid: false },
];

// Mock Reviews
export const mockReviews: Review[] = [
  { id: '1', bookingId: 'BK001', userId: '1', userName: 'Ahmed Khan', providerId: '1', providerName: 'Muhammad Aslam', serviceId: '2', serviceName: 'Plumbing', rating: 5, comment: 'Excellent work! Very professional and on time.', hidden: false, createdAt: '2024-03-15' },
  { id: '2', bookingId: 'BK002', userId: '2', userName: 'Sara Ali', providerId: '2', providerName: 'Rashid Mehmood', serviceId: '5', serviceName: 'AC Services', rating: 4, comment: 'Good service, AC is working perfectly now.', hidden: false, createdAt: '2024-03-16' },
  { id: '3', bookingId: 'BK008', userId: '2', userName: 'Sara Ali', providerId: '5', providerName: 'Akbar Shah', serviceId: '4', serviceName: 'Cleaning', rating: 5, comment: 'Amazing cleaning service! House looks brand new.', hidden: false, createdAt: '2024-03-13' },
  { id: '4', bookingId: 'BK001', userId: '4', userName: 'Fatima Zahra', providerId: '1', providerName: 'Muhammad Aslam', serviceId: '2', serviceName: 'Plumbing', rating: 3, comment: 'Work was okay but took longer than expected.', hidden: false, createdAt: '2024-03-10' },
  { id: '5', bookingId: 'BK002', userId: '5', userName: 'Hassan Raza', providerId: '2', providerName: 'Rashid Mehmood', serviceId: '5', serviceName: 'AC Services', rating: 5, comment: 'Best AC technician in town! Highly recommend.', hidden: false, createdAt: '2024-03-08' },
  { id: '6', bookingId: 'BK003', userId: '6', userName: 'Ayesha Siddiqui', providerId: '5', providerName: 'Akbar Shah', serviceId: '2', serviceName: 'Plumbing', rating: 4, comment: 'Professional and courteous. Good work overall.', hidden: false, createdAt: '2024-03-05' },
];

// Calculate commission stats from bookings
const completedBookings = mockBookings.filter(b => b.status === 'completed');
const totalCommission = completedBookings.reduce((sum, b) => sum + (b.commissionAmount || 0), 0);
const pendingCommission = completedBookings.filter(b => !b.isPaid).reduce((sum, b) => sum + (b.commissionAmount || 0), 0);
const completedBookingsRevenue = completedBookings.reduce((sum, b) => sum + b.amount, 0);

// Mock Dashboard Stats
export const mockDashboardStats: DashboardStats = {
  totalUsers: 1254,
  totalProviders: 89,
  verifiedProviders: 72,
  pendingProviders: 17,
  totalServices: 45,
  todayBookings: 23,
  weekBookings: 156,
  monthBookings: 623,
  totalRevenue: 1845000,
  averageRating: 4.6,
  totalCommission,
  pendingCommission,
  completedBookingsRevenue,
};

// Mock chart data
export const mockBookingsTrend = [
  { name: 'Mon', value: 45 },
  { name: 'Tue', value: 52 },
  { name: 'Wed', value: 48 },
  { name: 'Thu', value: 61 },
  { name: 'Fri', value: 55 },
  { name: 'Sat', value: 72 },
  { name: 'Sun', value: 38 },
];

export const mockRevenueTrend = [
  { name: 'Jan', value: 125000 },
  { name: 'Feb', value: 148000 },
  { name: 'Mar', value: 165000 },
  { name: 'Apr', value: 152000 },
  { name: 'May', value: 178000 },
  { name: 'Jun', value: 195000 },
];

export const mockTopServices = [
  { name: 'Plumbing', value: 245 },
  { name: 'AC Services', value: 198 },
  { name: 'Electrical', value: 176 },
  { name: 'Cleaning', value: 156 },
  { name: 'Salon at Home', value: 134 },
];

// Mock Commission Tiers
export const mockCommissionTiers: CommissionTier[] = [
  { id: '1', name: 'Standard', minAmount: 0, maxAmount: 2500, rate: 10, active: true },
  { id: '2', name: 'Premium', minAmount: 2501, maxAmount: 5000, rate: 12, active: true },
  { id: '3', name: 'High Value', minAmount: 5001, maxAmount: null, rate: 15, active: true },
];

// Helper function to calculate commission based on amount
export const calculateCommission = (amount: number, tiers: CommissionTier[] = mockCommissionTiers): { rate: number; commission: number; providerEarning: number } => {
  const tier = tiers.find(t => t.active && amount >= t.minAmount && (t.maxAmount === null || amount <= t.maxAmount));
  const rate = tier?.rate || 10;
  const commission = Math.round(amount * rate / 100);
  return {
    rate,
    commission,
    providerEarning: amount - commission,
  };
};
