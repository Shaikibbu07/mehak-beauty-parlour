import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  Appointment,
  CustomerWallet,
  HomeVisitStatus,
  OfferConfig,
  OwnerOfferPost,
  PageId,
  ReviewItem,
  ServiceCategory,
  ServiceItem,
  StaffMember,
  WalletPack,
  WalletTopupRequest,
} from '../types';
import {
  INITIAL_APPOINTMENTS,
  INITIAL_OFFERS,
  INITIAL_REVIEWS,
  INITIAL_SERVICES,
  INITIAL_WALLETS,
  PARLOUR_INFO,
  STAFF_MEMBERS,
} from '../data/parlourData';
import { formatDisplayPhone, normalizePhone } from '../utils/phone';
import { verifyOwnerPhone } from '../utils/auth';

export type StudioThemeId =
  | 'royal-maroon'
  | 'rose-pearl'
  | 'emerald-gold'
  | 'midnight-velvet';

export interface StudioThemeOption {
  id: StudioThemeId;
  name: string;
  tagline: string;
  swatchPrimary: string;
  swatchBg: string;
  swatchGold: string;
}

export const STUDIO_THEMES: StudioThemeOption[] = [
  {
    id: 'royal-maroon',
    name: 'Royal Maroon & Ivory',
    tagline: 'Signature bridal velvet & warm silk',
    swatchPrimary: '#681026',
    swatchBg: '#FDF9F4',
    swatchGold: '#C29140',
  },
  {
    id: 'rose-pearl',
    name: 'Rose Gold Pearl',
    tagline: 'Soft petal blush & rose-gold shimmer',
    swatchPrimary: '#7D2148',
    swatchBg: '#FFF7F9',
    swatchGold: '#D18276',
  },
  {
    id: 'emerald-gold',
    name: 'Emerald & Kundan',
    tagline: 'Heritage jewel emerald & antique gold',
    swatchPrimary: '#0F4C3A',
    swatchBg: '#F7FAF8',
    swatchGold: '#B48428',
  },
  {
    id: 'midnight-velvet',
    name: 'Midnight Velvet Glam',
    tagline: 'Evening obsidian & champagne glow',
    swatchPrimary: '#9A2243',
    swatchBg: '#140B10',
    swatchGold: '#E3B86B',
  },
];

export const INITIAL_OFFER_POSTS: OwnerOfferPost[] = [
  {
    id: 'ad-bridal-season',
    badge: 'Owner Signature Offer',
    title: 'Bridal Trial + Full-Arm Bridal Mehndi Privilege',
    description:
      'Reserve your Wedding HD Bridal Package this month and enjoy complimentary trial lipstick & eye look matching with MD Fatimah.',
    promoTag: 'Save ₹1,500 + Free Trial',
    category: 'Bridal Packages',
    validUntil: 'Valid this Wedding Season',
    active: true,
    createdAt: 'Posted by MD Fatimah',
  },
  {
    id: 'ad-weekday-glow',
    badge: 'Mid-Week Glow Deal',
    title: 'Signature Glow Facial + Free Eyebrow & Upper Lip Threading',
    description:
      'Visit Tuesday to Thursday (12 PM – 4 PM) or book with your Phone Wallet Card for complimentary organic cotton threading.',
    promoTag: '₹1,199 · Free Threading',
    category: 'Facial & Clean-Up',
    validUntil: 'Tue – Thu Happy Hours',
    active: true,
    createdAt: 'Posted by MD Fatimah',
  },
];

export interface NotificationLog {
  id: string;
  timestamp: string;
  channel: 'WhatsApp' | 'Owner Alert' | 'Staff Alert' | 'Wallet Update';
  recipient: string;
  message: string;
}

export interface BridalSlide {
  id: string;
  title: string;
  subtitle: string;
  image: string;
}

export const INITIAL_BRIDAL_SLIDES: BridalSlide[] = [
  {
    id: 'slide-1',
    title: 'Royal Maroon & Emerald Polki Bride',
    subtitle: 'Gold veil, smoky-rose eyes, statement nath & heritage choker',
    image: '/images/real/user-bride-1.webp',
  },
  {
    id: 'slide-2',
    title: 'South Indian Crimson Silk & Temple Gold',
    subtitle: 'Kanjivaram drape, temple kasu mala, vaddanam & soft berry lips',
    image: '/images/real/user-bride-6.jpg',
  },
  {
    id: 'slide-3',
    title: 'Live Bridal Eye Artistry & Kundan Glow',
    subtitle: 'Precision gold-shimmer eye sculpting & waterproof kohl by MD Fatimah',
    image: '/images/real/user-bride-4.jpg',
  },
  {
    id: 'slide-4',
    title: 'Poola Jada & Fresh Floral Hairdo',
    subtitle: 'Traditional South Indian jasmine-rose gajra & gold billalu braid',
    image: '/images/real/user-bride-7.webp',
  },
  {
    id: 'slide-5',
    title: 'Timeless Monochrome Bridal Portrait',
    subtitle: 'Classic nath, maang tikka, ornate mehndi & veil framing',
    image: '/images/real/user-bride-3.webp',
  },
  {
    id: 'slide-6',
    title: 'Sage Green & Gold Kanjivaram Bride',
    subtitle: 'Emerald-diamond polki set, delicate nath & bridal silk saree',
    image: '/images/real/user-saree-1.jpg',
  },
  {
    id: 'slide-7',
    title: 'Purple & Gold Temple Silk Saree Bride',
    subtitle: 'Heirloom kasu mala, temple jhumkas & velvet berry lips',
    image: '/images/real/user-saree-2.jpg',
  },
  {
    id: 'slide-8',
    title: 'Crimson Bridal Brush & Cheek Glow',
    subtitle: 'Luminous blush sculpt, kundan tikka & soft crimson finish',
    image: '/images/real/user-bridal-yamini.webp',
  },
  {
    id: 'slide-9',
    title: 'Radiant Haldi Floral Bridal Glow',
    subtitle: 'Fresh jasmine jewellery, dewy waterproof base & natural smile',
    image: '/images/real/user-bridal-knot.jpg',
  },
];

interface ParlourContextValue {
  currentPage: PageId;
  navigate: (page: PageId) => void;
  previousPage: PageId | null;
  goBack: () => void;
  studioTheme: StudioThemeId;
  setStudioTheme: (theme: StudioThemeId) => void;
  selectedServiceCategory: 'All' | ServiceCategory;
  setSelectedServiceCategory: (cat: 'All' | ServiceCategory) => void;
  navigateToServiceCategory: (cat: 'All' | ServiceCategory) => void;

  // Customer Phone Login & Owner Phone Auth
  loggedInCustomerPhone: string | null;
  loggedInCustomerWallet: CustomerWallet | null;
  isOwnerLoggedIn: boolean;
  customerAuthModalOpen: boolean;
  authPromptReason: 'general' | 'booking';
  openCustomerAuthModal: (reason?: 'general' | 'booking') => void;
  closeCustomerAuthModal: () => void;
  loginCustomerWithPhone: (phone: string, name?: string) => Promise<CustomerWallet | null>;
  loginOwnerWithPhone: (phone: string, preVerified?: boolean) => Promise<boolean>;
  logoutCustomer: () => void;
  logoutOwner: () => void;

  // Login-first Booking Gate
  requestBooking: (mode?: 'At Parlour' | 'At Home') => void;

  // Rotating Bridal Slides
  bridalSlides: BridalSlide[];
  addBridalSlide: (slide: Omit<BridalSlide, 'id'>) => void;
  removeBridalSlide: (id: string) => void;

  // Services, Staff & Offers
  services: ServiceItem[];
  addService: (service: Omit<ServiceItem, 'id'>) => void;
  updateService: (serviceId: string, patch: Partial<Omit<ServiceItem, 'id'>>) => void;
  deleteService: (serviceId: string) => void;
  updateServicePrice: (serviceId: string, newPrice: number) => void;
  staffMembers: StaffMember[];
  addStaffMember: (member: {
    name: string;
    role: string;
    experience: string;
    specialty: string;
    commissionRate: number;
  }) => void;
  removeStaffMember: (staffId: string) => void;
  toggleStaffLeave: (staffId: string) => void;
  exportStudioBackup: () => void;
  offers: OfferConfig;
  updateOffers: (next: OfferConfig) => void;
  offerPosts: OwnerOfferPost[];
  addOfferPost: (post: Omit<OwnerOfferPost, 'id' | 'active' | 'createdAt'>) => void;
  toggleOfferPostActive: (id: string) => void;
  removeOfferPost: (id: string) => void;

  // Booking cart & mode
  bookingMode: 'At Parlour' | 'At Home';
  setBookingMode: (mode: 'At Parlour' | 'At Home') => void;
  bookingServices: ServiceItem[];
  toggleBookingService: (service: ServiceItem) => void;
  bookSingleService: (service: ServiceItem, mode?: 'At Parlour' | 'At Home') => void;
  clearBookingServices: () => void;
  preferredStaff: string;
  setPreferredStaff: (name: string) => void;
  appointments: Appointment[];
  createAppointment: (
    apt: Omit<Appointment, 'id' | 'status' | 'createdAt'>,
    forceStatus?: Appointment['status']
  ) => Appointment;
  updateAppointmentStatus: (id: string, status: Appointment['status']) => void;
  updateHomeVisitStatus: (id: string, homeStatus: HomeVisitStatus) => void;

  // Wallet System
  wallets: CustomerWallet[];
  walletRequests: WalletTopupRequest[];
  createWalletTopupRequest: (params: {
    customerName: string;
    phone: string;
    pack: WalletPack;
    paymentMode: string;
    utrRef?: string;
    birthdayMonth?: string;
  }) => WalletTopupRequest;
  approveWalletTopupRequest: (requestId: string) => { ok: boolean; message: string };
  rejectWalletTopupRequest: (requestId: string) => void;
  purchaseWalletPack: (params: {
    customerName: string;
    phone: string;
    email?: string;
    pack: WalletPack;
    paymentMode: string;
    soldByStaff?: string;
    familyMembers?: string[];
    birthdayMonth?: string;
  }) => CustomerWallet;
  deductWalletByStaff: (params: {
    walletId: string;
    amount: number;
    serviceNote: string;
    staffName: string;
    isBridalOrDiscounted?: boolean;
    addStamp?: boolean;
  }) => { ok: boolean; message: string; wallet?: CustomerWallet; maxAllowed?: number };
  adjustWalletByOwner: (params: {
    walletId: string;
    delta: number;
    reason: string;
  }) => { ok: boolean; message: string };
  addFamilyMemberToWallet: (walletId: string, memberName: string) => void;
  applyReferralBonus: (walletId: string, friendName: string) => void;
  revealScratchCard: (walletId: string, prize: string) => void;
  toggleWhatsappOptIn: (walletId: string) => void;
  exportCustomersCsv: () => void;

  // Reviews
  reviews: ReviewItem[];
  submitReview: (params: {
    customerName: string;
    rating: number;
    serviceTag: string;
    comment: string;
  }) => void;

  // Notifications
  notifications: NotificationLog[];
  logNotification: (
    channel: NotificationLog['channel'],
    recipient: string,
    message: string
  ) => void;

  // Toast
  toast: string | null;
  showToast: (msg: string, durationMs?: number) => void;
}

const ParlourContext = createContext<ParlourContextValue | undefined>(undefined);

const STORAGE_KEY = 'mehak_parlour_v12';
const THEME_STORAGE_KEY = 'mehak_theme_v1';

function computeVipTier(totalSpent: number): CustomerWallet['vipTier'] {
  if (totalSpent >= 10000) return 'Diamond';
  if (totalSpent >= 5000) return 'Gold';
  return 'Silver';
}

function addMonthsIso(months: number): string {
  const d = new Date();
  d.setMonth(d.getMonth() + months);
  return d.toISOString().slice(0, 10);
}

function nowTimeStr(): string {
  return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

const VALID_HASH_PAGES: Record<string, PageId> = {
  '': 'home',
  home: 'home',
  services: 'services',
  'home-service': 'home-service',
  bridal: 'bridal',
  wallet: 'wallet',
  memberships: 'memberships',
  book: 'book',
  gallery: 'gallery',
  reviews: 'reviews',
  about: 'about',
  contact: 'contact',
  account: 'account',
  staff: 'staff',
  owner: 'admin',
  admin: 'admin',
};

function pageToHash(page: PageId): string {
  if (page === 'home') return window.location.pathname;
  if (page === 'admin') return '#/owner';
  return `#/${page}`;
}

function getInitialPageFromHash(): PageId {
  const hash = window.location.hash.replace(/^#\/?/, '').replace(/\/$/, '').toLowerCase();
  return VALID_HASH_PAGES[hash] || 'home';
}

export const ParlourProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [currentPage, setCurrentPage] = useState<PageId>(getInitialPageFromHash);
  const [pageHistory, setPageHistory] = useState<PageId[]>(() => [
    getInitialPageFromHash(),
  ]);
  const [studioTheme, setStudioThemeState] = useState<StudioThemeId>(() => {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY) as StudioThemeId | null;
      if (saved && STUDIO_THEMES.some((t) => t.id === saved)) return saved;
    } catch {
      // Ignore storage access errors
    }
    return 'royal-maroon';
  });
  const [selectedServiceCategory, setSelectedServiceCategory] = useState<
    'All' | ServiceCategory
  >('All');
  const [loggedInCustomerPhone, setLoggedInCustomerPhone] = useState<string | null>(null);
  const [isOwnerLoggedIn, setIsOwnerLoggedIn] = useState(false);
  const [customerAuthModalOpen, setCustomerAuthModalOpen] = useState(false);
  const [authPromptReason, setAuthPromptReason] = useState<'general' | 'booking'>('general');
  const [pendingBookingAfterLogin, setPendingBookingAfterLogin] = useState(false);

  const [services, setServices] = useState<ServiceItem[]>(INITIAL_SERVICES);
  const [bridalSlides, setBridalSlides] = useState<BridalSlide[]>(INITIAL_BRIDAL_SLIDES);
  const [staffMembers, setStaffMembers] = useState<StaffMember[]>(STAFF_MEMBERS);
  const [offers, setOffers] = useState<OfferConfig>(INITIAL_OFFERS);
  const [offerPosts, setOfferPosts] = useState<OwnerOfferPost[]>(INITIAL_OFFER_POSTS);
  const [bookingMode, setBookingMode] = useState<'At Parlour' | 'At Home'>('At Parlour');
  const [bookingServices, setBookingServices] = useState<ServiceItem[]>([]);
  const [preferredStaff, setPreferredStaff] = useState<string>('Any Available Stylist');
  const [appointments, setAppointments] = useState<Appointment[]>(INITIAL_APPOINTMENTS);
  const [wallets, setWallets] = useState<CustomerWallet[]>(INITIAL_WALLETS);
  const [walletRequests, setWalletRequests] = useState<WalletTopupRequest[]>([]);
  const [reviews, setReviews] = useState<ReviewItem[]>(INITIAL_REVIEWS);
  const [notifications, setNotifications] = useState<NotificationLog[]>([
    {
      id: 'notif-1',
      timestamp: 'Today, 10:15 AM',
      channel: 'WhatsApp',
      recipient: 'Neha Kapoor (9000000004)',
      message: 'Appointment APT-841 confirmed for Signature Glow Facial + Eyebrow Threading.',
    },
    {
      id: 'notif-2',
      timestamp: 'Today, 11:00 AM',
      channel: 'Staff Alert',
      recipient: 'Pooja Verma (Home Visit)',
      message: 'Home Visit APT-842 in Indiranagar (3-5 km) assigned. Kit checklist verified.',
    },
    {
      id: 'notif-3',
      timestamp: 'Today, 11:05 AM',
      channel: 'Owner Alert',
      recipient: 'MD Fatimah (Owner)',
      message: 'Riya Deshmukh paid ₹5,000 UPI advance for Royal HD Bridal Makeup Package.',
    },
  ]);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed.services) {
          const defaultsById = new Map(INITIAL_SERVICES.map((s) => [s.id, s]));
          setServices(
            (parsed.services as ServiceItem[]).map((s) => {
              const def = defaultsById.get(s.id);
              return def
                ? {
                    ...s,
                    image: def.image,
                    imagePosition: def.imagePosition,
                  }
                : s;
            })
          );
        }
        if (parsed.bridalSlides?.length) setBridalSlides(parsed.bridalSlides);
        if (parsed.staffMembers) setStaffMembers(parsed.staffMembers);
        if (parsed.offers) setOffers(parsed.offers);
        if (parsed.offerPosts?.length) setOfferPosts(parsed.offerPosts);
        if (parsed.appointments) setAppointments(parsed.appointments);
        if (parsed.wallets?.length) setWallets(parsed.wallets);
        if (parsed.walletRequests?.length) setWalletRequests(parsed.walletRequests);
        if (parsed.reviews) {
          const savedIds = new Set((parsed.reviews as ReviewItem[]).map((r) => r.id));
          const missingDefaults = INITIAL_REVIEWS.filter((r) => !savedIds.has(r.id));
          setReviews([...(parsed.reviews as ReviewItem[]), ...missingDefaults]);
        }
        if (parsed.notifications) setNotifications(parsed.notifications);
        if (parsed.loggedInCustomerPhone) {
          setLoggedInCustomerPhone(parsed.loggedInCustomerPhone);
        }
      }
    } catch {
      // Ignore malformed storage
    }
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = studioTheme;
    try {
      localStorage.setItem(THEME_STORAGE_KEY, studioTheme);
    } catch {
      // Ignore quota errors
    }
  }, [studioTheme]);

  const setStudioTheme = (theme: StudioThemeId) => {
    setStudioThemeState(theme);
    const label = STUDIO_THEMES.find((t) => t.id === theme)?.name || theme;
    showToast(`Studio theme switched to ${label}`);
  };

  useEffect(() => {
    const onHashChange = () => {
      const next = getInitialPageFromHash();
      setCurrentPage(next);
      window.scrollTo(0, 0);
    };
    const onPopState = (e: PopStateEvent) => {
      const statePage = (e.state as { page?: PageId } | null)?.page;
      if (statePage) {
        setCurrentPage(statePage);
        window.scrollTo(0, 0);
      } else {
        setCurrentPage(getInitialPageFromHash());
        window.scrollTo(0, 0);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    window.addEventListener('popstate', onPopState);
    return () => {
      window.removeEventListener('hashchange', onHashChange);
      window.removeEventListener('popstate', onPopState);
    };
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          services,
          bridalSlides,
          staffMembers,
          offers,
          offerPosts,
          appointments,
          wallets,
          walletRequests,
          reviews,
          notifications,
          loggedInCustomerPhone,
        })
      );
    } catch {
      // Ignore quota errors
    }
  }, [
    services,
    bridalSlides,
    staffMembers,
    offers,
    offerPosts,
    appointments,
    wallets,
    walletRequests,
    reviews,
    notifications,
    loggedInCustomerPhone,
  ]);

  const showToast = (msg: string, durationMs = 3800) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, durationMs);
  };

  const navigate = (page: PageId) => {
    setCurrentPage(page);
    setPageHistory((prev) =>
      prev[prev.length - 1] === page ? prev : [...prev, page].slice(-12)
    );
    window.history.pushState({ page }, '', pageToHash(page));
    window.scrollTo(0, 0);
  };

  const previousPage =
    pageHistory.length > 1 ? pageHistory[pageHistory.length - 2] : null;

  const goBack = () => {
    if (pageHistory.length > 1) {
      const target = pageHistory[pageHistory.length - 2];
      setPageHistory((prev) => prev.slice(0, -1));
      setCurrentPage(target);
      window.history.replaceState({ page: target }, '', pageToHash(target));
      window.scrollTo(0, 0);
      return;
    }
    navigate('home');
  };

  const navigateToServiceCategory = (cat: 'All' | ServiceCategory) => {
    setSelectedServiceCategory(cat);
    navigate('services');
  };

  const openCustomerAuthModal = (reason: 'general' | 'booking' = 'general') => {
    setAuthPromptReason(reason);
    setCustomerAuthModalOpen(true);
  };

  const closeCustomerAuthModal = () => {
    setCustomerAuthModalOpen(false);
    setPendingBookingAfterLogin(false);
  };

  // Login-first Booking Gate
  const requestBooking = (mode?: 'At Parlour' | 'At Home') => {
    if (mode) setBookingMode(mode);
    if (!loggedInCustomerPhone && !isOwnerLoggedIn) {
      setPendingBookingAfterLogin(true);
      openCustomerAuthModal('booking');
      return;
    }
    navigate('book');
  };

  const loggedInCustomerWallet = loggedInCustomerPhone
    ? wallets.find((w) => w.phone === loggedInCustomerPhone) || null
    : null;

  const loginOwnerWithPhone = async (
    rawPhone: string,
    preVerified = false
  ): Promise<boolean> => {
    const cleanPhone = normalizePhone(rawPhone);
    const validPhone = preVerified || (await verifyOwnerPhone(cleanPhone));
    if (validPhone) {
      setIsOwnerLoggedIn(true);
      setCustomerAuthModalOpen(false);
      setPendingBookingAfterLogin(false);
      navigate('admin');
      showToast(`Welcome, Owner ${PARLOUR_INFO.ownerName}!`);
      return true;
    }
    return false;
  };

  const loginCustomerWithPhone = async (
    rawPhone: string,
    name?: string
  ): Promise<CustomerWallet | null> => {
    const cleanPhone = normalizePhone(rawPhone);

    // Protect owner portal: never auto-elevate to owner from customer helper
    if (await verifyOwnerPhone(cleanPhone)) {
      return null;
    }

    const existing = wallets.find((w) => w.phone === cleanPhone);
    let activeProfile: CustomerWallet;

    if (existing) {
      setLoggedInCustomerPhone(cleanPhone);
      activeProfile = existing;
      showToast(`Welcome back, ${existing.customerName}!`);
    } else {
      const displayName = name?.trim() || 'Guest Customer';
      const prefix = displayName.split(' ')[0].toUpperCase().slice(0, 6) || 'MEHAK';
      const created: CustomerWallet = {
        id: `MBP-WLT-${Math.floor(3000 + Math.random() * 6900)}`,
        customerName: displayName,
        phone: cleanPhone,
        balance: 0,
        totalSpent: 0,
        stamps: 0,
        points: 0,
        vipTier: 'Silver',
        expiryDate: addMonthsIso(6),
        daysToExpiry: 180,
        familyMembers: [displayName],
        birthdayMonth: 'December',
        referralCode: `${prefix}200`,
        skinType: 'Normal · New Customer',
        hairType: 'Natural',
        allergies: 'None reported',
        favouriteStaff: 'Any Available Stylist',
        lastVisitDate: new Date().toISOString().slice(0, 10),
        inactiveDays: 0,
        nextDueService: 'First Glow Facial',
        nextDueDate: addMonthsIso(1),
        whatsappOptIn: true,
        transactions: [],
      };
      setWallets((prev) => [created, ...prev]);
      setLoggedInCustomerPhone(cleanPhone);
      activeProfile = created;
      showToast(`Logged in with ${formatDisplayPhone(cleanPhone)}!`);
    }

    setCustomerAuthModalOpen(false);
    if (pendingBookingAfterLogin) {
      setPendingBookingAfterLogin(false);
      navigate('book');
    }
    return activeProfile;
  };

  const logoutCustomer = () => {
    setLoggedInCustomerPhone(null);
    setBookingServices([]);
    if (currentPage === 'account') {
      navigate('home');
    }
    showToast('Signed out safely. We look forward to welcoming you again!');
  };

  const logoutOwner = () => {
    setIsOwnerLoggedIn(false);
    navigate('home');
    showToast('Owner logged out.');
  };

  const logNotification = (
    channel: NotificationLog['channel'],
    recipient: string,
    message: string
  ) => {
    const entry: NotificationLog = {
      id: `notif-${Date.now()}`,
      timestamp: nowTimeStr(),
      channel,
      recipient,
      message,
    };
    setNotifications((prev) => [entry, ...prev].slice(0, 40));
  };

  const addBridalSlide = (slide: Omit<BridalSlide, 'id'>) => {
    const next: BridalSlide = {
      ...slide,
      id: `slide-${Date.now()}`,
    };
    setBridalSlides((prev) => [next, ...prev]);
    showToast('Added new bridal photo to rotating showcase!');
  };

  const removeBridalSlide = (id: string) => {
    setBridalSlides((prev) => (prev.length > 1 ? prev.filter((s) => s.id !== id) : prev));
    showToast('Removed slide from bridal showcase.');
  };

  const addOfferPost = (
    post: Omit<OwnerOfferPost, 'id' | 'active' | 'createdAt'>
  ) => {
    const next: OwnerOfferPost = {
      ...post,
      id: `ad-${Date.now()}`,
      active: true,
      createdAt: 'Just posted by MD Fatimah',
    };
    setOfferPosts((prev) => [next, ...prev]);
    logNotification(
      'Owner Alert',
      'Website Showcase',
      `New live offer posted: "${next.title}" (${next.promoTag}).`
    );
    showToast(`Published "${next.title}" live on the Customer Website!`);
  };

  const toggleOfferPostActive = (id: string) => {
    setOfferPosts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, active: !p.active } : p))
    );
    showToast('Offer visibility updated live.');
  };

  const removeOfferPost = (id: string) => {
    setOfferPosts((prev) => prev.filter((p) => p.id !== id));
    showToast('Offer post removed.');
  };

  const addService = (service: Omit<ServiceItem, 'id'>) => {
    const newItem: ServiceItem = {
      ...service,
      id: `srv-custom-${Date.now()}`,
      price: Math.max(0, service.price),
      durationMins: Math.max(5, service.durationMins),
      image: service.image.trim() || '/images/facial-glow.jpg',
    };
    setServices((prev) => [newItem, ...prev]);
    showToast(`Added "${newItem.name}" live to Services & Booking.`);
  };

  const updateService = (
    serviceId: string,
    patch: Partial<Omit<ServiceItem, 'id'>>
  ) => {
    setServices((prev) =>
      prev.map((s) => (s.id === serviceId ? { ...s, ...patch } : s))
    );
    showToast('Service updated live across Parlour & Home menus.');
  };

  const deleteService = (serviceId: string) => {
    setServices((prev) => prev.filter((s) => s.id !== serviceId));
    setBookingServices((prev) => prev.filter((s) => s.id !== serviceId));
    showToast('Service removed from menu.');
  };

  const updateServicePrice = (serviceId: string, newPrice: number) => {
    setServices((prev) =>
      prev.map((s) => (s.id === serviceId ? { ...s, price: Math.max(0, newPrice) } : s))
    );
    showToast('Service price updated live across Parlour & Home menus.');
  };

  const addStaffMember = (member: {
    name: string;
    role: string;
    experience: string;
    specialty: string;
    commissionRate: number;
  }) => {
    const created: StaffMember = {
      id: `stf-${Date.now()}`,
      name: member.name.trim(),
      role: member.role.trim() || 'Beauty Specialist',
      experience: member.experience.trim() || '3+ Years',
      specialty: member.specialty.trim() || 'Skin, Hair & Grooming',
      rating: 5.0,
      completedServices: 0,
      monthlyRevenue: 0,
      commissionRate: Math.max(0, Math.min(50, member.commissionRate || 10)),
      walletCardsSold: 0,
      onLeave: false,
      homeServiceCertified: true,
      image: '/images/facial-glow.jpg',
    };
    setStaffMembers((prev) => [...prev, created]);
    showToast(`Added specialist "${created.name}" to your team.`);
  };

  const removeStaffMember = (staffId: string) => {
    setStaffMembers((prev) => prev.filter((st) => st.id !== staffId));
    showToast('Staff specialist removed.');
  };

  const exportStudioBackup = () => {
    const backup = {
      exportedAt: new Date().toISOString(),
      services,
      staffMembers,
      wallets,
      walletRequests,
      appointments,
      offers,
      offerPosts,
      bridalSlides,
      reviews,
    };
    const blob = new Blob([JSON.stringify(backup, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `mehak-studio-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Full studio JSON backup downloaded.');
  };

  const toggleStaffLeave = (staffId: string) => {
    setStaffMembers((prev) =>
      prev.map((st) => (st.id === staffId ? { ...st, onLeave: !st.onLeave } : st))
    );
    showToast('Staff availability updated—booking slots adjusted automatically.');
  };

  const updateOffers = (next: OfferConfig) => {
    setOffers(next);
    showToast('Offers & promotions updated live.');
  };

  const toggleBookingService = (service: ServiceItem) => {
    setBookingServices((prev) => {
      const exists = prev.some((s) => s.id === service.id);
      return exists ? prev.filter((s) => s.id !== service.id) : [...prev, service];
    });
  };

  const bookSingleService = (
    service: ServiceItem,
    mode?: 'At Parlour' | 'At Home'
  ) => {
    const targetMode =
      mode || (service.availability === 'At Parlour' ? 'At Parlour' : bookingMode);
    setBookingServices((prev) =>
      prev.some((s) => s.id === service.id) ? prev : [...prev, service]
    );
    requestBooking(targetMode);
  };

  const clearBookingServices = () => setBookingServices([]);

  const createAppointment = (
    apt: Omit<Appointment, 'id' | 'status' | 'createdAt'>,
    forceStatus?: Appointment['status']
  ): Appointment => {
    const status: Appointment['status'] = forceStatus || 'Confirmed';
    const cleanPhone = normalizePhone(apt.phone);
    const created: Appointment = {
      ...apt,
      phone: cleanPhone || apt.phone,
      id: `APT-${Math.floor(850 + Math.random() * 900)}`,
      status,
      homeStatus: apt.bookingType === 'At Home' ? 'Scheduled' : undefined,
      createdAt: new Date().toLocaleString(),
    };
    setAppointments((prev) => [created, ...prev]);
    setBookingServices([]);

    if (!loggedInCustomerPhone && cleanPhone.length >= 7) {
      const existing = wallets.find((w) => w.phone === cleanPhone);
      if (existing) {
        setLoggedInCustomerPhone(cleanPhone);
      } else {
        void loginCustomerWithPhone(cleanPhone, apt.customerName);
      }
    }

    const activeW = wallets.find((w) => w.phone === cleanPhone) || loggedInCustomerWallet;
    if (
      status === 'Confirmed' &&
      (apt.paymentMethod === 'Wallet Balance' ||
        apt.paymentMethod === 'Split Wallet + UPI') &&
      activeW
    ) {
      const hasBridal = apt.services.some((s) => s.isBridalOrDiscounted);
      const maxWalletCap = hasBridal ? Math.floor(apt.totalAmount * 0.5) : apt.totalAmount;
      const toDeduct = Math.min(activeW.balance, maxWalletCap);
      if (toDeduct > 0) {
        deductWalletByStaff({
          walletId: activeW.id,
          amount: toDeduct,
          serviceNote: `${apt.bookingType}: ${apt.services.map((s) => s.name).join(', ')}`,
          staffName: 'Online Booking',
          isBridalOrDiscounted: false,
          addStamp: true,
        });
      }
    }

    const serviceNames = apt.services.map((s) => s.name).join(', ');
    logNotification(
      'WhatsApp',
      `${apt.customerName} (${cleanPhone})`,
      status === 'Waitlist'
        ? `Added to Waitlist (${created.id}) for ${apt.date} ${apt.timeSlot}.`
        : `${apt.bookingType} Booking ${created.id} confirmed for ${serviceNames} on ${apt.date} at ${apt.timeSlot}.`
    );
    logNotification(
      'Staff Alert',
      apt.staffName,
      `New ${apt.bookingType} slot ${created.id} assigned on ${apt.date} at ${apt.timeSlot}.`
    );
    logNotification(
      'Owner Alert',
      'MD Fatimah (Owner)',
      `New ${apt.bookingType} booking ${created.id} by ${apt.customerName} (₹${apt.totalAmount.toLocaleString('en-IN')}).`
    );

    return created;
  };

  const updateAppointmentStatus = (id: string, status: Appointment['status']) => {
    setAppointments((prev) =>
      prev.map((a) => (a.id === id ? { ...a, status } : a))
    );
    showToast(`Appointment ${id} updated to ${status}.`);
  };

  const updateHomeVisitStatus = (id: string, homeStatus: HomeVisitStatus) => {
    setAppointments((prev) =>
      prev.map((a) =>
        a.id === id
          ? {
              ...a,
              homeStatus,
              status: homeStatus === 'Completed' ? 'Completed' : a.status,
            }
          : a
      )
    );
    const target = appointments.find((a) => a.id === id);
    if (target) {
      logNotification(
        'WhatsApp',
        `${target.customerName} (${target.phone})`,
        `Home Service Update (${target.id}): Staff ${target.staffName} status is now "${homeStatus}".`
      );
    }
    showToast(`Home visit ${id} marked as "${homeStatus}".`);
  };

  const createWalletTopupRequest = ({
    customerName,
    phone,
    pack,
    paymentMode,
    utrRef,
    birthdayMonth,
  }: {
    customerName: string;
    phone: string;
    pack: WalletPack;
    paymentMode: string;
    utrRef?: string;
    birthdayMonth?: string;
  }): WalletTopupRequest => {
    const cleanPhone = normalizePhone(phone) || phone;
    const reqId = `PAY-REQ-${Math.floor(1000 + Math.random() * 8999)}`;
    const req: WalletTopupRequest = {
      id: reqId,
      customerName: customerName.trim(),
      phone: cleanPhone,
      packId: pack.id,
      packName: pack.name,
      payAmount: pack.payAmount,
      creditAmount: pack.creditAmount,
      expiryMonths: pack.expiryMonths,
      paymentMode,
      utrRef: utrRef?.trim() || undefined,
      birthdayMonth: birthdayMonth || 'December',
      status: 'Pending Verification',
      createdAt: `${new Date().toISOString().slice(0, 10)} ${nowTimeStr()}`,
    };

    // IMPORTANT: Never credit wallet.balance until payment is verified by gateway or Owner!
    setWalletRequests((prev) => [req, ...prev]);

    const existing = wallets.find((w) => w.phone === cleanPhone);
    if (!existing) {
      const firstName =
        customerName.trim().split(' ')[0].toUpperCase().slice(0, 6) || 'MEHAK';
      const emptyProfile: CustomerWallet = {
        id: `MBP-WLT-${Math.floor(2100 + Math.random() * 7800)}`,
        customerName: customerName.trim(),
        phone: cleanPhone,
        balance: 0,
        totalSpent: 0,
        stamps: 0,
        points: 0,
        vipTier: 'Silver',
        expiryDate: addMonthsIso(6),
        daysToExpiry: 180,
        familyMembers: [customerName.trim()],
        birthdayMonth: birthdayMonth || 'December',
        referralCode: `${firstName}200`,
        skinType: 'Normal · Consultation pending',
        hairType: 'Natural',
        allergies: 'None reported',
        favouriteStaff: 'MD Fatimah',
        lastVisitDate: new Date().toISOString().slice(0, 10),
        inactiveDays: 0,
        whatsappOptIn: true,
        transactions: [],
      };
      setWallets((prev) => [emptyProfile, ...prev]);
    }
    setLoggedInCustomerPhone(cleanPhone);
    logNotification(
      'Owner Alert',
      'MD Fatimah (Owner)',
      `Pending Wallet Payment Request ${req.id}: ${req.customerName} (${req.phone}) requested ${pack.name} (Pay ₹${pack.payAmount} → ₹${pack.creditAmount})${
        req.utrRef ? ` · UTR: ${req.utrRef}` : ''
      }. Balance NOT credited yet.`
    );
    showToast(`Payment request ${req.id} submitted. Balance credits after verification.`);
    return req;
  };

  const approveWalletTopupRequest = (
    requestId: string
  ): { ok: boolean; message: string } => {
    if (!isOwnerLoggedIn) {
      return { ok: false, message: 'Only Owner can approve wallet payment requests.' };
    }
    const target = walletRequests.find((r) => r.id === requestId);
    if (!target || target.status !== 'Pending Verification') {
      return { ok: false, message: 'Request not found or already processed.' };
    }

    const pack: WalletPack = {
      id: target.packId,
      name: target.packName,
      payAmount: target.payAmount,
      creditAmount: target.creditAmount,
      bonusAmount: Math.max(0, target.creditAmount - target.payAmount),
      expiryMonths: target.expiryMonths,
      perks: [],
    };

    purchaseWalletPack({
      customerName: target.customerName,
      phone: target.phone,
      pack,
      paymentMode: `${target.paymentMode}${
        target.utrRef ? ` (UTR: ${target.utrRef})` : ''
      } · Verified by Owner`,
      birthdayMonth: target.birthdayMonth,
    });

    setWalletRequests((prev) =>
      prev.map((r) =>
        r.id === requestId
          ? {
              ...r,
              status: 'Approved',
              reviewedAt: `${new Date().toISOString().slice(0, 10)} ${nowTimeStr()}`,
            }
          : r
      )
    );
    showToast(`Approved ${requestId}! ₹${target.creditAmount.toLocaleString('en-IN')} credited.`);
    return {
      ok: true,
      message: `Credited ₹${target.creditAmount.toLocaleString('en-IN')} to ${target.customerName}.`,
    };
  };

  const rejectWalletTopupRequest = (requestId: string) => {
    if (!isOwnerLoggedIn) return;
    setWalletRequests((prev) =>
      prev.map((r) =>
        r.id === requestId && r.status === 'Pending Verification'
          ? {
              ...r,
              status: 'Rejected',
              reviewedAt: `${new Date().toISOString().slice(0, 10)} ${nowTimeStr()}`,
            }
          : r
      )
    );
    showToast(`Payment request ${requestId} rejected. No wallet credit added.`);
  };

  const purchaseWalletPack = ({
    customerName,
    phone,
    email,
    pack,
    paymentMode,
    soldByStaff,
    familyMembers,
    birthdayMonth,
  }: {
    customerName: string;
    phone: string;
    email?: string;
    pack: WalletPack;
    paymentMode: string;
    soldByStaff?: string;
    familyMembers?: string[];
    birthdayMonth?: string;
  }): CustomerWallet => {
    const cleanPhone = normalizePhone(phone) || phone;
    const existing = wallets.find((w) => w.phone === cleanPhone);

    if (soldByStaff) {
      setStaffMembers((prev) =>
        prev.map((st) =>
          st.name === soldByStaff
            ? { ...st, walletCardsSold: st.walletCardsSold + 1 }
            : st
        )
      );
    }

    if (existing) {
      const updated: CustomerWallet = {
        ...existing,
        customerName: customerName || existing.customerName,
        balance: existing.balance + pack.creditAmount,
        expiryDate: addMonthsIso(pack.expiryMonths),
        daysToExpiry: pack.expiryMonths * 30,
        points: existing.points + Math.round(pack.payAmount / 20),
        vipTier: computeVipTier(existing.totalSpent + pack.payAmount),
        transactions: [
          {
            id: `tx-${Date.now()}`,
            date: new Date().toISOString().slice(0, 10),
            time: nowTimeStr(),
            type: 'purchase',
            description: `${pack.name} (Paid ₹${pack.payAmount.toLocaleString('en-IN')} → ₹${pack.creditAmount.toLocaleString('en-IN')} Credit)`,
            amount: pack.creditAmount,
            performedBy: soldByStaff ? `${paymentMode} · Sold by ${soldByStaff}` : paymentMode,
          },
          ...existing.transactions,
        ],
      };
      setWallets((prev) => prev.map((w) => (w.id === existing.id ? updated : w)));
      setLoggedInCustomerPhone(cleanPhone);
      logNotification(
        'WhatsApp',
        `${updated.customerName} (${updated.phone})`,
        `Wallet topped up! Added ₹${pack.creditAmount.toLocaleString('en-IN')}. New balance: ₹${updated.balance.toLocaleString('en-IN')}.`
      );
      return updated;
    }

    const firstName = customerName.trim().split(' ')[0].toUpperCase().slice(0, 6) || 'MEHAK';
    const newWallet: CustomerWallet = {
      id: `MBP-WLT-${Math.floor(2100 + Math.random() * 7800)}`,
      customerName: customerName.trim(),
      phone: cleanPhone,
      email,
      balance: pack.creditAmount,
      totalSpent: pack.payAmount,
      stamps: 1,
      points: Math.round(pack.payAmount / 20),
      vipTier: computeVipTier(pack.payAmount),
      expiryDate: addMonthsIso(pack.expiryMonths),
      daysToExpiry: pack.expiryMonths * 30,
      familyMembers:
        familyMembers && familyMembers.length > 0
          ? familyMembers
          : [customerName.trim()],
      birthdayMonth: birthdayMonth || 'December',
      referralCode: `${firstName}200`,
      skinType: 'Normal · Consultation pending',
      hairType: 'Natural',
      allergies: 'None reported',
      favouriteStaff: soldByStaff || 'MD Fatimah',
      lastVisitDate: new Date().toISOString().slice(0, 10),
      inactiveDays: 0,
      nextDueService: 'Signature Glow Facial',
      nextDueDate: addMonthsIso(1),
      whatsappOptIn: true,
      scratchRewardAvailable: '₹100 Off Next Hair Spa (Scratch Card)',
      transactions: [
        {
          id: `tx-${Date.now()}`,
          date: new Date().toISOString().slice(0, 10),
          time: nowTimeStr(),
          type: 'purchase',
          description: `${pack.name} (Paid ₹${pack.payAmount.toLocaleString('en-IN')} → ₹${pack.creditAmount.toLocaleString('en-IN')} Credit)`,
          amount: pack.creditAmount,
          performedBy: soldByStaff ? `${paymentMode} · Sold by ${soldByStaff}` : paymentMode,
        },
      ],
    };

    setWallets((prev) => [newWallet, ...prev]);
    setLoggedInCustomerPhone(cleanPhone);
    logNotification(
      'WhatsApp',
      `${newWallet.customerName} (${newWallet.phone})`,
      `Your Mehak Beauty Parlour Wallet Super Card (${newWallet.id}) is live with ₹${newWallet.balance.toLocaleString('en-IN')} credit!`
    );
    logNotification(
      'Owner Alert',
      'MD Fatimah (Owner)',
      `New Wallet Card sold to ${newWallet.customerName}: Paid ₹${pack.payAmount.toLocaleString('en-IN')} (${paymentMode}).`
    );
    return newWallet;
  };

  const deductWalletByStaff = ({
    walletId,
    amount,
    serviceNote,
    staffName,
    isBridalOrDiscounted = false,
    addStamp = true,
  }: {
    walletId: string;
    amount: number;
    serviceNote: string;
    staffName: string;
    isBridalOrDiscounted?: boolean;
    addStamp?: boolean;
  }): { ok: boolean; message: string; wallet?: CustomerWallet; maxAllowed?: number } => {
    if (amount <= 0 || Number.isNaN(amount)) {
      return { ok: false, message: 'Enter a valid positive bill amount.' };
    }
    const target = wallets.find((w) => w.id === walletId);
    if (!target) {
      return { ok: false, message: 'Wallet ID not found.' };
    }

    const deductAmount = isBridalOrDiscounted ? Math.floor(amount * 0.5) : amount;
    const remainingCashUpi = isBridalOrDiscounted ? amount - deductAmount : 0;

    if (target.balance < deductAmount) {
      return {
        ok: false,
        message: `Insufficient wallet balance (Available: ₹${target.balance.toLocaleString('en-IN')}, Needed: ₹${deductAmount.toLocaleString('en-IN')}).`,
      };
    }

    const nextStamps = addStamp ? (target.stamps >= 10 ? 1 : target.stamps + 1) : target.stamps;
    const earnedPoints = Math.max(5, Math.round(amount / 25));
    const nextSpent = target.totalSpent + amount;

    const updated: CustomerWallet = {
      ...target,
      balance: target.balance - deductAmount,
      totalSpent: nextSpent,
      stamps: nextStamps,
      points: target.points + earnedPoints,
      vipTier: computeVipTier(nextSpent),
      lastVisitDate: new Date().toISOString().slice(0, 10),
      inactiveDays: 0,
      scratchRewardAvailable: 'Scratch & Win Unlocked for Next Visit!',
      transactions: [
        {
          id: `tx-${Date.now()}`,
          date: new Date().toISOString().slice(0, 10),
          time: nowTimeStr(),
          type: 'deduct',
          description: isBridalOrDiscounted
            ? `${serviceNote} (50% Wallet Cap: ₹${deductAmount} wallet + ₹${remainingCashUpi} cash/UPI)`
            : serviceNote || 'Parlour Service Billing',
          amount: -deductAmount,
          performedBy: `${staffName}`,
        },
        ...target.transactions,
      ],
    };

    setWallets((prev) => prev.map((w) => (w.id === walletId ? updated : w)));
    logNotification(
      'Wallet Update',
      `${updated.customerName} (${updated.phone})`,
      `₹${deductAmount.toLocaleString('en-IN')} deducted (${serviceNote}). New balance: ₹${updated.balance.toLocaleString('en-IN')}.`
    );

    return {
      ok: true,
      message: isBridalOrDiscounted
        ? `Profit Protection Applied: Deducted ₹${deductAmount.toLocaleString('en-IN')} (50%) from wallet; collect ₹${remainingCashUpi.toLocaleString('en-IN')} via Cash/UPI. New balance: ₹${updated.balance.toLocaleString('en-IN')}.`
        : `Deducted ₹${deductAmount.toLocaleString('en-IN')}! New balance: ₹${updated.balance.toLocaleString('en-IN')}.`,
      wallet: updated,
    };
  };

  const adjustWalletByOwner = ({
    walletId,
    delta,
    reason,
  }: {
    walletId: string;
    delta: number;
    reason: string;
  }): { ok: boolean; message: string } => {
    const target = wallets.find((w) => w.id === walletId);
    if (!target) return { ok: false, message: 'Customer wallet not found.' };
    const nextBalance = Math.max(0, target.balance + delta);
    const updated: CustomerWallet = {
      ...target,
      balance: nextBalance,
      transactions: [
        {
          id: `tx-${Date.now()}`,
          date: new Date().toISOString().slice(0, 10),
          time: nowTimeStr(),
          type: 'owner_adjust',
          description: reason || 'Owner Authorized Adjustment',
          amount: delta,
          performedBy: 'Owner (MD Fatimah)',
        },
        ...target.transactions,
      ],
    };
    setWallets((prev) => prev.map((w) => (w.id === walletId ? updated : w)));
    showToast(`Owner adjusted ${target.customerName}'s wallet to ₹${nextBalance.toLocaleString('en-IN')}.`);
    return { ok: true, message: 'Updated successfully.' };
  };

  const addFamilyMemberToWallet = (walletId: string, memberName: string) => {
    const trimmed = memberName.trim();
    if (!trimmed) return;
    setWallets((prev) =>
      prev.map((w) =>
        w.id === walletId && !w.familyMembers.includes(trimmed)
          ? { ...w, familyMembers: [...w.familyMembers, trimmed] }
          : w
      )
    );
    showToast(`${trimmed} added to shared family wallet!`);
  };

  const applyReferralBonus = (walletId: string, friendName: string) => {
    const reward = offers.referralRewardAmount;
    setWallets((prev) =>
      prev.map((w) =>
        w.id === walletId
          ? {
              ...w,
              balance: w.balance + reward,
              points: w.points + 50,
              transactions: [
                {
                  id: `tx-${Date.now()}`,
                  date: new Date().toISOString().slice(0, 10),
                  time: nowTimeStr(),
                  type: 'referral',
                  description: `Referral Bonus — Invited ${friendName}`,
                  amount: reward,
                  performedBy: 'Referral Program',
                },
                ...w.transactions,
              ],
            }
          : w
      )
    );
    showToast(`₹${reward} referral credit added to your wallet!`);
  };

  const revealScratchCard = (walletId: string, prize: string) => {
    setWallets((prev) =>
      prev.map((w) =>
        w.id === walletId
          ? {
              ...w,
              scratchRewardAvailable: prize,
              transactions: [
                {
                  id: `tx-${Date.now()}`,
                  date: new Date().toISOString().slice(0, 10),
                  time: nowTimeStr(),
                  type: 'scratch',
                  description: `Scratch Card Unlocked (Next Visit): ${prize}`,
                  amount: 0,
                  performedBy: 'Loyalty Engine',
                },
                ...w.transactions,
              ],
            }
          : w
      )
    );
    showToast(`Scratch Card revealed: "${prize}" — usable on your next visit!`);
  };

  const toggleWhatsappOptIn = (walletId: string) => {
    setWallets((prev) =>
      prev.map((w) =>
        w.id === walletId ? { ...w, whatsappOptIn: !w.whatsappOptIn } : w
      )
    );
    showToast('WhatsApp offer permission updated.');
  };

  const exportCustomersCsv = () => {
    const headers = [
      'WalletID',
      'CustomerName',
      'Phone',
      'Balance',
      'VIPTier',
      'Stamps',
      'Points',
      'TotalSpent',
      'SkinType',
      'HairType',
      'Allergies',
      'FavouriteStaff',
      'LastVisit',
      'InactiveDays',
      'WhatsAppOptIn',
    ];
    const rows = wallets.map((w) =>
      [
        w.id,
        `"${w.customerName}"`,
        w.phone,
        w.balance,
        w.vipTier,
        w.stamps,
        w.points,
        w.totalSpent,
        `"${w.skinType}"`,
        `"${w.hairType}"`,
        `"${w.allergies}"`,
        `"${w.favouriteStaff}"`,
        w.lastVisitDate,
        w.inactiveDays,
        w.whatsappOptIn,
      ].join(',')
    );
    const csv = [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `mehak-parlour-customers-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Customer database CSV exported!');
  };

  const submitReview = ({
    customerName,
    rating,
    serviceTag,
    comment,
  }: {
    customerName: string;
    rating: number;
    serviceTag: string;
    comment: string;
  }) => {
    const newRev: ReviewItem = {
      id: `rev-${Date.now()}`,
      customerName: customerName.trim(),
      rating,
      serviceTag,
      date: 'Just now',
      comment: comment.trim(),
      source: 'Website',
      verified: true,
    };
    setReviews((prev) => [newRev, ...prev]);

    if (loggedInCustomerWallet) {
      const reward = offers.reviewRewardAmount;
      setWallets((prev) =>
        prev.map((w) =>
          w.id === loggedInCustomerWallet.id
            ? {
                ...w,
                balance: w.balance + reward,
                transactions: [
                  {
                    id: `tx-${Date.now()}`,
                    date: new Date().toISOString().slice(0, 10),
                    time: nowTimeStr(),
                    type: 'reward',
                    description: `Google/Website Review Reward (+₹${reward})`,
                    amount: reward,
                    performedBy: 'Auto Reward',
                  },
                  ...w.transactions,
                ],
              }
            : w
        )
      );
      showToast(
        `Thank you! ₹${reward} credit added to your Wallet (${loggedInCustomerWallet.phone}).`
      );
    } else {
      showToast('Thank you for your review! Login with your phone number to claim ₹50 wallet credit.');
    }
  };

  return (
    <ParlourContext.Provider
      value={{
        currentPage,
        navigate,
        previousPage,
        goBack,
        studioTheme,
        setStudioTheme,
        selectedServiceCategory,
        setSelectedServiceCategory,
        navigateToServiceCategory,
        loggedInCustomerPhone,
        loggedInCustomerWallet,
        isOwnerLoggedIn,
        customerAuthModalOpen,
        authPromptReason,
        openCustomerAuthModal,
        closeCustomerAuthModal,
        loginCustomerWithPhone,
        loginOwnerWithPhone,
        logoutCustomer,
        logoutOwner,
        requestBooking,
        bridalSlides,
        addBridalSlide,
        removeBridalSlide,
        services,
        addService,
        updateService,
        deleteService,
        updateServicePrice,
        staffMembers,
        addStaffMember,
        removeStaffMember,
        toggleStaffLeave,
        exportStudioBackup,
        offers,
        updateOffers,
        offerPosts,
        addOfferPost,
        toggleOfferPostActive,
        removeOfferPost,
        bookingMode,
        setBookingMode,
        bookingServices,
        toggleBookingService,
        bookSingleService,
        clearBookingServices,
        preferredStaff,
        setPreferredStaff,
        appointments,
        createAppointment,
        updateAppointmentStatus,
        updateHomeVisitStatus,
        wallets,
        walletRequests,
        createWalletTopupRequest,
        approveWalletTopupRequest,
        rejectWalletTopupRequest,
        purchaseWalletPack,
        deductWalletByStaff,
        adjustWalletByOwner,
        addFamilyMemberToWallet,
        applyReferralBonus,
        revealScratchCard,
        toggleWhatsappOptIn,
        exportCustomersCsv,
        reviews,
        submitReview,
        notifications,
        logNotification,
        toast,
        showToast,
      }}
    >
      {children}
    </ParlourContext.Provider>
  );
};

export function useParlour() {
  const ctx = useContext(ParlourContext);
  if (!ctx) throw new Error('useParlour must be used inside ParlourProvider');
  return ctx;
}
