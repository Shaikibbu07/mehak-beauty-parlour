export type PageId =
  | 'home'
  | 'services'
  | 'home-service'
  | 'bridal'
  | 'wallet'
  | 'memberships'
  | 'book'
  | 'gallery'
  | 'reviews'
  | 'about'
  | 'contact'
  | 'account'
  | 'staff'
  | 'admin';

export type ServiceCategory =
  | 'Threading'
  | 'Facial & Clean-Up'
  | 'Waxing'
  | 'Hair Services'
  | 'Manicure & Pedicure'
  | 'Makeup'
  | 'Bridal Packages'
  | 'Mehndi & Saree Draping';

export type ServiceLocationMode = 'At Parlour' | 'At Home' | 'Both';

export interface ServiceItem {
  id: string;
  name: string;
  category: ServiceCategory;
  price: number;
  durationMins: number;
  description: string;
  image: string;
  imagePosition?: string;
  availability: ServiceLocationMode;
  isBridalOrDiscounted?: boolean; // triggers 50% max wallet payment rule
  popular?: boolean;
  firstTimerFavorite?: boolean;
  reminderDays?: number;
}

export interface WalletPack {
  id: string;
  name: string;
  payAmount: number;
  creditAmount: number;
  bonusAmount: number;
  tag?: string;
  expiryMonths: number;
  perks: string[];
}

export interface WalletTopupRequest {
  id: string;
  customerName: string;
  phone: string;
  packId: string;
  packName: string;
  payAmount: number;
  creditAmount: number;
  expiryMonths: number;
  paymentMode: string;
  utrRef?: string;
  birthdayMonth?: string;
  status: 'Pending Verification' | 'Approved' | 'Rejected';
  createdAt: string;
  reviewedAt?: string;
}

export interface WalletTransaction {
  id: string;
  date: string;
  time?: string;
  type: 'purchase' | 'deduct' | 'reward' | 'referral' | 'owner_adjust' | 'scratch';
  description: string;
  amount: number;
  performedBy: string;
}

export interface CustomerWallet {
  id: string;
  customerName: string;
  phone: string;
  email?: string;
  balance: number;
  totalSpent: number;
  stamps: number;
  points: number;
  vipTier: 'Silver' | 'Gold' | 'Diamond';
  expiryDate: string;
  daysToExpiry: number;
  familyMembers: string[];
  birthdayMonth: string;
  referralCode: string;
  skinType: string;
  hairType: string;
  allergies: string;
  favouriteStaff: string;
  lastVisitDate: string;
  inactiveDays: number;
  nextDueService?: string;
  nextDueDate?: string;
  whatsappOptIn: boolean;
  scratchRewardAvailable?: string;
  transactions: WalletTransaction[];
}

export type HomeVisitStatus =
  | 'Scheduled'
  | 'Started'
  | 'Reached'
  | 'Service Started'
  | 'Completed';

export interface Appointment {
  id: string;
  customerName: string;
  phone: string;
  bookingType: 'At Parlour' | 'At Home';
  services: {
    id: string;
    name: string;
    price: number;
    durationMins: number;
    isBridalOrDiscounted?: boolean;
  }[];
  date: string;
  timeSlot: string;
  staffName: string;
  // Home service fields
  homeAddress?: string;
  landmark?: string;
  areaName?: string;
  distanceBand?: '0-3 km' | '3-5 km' | '5-10 km' | '10+ km';
  visitCharge: number;
  homeStatus?: HomeVisitStatus;
  notes?: string;
  isFirstVisit: boolean;
  isHappyHour?: boolean;
  totalAmount: number;
  advancePaid: number;
  paymentMethod: 'Pay at Parlour' | 'Wallet Balance' | 'UPI Advance' | 'Split Wallet + UPI';
  status: 'Confirmed' | 'Pending' | 'Completed' | 'Cancelled' | 'Waitlist';
  createdAt: string;
}

export interface StaffMember {
  id: string;
  name: string;
  role: string;
  experience: string;
  specialty: string;
  rating: number;
  completedServices: number;
  monthlyRevenue: number;
  commissionRate: number; // %
  walletCardsSold: number;
  onLeave: boolean;
  homeServiceCertified: boolean;
  image: string;
}

export interface ReviewItem {
  id: string;
  customerName: string;
  rating: number;
  serviceTag: string;
  date: string;
  comment: string;
  source: 'Google' | 'Website' | 'Bridal';
  verified: boolean;
}

export interface MembershipPlan {
  id: string;
  title: string;
  subtitle: string;
  priceLabel: string;
  badge?: string;
  category:
    | 'Monthly'
    | 'Facial Club'
    | 'Home Plan'
    | 'Mother Care'
    | 'Bridal Saving'
    | 'Family Wallet'
    | 'Gift Card'
    | 'Student & Happy Hour'
    | 'Festival';
  highlights: string[];
  savingsText: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Interior' | 'Bridal' | 'Hair' | 'Facial & Glow' | 'Before & After' | 'Festival' | 'Instagram Reel';
  image: string;
  imagePosition?: string;
  caption: string;
  permissionApproved?: boolean;
}

export interface OfferConfig {
  heroBannerOffer: string;
  festivalBannerTitle: string;
  festivalBannerSubtitle: string;
  happyHourDiscountPercent: number;
  reviewRewardAmount: number;
  referralRewardAmount: number;
}

export interface OwnerOfferPost {
  id: string;
  badge: string;
  title: string;
  description: string;
  promoTag: string;
  category: ServiceCategory | 'All Services' | 'Wallet Bonus';
  validUntil: string;
  active: boolean;
  createdAt: string;
}

