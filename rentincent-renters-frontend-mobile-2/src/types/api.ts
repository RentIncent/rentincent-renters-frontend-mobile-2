// Auth Types
export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  name: string;
  address: string;
  monthlyRent: number;
  landlordName: string;
  landlordEmail: string;
  landlordMobile?: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}

export interface User {
  id: number;
  email: string;
  name: string;
}

// Tenant Types
export interface TenantSummary {
  id: number;
  name: string;
  address: string;
  monthly_rent: number;
  tenancy_start: string; // ISO date string
  points_earned: number;
  points_spent: number;
  points_available: number;
  active_rental_id: number | null;
  landlord_name: string | null;
  landlord_mobile: string | null;
  landlord_email: string | null;
  landlord_agency_name: string | null;
  landlord_agency_number: string | null;
}

// Payment Types
export type PaymentStatus = 'upcoming' | 'pending_confirmation' | 'confirmed' | 'late';

export interface Payment {
  id: number;
  rental_id: number;
  due_date: string; // ISO date string
  paid_date: string | null; // ISO date string
  reported_at: string | null; // ISO date string
  points_awarded: number;
  status: string; // PaymentStatus
}

// Marketplace Types
export interface Reward {
  id: number;
  brand: string;
  value: string;
  costPoints: number;
  category: string;
  description?: string;
}

export interface MarketplaceResponse {
  [category: string]: Reward[];
}

// Redemption Types
export interface Redemption {
  id: number;
  reward: Reward;
  code: string;
  redeemedOn: string; // ISO date string
  costPoints: number;
  brand: string;
  value: string;
}

export interface RedeemRewardRequest {
  rewardId: number;
}
