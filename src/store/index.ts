import { create } from 'zustand';
import { 
  UserProfile, 
  Equipment, 
  EquipmentStatus, 
  ServiceRequest, 
  CommunityPost, 
  CommunityComment, 
  Order, 
  ParkingRecord,
  OrderFulfillmentStatus,
  ClientRequirement,
  EquipmentQuote,
  OrderROIAnalytics,
  MaintenanceRecord,
  SparePartRFQ,
  UnusedSpareInventory,
  PartsManualRequest,
  SharedTransportListing,
  ServiceCentre,
  OperatingAlert,
  EquipmentLesson
} from '../types';
import { sanitizeContent } from '../services/moderation';
import { generateAlias } from '../services/aliasGenerator';
import i18n from '../services/i18n';

export interface GlobalAlertConfig {
  visible: boolean;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'danger';
  confirmText?: string;
  onConfirm?: () => void;
}

interface AppState {
  // Global Dark Modal Alert
  globalAlert: GlobalAlertConfig;
  showAlert: (
    title: string, 
    message: string, 
    type?: 'info' | 'success' | 'warning' | 'danger', 
    onConfirm?: () => void,
    confirmText?: string
  ) => void;
  hideAlert: () => void;

  // Localization & Auth
  language: 'en' | 'hi';
  setLanguage: (lang: 'en' | 'hi') => void;
  user: UserProfile | null;
  isAuthenticated: boolean;
  isGuestTeaser: boolean;
  login: (phone: string) => void;
  loginWithEmail: (email: string, password: string) => boolean;
  loginWithGoogle: () => void;
  resetPasswordWithOtp: (email: string, otp: string, newPassword: string) => boolean;
  logout: () => void;
  continueAsGuest: () => void;
  updateUserAlias: (alias: string) => void;
  submitKYC: (data: Partial<UserProfile>) => void;
  setKycStatusByAdmin: (userId: string, status: UserProfile['kycStatus'], reason?: string) => void;

  // Equipment & Maintenance Fleet
  equipmentList: Equipment[];
  addEquipment: (equipment: Omit<Equipment, 'id' | 'createdAt' | 'ownerId' | 'currentHours' | 'compliance'> & Partial<Pick<Equipment, 'currentHours' | 'compliance'>>) => void;
  updateEquipmentStatus: (id: string, status: EquipmentStatus) => void;
  maintenanceRecords: Record<string, MaintenanceRecord[]>; // eqId -> records
  addMaintenanceRecord: (record: Omit<MaintenanceRecord, 'id'>) => void;
  serviceRequests: ServiceRequest[];
  createServiceRequest: (req: Omit<ServiceRequest, 'id' | 'createdAt' | 'status'>) => void;
  updateServiceRequestStatus: (id: string, status: ServiceRequest['status'], techContact?: { name: string; phone: string }) => void;

  // Community & Trust Engine
  posts: CommunityPost[];
  comments: Record<string, CommunityComment[]>;
  createPost: (title: string, content: string, category: CommunityPost['category']) => CommunityPost;
  addComment: (postId: string, content: string) => CommunityComment;
  togglePostLike: (postId: string) => void;
  deletePostByAdmin: (postId: string) => void;

  // Orders Fulfillment & Financial ROI
  orders: Order[];
  updateOrderMilestone: (orderId: string, milestone: OrderFulfillmentStatus) => void;
  orderRoiList: OrderROIAnalytics[];

  // Quotes & Requirements Tenders
  openRequirements: ClientRequirement[];
  quotes: EquipmentQuote[];
  submitQuote: (quote: Omit<EquipmentQuote, 'id' | 'status' | 'submittedAt'>) => void;

  // Spare Parts Hub & Manuals
  sparePartRFQs: SparePartRFQ[];
  createSpareRFQ: (rfq: Omit<SparePartRFQ, 'id' | 'status' | 'createdAt'>) => void;
  unusedSparesList: UnusedSpareInventory[];
  listUnusedSpare: (spare: Omit<UnusedSpareInventory, 'id' | 'isAvailable' | 'createdAt'>) => void;
  partsManualRequests: PartsManualRequest[];
  requestPartsManual: (make: string, model: string, year: number) => void;

  // Shared Transport Logistics
  sharedTransports: SharedTransportListing[];

  // Service Centres, Maps & Alerts
  serviceCentres: ServiceCentre[];
  operatingAlerts: OperatingAlert[];

  // Equipment Lessons & Gamification
  lessons: EquipmentLesson[];
  userRewardPoints: number;
  completeLessonQuiz: (lessonId: string, earnedPoints: number) => void;

  // Parking Staging Yards
  parkingRecords: ParkingRecord[];
  checkInToParking: (equipmentId: string, yardName: string, city: string, slotNumber: string) => void;
  checkOutFromParking: (recordId: string) => void;
}

const INITIAL_USER: UserProfile = {
  id: 'usr-rigr-owner-001',
  phoneNumber: '+91 98201 12345',
  email: 'rajesh.owner@apexheavylift.com',
  role: 'owner',
  aliasName: 'IronCrane42',
  realName: 'Rajesh Sharma',
  businessName: 'Apex Heavy Lift & Earthmovers Pvt Ltd',
  businessType: 'pvt_ltd',
  panNumber: 'AAACA1234K',
  gstin: '27AAACA1234K1Z2',
  kycStatus: 'verified',
  preferredLanguage: 'en',
  avatarSeed: 'IronCrane42'
};

const SEED_EQUIPMENT: Equipment[] = [
  {
    id: 'eq-001',
    ownerId: 'usr-rigr-owner-001',
    title: 'Tata Hitachi EX 200 LC Excavator',
    category: 'excavator',
    make: 'Tata Hitachi',
    model: 'EX 200 LC',
    year: 2023,
    registrationNumber: 'MH-14-EQ-8812',
    status: 'available',
    locationCity: 'Pune',
    locationState: 'Maharashtra',
    dailyRate: 14000,
    monthlyRate: 320000,
    currentHours: 2460,
    specifications: {
      operatingWeight: '20.5 Ton',
      engineHp: '133 HP',
      bucketCapacity: '0.92 cu.m'
    },
    compliance: {
      insuranceExpiryDate: '2027-04-15',
      fitnessExpiryDate: '2027-02-28',
      roadTaxExpiryDate: '2027-06-30'
    },
    photos: ['https://images.unsplash.com/photo-1578328819058-b69f3a3b0f6b?auto=format&fit=crop&w=600&q=80'],
    createdAt: '2026-01-10T10:00:00Z'
  },
  {
    id: 'eq-002',
    ownerId: 'usr-rigr-owner-001',
    title: 'Sany SCC800C 80-Ton Crawler Crane',
    category: 'mobile_crane',
    make: 'Sany',
    model: 'SCC800C',
    year: 2022,
    registrationNumber: 'MH-04-CR-4590',
    status: 'on_site',
    locationCity: 'Navi Mumbai',
    locationState: 'Maharashtra',
    dailyRate: 38000,
    monthlyRate: 850000,
    currentHours: 4180,
    specifications: {
      operatingWeight: '80 Ton',
      boomLength: '58 m',
      engineHp: '285 HP'
    },
    compliance: {
      insuranceExpiryDate: '2026-12-18', // Service / insurance due soon!
      fitnessExpiryDate: '2027-01-10'
    },
    photos: ['https://images.unsplash.com/photo-1541888946425-d0fbb186156a?auto=format&fit=crop&w=600&q=80'],
    createdAt: '2026-02-15T12:00:00Z'
  },
  {
    id: 'eq-003',
    ownerId: 'usr-rigr-owner-001',
    title: 'JCB 3DX Super EcoXcellence Backhoe',
    category: 'backhoe_loader',
    make: 'JCB',
    model: '3DX Super',
    year: 2024,
    registrationNumber: 'HR-26-BH-1092',
    status: 'available',
    locationCity: 'Gurugram',
    locationState: 'Haryana',
    dailyRate: 8500,
    monthlyRate: 195000,
    currentHours: 980,
    specifications: {
      operatingWeight: '7.8 Ton',
      engineHp: '76 HP'
    },
    compliance: {
      insuranceExpiryDate: '2027-08-20',
      fitnessExpiryDate: '2027-08-20'
    },
    photos: ['https://images.unsplash.com/photo-1581094288338-2314dddb7ece?auto=format&fit=crop&w=600&q=80'],
    createdAt: '2026-03-01T08:30:00Z'
  },
  {
    id: 'eq-004',
    ownerId: 'usr-rigr-owner-001',
    title: 'Casagrande B125 Hydraulic Piling Rig',
    category: 'piling_rig',
    make: 'Casagrande',
    model: 'B125 XP',
    year: 2021,
    registrationNumber: 'HR-55-PR-7721',
    status: 'parked',
    locationCity: 'Manesar',
    locationState: 'Haryana',
    dailyRate: 45000,
    monthlyRate: 980000,
    currentHours: 5210,
    specifications: {
      operatingWeight: '38 Ton',
      engineHp: '230 HP'
    },
    compliance: {
      insuranceExpiryDate: '2026-12-25',
      fitnessExpiryDate: '2027-03-14'
    },
    photos: ['https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=600&q=80'],
    createdAt: '2026-04-12T14:00:00Z'
  }
];

const SEED_MAINTENANCE: Record<string, MaintenanceRecord[]> = {
  'eq-001': [
    {
      id: 'maint-1',
      equipmentId: 'eq-001',
      serviceDate: '2026-10-10',
      serviceType: 'routine_250h',
      operatingHours: 2250,
      cost: 16500,
      vendorName: 'Tata Hitachi Authorized Pune Depot',
      notes: 'Engine oil, fuel filter and hydraulic return filter replaced.',
      nextDueHours: 2500
    }
  ],
  'eq-002': [
    {
      id: 'maint-2',
      equipmentId: 'eq-002',
      serviceDate: '2026-09-01',
      serviceType: 'major_500h',
      operatingHours: 4000,
      cost: 42000,
      vendorName: 'Sany Heavy Service Hub - Panvel',
      notes: 'Full boom wire rope tension calibration and slew ring greasing.',
      nextDueHours: 4500
    }
  ]
};

const SEED_REQUIREMENTS: ClientRequirement[] = [
  {
    id: 'req-tnd-01',
    clientName: 'NHAI Package 3 - Expressways Division',
    category: 'excavator',
    city: 'Pune / Satara',
    state: 'Maharashtra',
    durationMonths: 6,
    startDate: '2026-12-15',
    budgetMonthly: 330000,
    description: 'Requires 2x 20-Ton class heavy excavators for hill slope cutting and earth excavation. Fuel provided by contractor.',
    quotesCount: 4,
    status: 'open'
  },
  {
    id: 'req-tnd-02',
    clientName: 'Tata Projects Metro Rail Division',
    category: 'mobile_crane',
    city: 'Navi Mumbai',
    state: 'Maharashtra',
    durationMonths: 4,
    startDate: '2027-01-05',
    budgetMonthly: 880000,
    description: '80-100 Ton crawler crane required for girder erection on Metro line 12.',
    quotesCount: 2,
    status: 'open'
  }
];

const SEED_QUOTES: EquipmentQuote[] = [
  {
    id: 'quote-01',
    requirementId: 'req-tnd-01',
    equipmentId: 'eq-001',
    equipmentTitle: 'Tata Hitachi EX 200 LC Excavator',
    clientName: 'NHAI Package 3',
    monthlyBidRate: 320000,
    mobilizationDays: 3,
    operatorIncluded: false,
    notes: 'Well maintained 2023 unit with fresh hydraulic service and full fitness certificate.',
    status: 'shortlisted',
    submittedAt: '2026-11-20T10:00:00Z'
  }
];

const SEED_ROI_ANALYTICS: OrderROIAnalytics[] = [
  {
    orderId: 'ord-001',
    equipmentTitle: 'Sany SCC800C 80-Ton Crawler Crane',
    orderCode: 'RIGR-2026-9481',
    grossRevenue: 1700000,
    fuelCost: 0, // client supplied
    operatorSalary: 95000,
    maintenanceExpense: 42000,
    emiExpense: 220000,
    platformFee: 34000,
    netProfit: 1309000,
    roiPercentage: 77.0
  },
  {
    orderId: 'ord-002',
    equipmentTitle: 'Tata Hitachi EX 200 LC Excavator',
    orderCode: 'RIGR-2026-8910',
    grossRevenue: 1020000,
    fuelCost: 110000,
    operatorSalary: 72000,
    maintenanceExpense: 28000,
    emiExpense: 140000,
    platformFee: 20400,
    netProfit: 649600,
    roiPercentage: 63.7
  }
];

const SEED_SPARES_RFQ: SparePartRFQ[] = [
  {
    id: 'rfq-01',
    ownerId: 'usr-rigr-owner-001',
    partName: 'Main Hydraulic Pump Seal Kit',
    partNumber: 'TH-EX200-PMP-SK',
    machineMakeModel: 'Tata Hitachi EX 200 LC',
    quantity: 2,
    urgency: 'critical_breakdown',
    locationCity: 'Pune',
    status: 'quotes_received',
    createdAt: '2026-11-27T14:00:00Z'
  }
];

const SEED_UNUSED_SPARES: UnusedSpareInventory[] = [
  {
    id: 'spare-01',
    sellerAlias: 'TurboDozer14',
    sellerCity: 'Ahmedabad',
    partName: 'Genuine JCB 3DX Heavy Duty Front Bucket Teeth (Set of 5)',
    partCategory: 'wear_teeth',
    condition: 'brand_new',
    price: 6800,
    suitableMachines: 'JCB 3DX / 3DX Super / 4DX',
    photoUrl: 'https://images.unsplash.com/photo-1581094288338-2314dddb7ece?auto=format&fit=crop&w=400&q=80',
    isAvailable: true,
    createdAt: '2026-11-25T11:00:00Z'
  },
  {
    id: 'spare-02',
    sellerAlias: 'ApexGrader33',
    sellerCity: 'Indore',
    partName: 'Kawasaki K3V112DT Hydraulic Pump Overhaul Kit',
    partCategory: 'hydraulic',
    condition: 'surplus_unused',
    price: 34000,
    suitableMachines: 'Tata Hitachi EX200, Hyundai R210',
    photoUrl: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=400&q=80',
    isAvailable: true,
    createdAt: '2026-11-24T16:30:00Z'
  }
];

const SEED_PARTS_MANUALS: PartsManualRequest[] = [
  {
    id: 'pman-01',
    equipmentMake: 'Casagrande',
    equipmentModel: 'B125 XP Piling Rig',
    year: 2021,
    status: 'provided',
    downloadUrl: 'https://rigr.in/manuals/casagrande-b125-parts.pdf',
    requestedAt: '2026-11-15T09:00:00Z'
  }
];

const SEED_SHARED_TRANSPORTS: SharedTransportListing[] = [
  {
    id: 'tr-01',
    trailerOwnerAlias: 'FreightTiger88',
    trailerType: 'low_bed',
    sourceCity: 'Mumbai / JNPT Port',
    destinationCity: 'Pune MIDC',
    departureDate: '2026-12-02',
    availableCapacityTons: 25,
    estimatedCostSaving: 'Save ₹18,000 (~35%)',
    routeHighlights: 'Low-bed 40ft return trailer with hydraulic ramps; moving back to Pune semi-empty.',
    contactMasked: '[Book via RIGR Platform Dispatch]'
  },
  {
    id: 'tr-02',
    trailerOwnerAlias: 'HeavyCarrier09',
    trailerType: 'hydraulic_axle',
    sourceCity: 'Gurgaon Yard',
    destinationCity: 'Jaipur Expressway Site',
    departureDate: '2026-12-05',
    availableCapacityTons: 40,
    estimatedCostSaving: 'Save ₹24,000 (~40%)',
    routeHighlights: 'Multi-axle trailer with empty payload space returning via NH-48.',
    contactMasked: '[Book via RIGR Platform Dispatch]'
  }
];

const SEED_SERVICE_CENTRES: ServiceCentre[] = [
  {
    id: 'sc-01',
    name: 'RIGR Certified Hydraulic & Undercarriage Hub',
    city: 'Pune',
    address: 'Plot 42, Sector 10, Chakan Industrial Phase 2, Pune',
    phone: '+91 20 6712 9900',
    specialization: ['Hydraulic Pumps', 'Boom Line Boring', 'Track Recapping'],
    rating: 4.8,
    distanceKm: 14.2,
    latitude: 18.7523,
    longitude: 73.8567,
    verifiedRIGRPartner: true
  },
  {
    id: 'sc-02',
    name: 'Maharashtra Heavy Diesel & Engine Works',
    city: 'Navi Mumbai',
    address: 'Near Panvel Heavy Logistics Terminal, Navi Mumbai',
    phone: '+91 22 2748 1122',
    specialization: ['Cummins & Tata Engine Overhauls', 'Transmission'],
    rating: 4.6,
    distanceKm: 8.5,
    latitude: 18.9894,
    longitude: 73.1175,
    verifiedRIGRPartner: true
  }
];

const SEED_OPERATING_ALERTS: OperatingAlert[] = [
  {
    id: 'alt-01',
    title: 'Delhi-NCR GRAP Stage 4 Diesel Restrictions',
    severity: 'high',
    region: 'Delhi, Gurugram, Faridabad, Noida',
    alertType: 'diesel_emission_grap',
    message: 'BS-III and older non-essential commercial construction diesel machinery prohibited on open sites until AQI normalizes.',
    validUntil: '2026-12-05'
  },
  {
    id: 'alt-02',
    title: 'Konkan Highway Heavy Vehicle Movement Window',
    severity: 'medium',
    region: 'NH-66 Mumbai-Goa Highway',
    alertType: 'traffic_advisory',
    message: 'Wide-load heavy transport trailers (>3.2m width) restricted between 07:00 AM - 11:00 AM due to bridge repairs.',
    validUntil: '2026-12-10'
  }
];

const SEED_LESSONS: EquipmentLesson[] = [
  {
    id: 'lsn-01',
    title: 'Maximizing Hydraulic Pump Life in Dusty Trenching',
    category: 'hydraulics',
    readTimeMinutes: 3,
    summary: 'How 15 minutes of daily filter inspection prevents ₹1.5L hydraulic pump failure.',
    content: 'Contaminated hydraulic oil causes 75% of hydraulic pump cavitation and valve failures. Always inspect suction strainers and ensure case drain filters are checked every 250 operating hours.',
    quiz: {
      question: 'What is the primary cause of hydraulic pump overheating and cavitation?',
      options: [
        'Clogged suction filters or contaminated fluid',
        'Over-greased boom bushings',
        'High engine RPM at idle',
        'Using synthetic gear grease'
      ],
      correctIndex: 0,
      explanation: 'Restriction on the pump intake creates vacuum cavitation which vaporizes fluid and ruins pump brass plates within hours.'
    },
    rewardPoints: 100,
    completed: false
  },
  {
    id: 'lsn-02',
    title: 'Crawler Track Tensioning: Too Tight vs Too Loose',
    category: 'track_maintenance',
    readTimeMinutes: 2,
    summary: 'A tight track consumes 15% more diesel and wears undercarriage sprockets 3x faster.',
    content: 'In mud, soil packs inside track links, tightening them automatically. Always loosen tension by 15-20mm when working in clay or wet conditions.',
    quiz: {
      question: 'When operating in heavy clay or mud, how should track tension be adjusted?',
      options: [
        'Tighten track to the maximum limit',
        'Slightly slacken track tension to allow mud packing',
        'Remove one track shoe immediately',
        'Apply hydraulic fluid to rubber seals'
      ],
      correctIndex: 1,
      explanation: 'Packed soil adds tension automatically; slackening slightly prevents excessive wear on idlers and final drives.'
    },
    rewardPoints: 100,
    completed: false
  }
];

export const useAppStore = create<AppState>((set, get) => ({
  // Global Dark Modal Alert State
  globalAlert: {
    visible: false,
    title: '',
    message: '',
    type: 'info',
  },
  showAlert: (title, message, type = 'info', onConfirm, confirmText = 'OK') => {
    set({
      globalAlert: {
        visible: true,
        title,
        message,
        type,
        confirmText,
        onConfirm,
      }
    });
  },
  hideAlert: () => {
    set({
      globalAlert: {
        ...get().globalAlert,
        visible: false,
      }
    });
  },

  language: 'en',
  setLanguage: (lang) => {
    i18n.changeLanguage(lang);
    set({ language: lang });
    if (get().user) {
      set({ user: { ...get().user!, preferredLanguage: lang } });
    }
  },
  user: INITIAL_USER,
  isAuthenticated: true,
  isGuestTeaser: false,

  login: (phone: string) => {
    const existing = get().user;
    if (existing) {
      set({ 
        isAuthenticated: true, 
        isGuestTeaser: false,
        user: { ...existing, phoneNumber: phone } 
      });
    } else {
      const alias = generateAlias();
      set({
        isAuthenticated: true,
        isGuestTeaser: false,
        user: {
          id: `usr-${Date.now()}`,
          phoneNumber: phone,
          email: 'owner@rigr-fleet.in',
          role: 'owner',
          aliasName: alias,
          realName: 'Fleet Owner',
          businessName: 'My Equipment Co',
          businessType: 'proprietorship',
          panNumber: '',
          kycStatus: 'pending_verification',
          preferredLanguage: get().language,
          avatarSeed: alias
        }
      });
    }
  },

  loginWithEmail: (email: string, password: string) => {
    if (!email || !password || password.length < 4) {
      return false;
    }
    const existing = get().user;
    if (existing) {
      set({
        isAuthenticated: true,
        isGuestTeaser: false,
        user: { ...existing, email }
      });
    } else {
      const alias = generateAlias();
      set({
        isAuthenticated: true,
        isGuestTeaser: false,
        user: {
          id: `usr-${Date.now()}`,
          phoneNumber: '+91 98201 12345',
          email,
          role: 'owner',
          aliasName: alias,
          realName: 'Fleet Owner',
          businessName: 'Apex Machinery & Heavy Rigs',
          businessType: 'pvt_ltd',
          panNumber: 'AAACA1234K',
          kycStatus: 'verified',
          preferredLanguage: get().language,
          avatarSeed: alias
        }
      });
    }
    return true;
  },

  loginWithGoogle: () => {
    const alias = generateAlias();
    set({
      isAuthenticated: true,
      isGuestTeaser: false,
      user: {
        id: `usr-google-${Date.now()}`,
        phoneNumber: '+91 98765 43210',
        email: 'owner.google@rigr-fleet.in',
        role: 'owner',
        aliasName: alias,
        realName: 'Google Verified Owner',
        businessName: 'Apex Verified Machinery Fleet',
        businessType: 'pvt_ltd',
        panNumber: 'GOOGL9988P',
        kycStatus: 'verified',
        preferredLanguage: get().language,
        avatarSeed: alias
      }
    });
  },

  resetPasswordWithOtp: (email: string, otp: string, newPassword: string) => {
    if (!email || !otp || otp.length !== 6 || !newPassword || newPassword.length < 6) {
      return false;
    }
    if (get().user) {
      set({ user: { ...get().user!, email } });
    }
    return true;
  },

  logout: () => {
    set({ isAuthenticated: false, isGuestTeaser: true });
  },

  continueAsGuest: () => {
    set({ isAuthenticated: false, isGuestTeaser: true });
  },

  updateUserAlias: (alias: string) => {
    const user = get().user;
    if (user) {
      set({ user: { ...user, aliasName: alias, avatarSeed: alias } });
    }
  },

  submitKYC: (data: Partial<UserProfile>) => {
    const user = get().user;
    if (user) {
      set({
        user: {
          ...user,
          ...data,
          kycStatus: 'pending_verification'
        }
      });
    }
  },

  setKycStatusByAdmin: (userId: string, status: UserProfile['kycStatus'], reason?: string) => {
    const user = get().user;
    if (user && user.id === userId) {
      set({ user: { ...user, kycStatus: status, kycRejectionReason: reason } });
    }
  },

  equipmentList: SEED_EQUIPMENT,

  addEquipment: (eqData) => {
    const newEq: Equipment = {
      ...eqData,
      id: `eq-${Date.now()}`,
      ownerId: get().user?.id || 'usr-rigr-owner-001',
      currentHours: 100,
      compliance: {
        insuranceExpiryDate: '2027-11-20',
        fitnessExpiryDate: '2027-11-20'
      },
      createdAt: new Date().toISOString()
    };
    set({ equipmentList: [newEq, ...get().equipmentList] });
  },

  updateEquipmentStatus: (id: string, status: EquipmentStatus) => {
    set({
      equipmentList: get().equipmentList.map(eq => eq.id === id ? { ...eq, status } : eq)
    });
  },

  maintenanceRecords: SEED_MAINTENANCE,

  addMaintenanceRecord: (record) => {
    const newRecord: MaintenanceRecord = {
      ...record,
      id: `maint-${Date.now()}`
    };
    const current = get().maintenanceRecords[record.equipmentId] || [];
    set({
      maintenanceRecords: {
        ...get().maintenanceRecords,
        [record.equipmentId]: [newRecord, ...current]
      }
    });
  },

  serviceRequests: [
    {
      id: 'req-001',
      equipmentId: 'eq-001',
      equipmentTitle: 'Tata Hitachi EX 200 LC Excavator',
      requestType: 'technician',
      urgency: 'immediate_breakdown',
      durationDays: 1,
      locationAddress: 'Chakan MIDC Industrial Area, Pune',
      city: 'Pune',
      description: 'Hydraulic main pump seal leakage and pressure drop under boom elevation.',
      status: 'assigned',
      assignedContact: {
        name: 'Vikas Jadhav (Senior Hydraulic Engineer)',
        phone: '+91 98220 54321'
      },
      createdAt: '2026-11-28T08:00:00Z'
    }
  ],

  createServiceRequest: (reqData) => {
    const newReq: ServiceRequest = {
      ...reqData,
      id: `req-${Date.now()}`,
      status: 'open',
      createdAt: new Date().toISOString()
    };
    set({ serviceRequests: [newReq, ...get().serviceRequests] });
  },

  updateServiceRequestStatus: (id, status, techContact) => {
    set({
      serviceRequests: get().serviceRequests.map(r => 
        r.id === id ? { ...r, status, assignedContact: techContact || r.assignedContact } : r
      )
    });
  },

  // Quotes & Requirements
  openRequirements: SEED_REQUIREMENTS,
  quotes: SEED_QUOTES,

  submitQuote: (quoteData) => {
    const newQuote: EquipmentQuote = {
      ...quoteData,
      id: `quote-${Date.now()}`,
      status: 'submitted',
      submittedAt: new Date().toISOString()
    };
    set({ quotes: [newQuote, ...get().quotes] });
  },

  orderRoiList: SEED_ROI_ANALYTICS,

  // Spare Parts Hub
  sparePartRFQs: SEED_SPARES_RFQ,
  createSpareRFQ: (rfqData) => {
    const newRfq: SparePartRFQ = {
      ...rfqData,
      id: `rfq-${Date.now()}`,
      status: 'open',
      createdAt: new Date().toISOString()
    };
    set({ sparePartRFQs: [newRfq, ...get().sparePartRFQs] });
  },

  unusedSparesList: SEED_UNUSED_SPARES,
  listUnusedSpare: (spareData) => {
    const newSpare: UnusedSpareInventory = {
      ...spareData,
      id: `spare-${Date.now()}`,
      isAvailable: true,
      createdAt: new Date().toISOString()
    };
    set({ unusedSparesList: [newSpare, ...get().unusedSparesList] });
  },

  partsManualRequests: SEED_PARTS_MANUALS,
  requestPartsManual: (make, model, year) => {
    const newReq: PartsManualRequest = {
      id: `pman-${Date.now()}`,
      equipmentMake: make,
      equipmentModel: model,
      year,
      status: 'searching',
      requestedAt: new Date().toISOString()
    };
    set({ partsManualRequests: [newReq, ...get().partsManualRequests] });
  },

  // Shared Transport
  sharedTransports: SEED_SHARED_TRANSPORTS,

  // Service Centres, Maps & Alerts
  serviceCentres: SEED_SERVICE_CENTRES,
  operatingAlerts: SEED_OPERATING_ALERTS,

  // Lessons & Gamification
  lessons: SEED_LESSONS,
  userRewardPoints: 250,
  completeLessonQuiz: (lessonId, earnedPoints) => {
    set({
      userRewardPoints: get().userRewardPoints + earnedPoints,
      lessons: get().lessons.map(l => l.id === lessonId ? { ...l, completed: true } : l)
    });
  },

  posts: [
    {
      id: 'post-101',
      authorId: 'usr-ext-002',
      authorAlias: 'MightyPiler88',
      category: 'troubleshooting',
      title: 'Hitachi EX200 hydraulic pump overheating after 5 hours continuous trenching',
      contentRaw: 'Engine oil is good, hydraulic filters replaced 150 hours ago. Any reliable hydraulic engineer in Pune area?',
      contentSanitized: 'Engine oil is good, hydraulic filters replaced 150 hours ago. Any reliable hydraulic engineer in Pune area?',
      hasMaskedPhone: false,
      hasCensoredProfanity: false,
      likesCount: 14,
      commentsCount: 2,
      isLiked: false,
      createdAt: '2026-11-28T09:30:00Z'
    }
  ],
  comments: {},

  createPost: (title, content, category) => {
    const { sanitized, hasPhone, hasProfanity } = sanitizeContent(content);
    const user = get().user;
    const newPost: CommunityPost = {
      id: `post-${Date.now()}`,
      authorId: user?.id || 'usr-rigr-owner-001',
      authorAlias: user?.aliasName || 'AnonymousRig',
      category,
      title,
      contentRaw: content,
      contentSanitized: sanitized,
      hasMaskedPhone: hasPhone,
      hasCensoredProfanity: hasProfanity,
      likesCount: 0,
      commentsCount: 0,
      createdAt: new Date().toISOString()
    };
    set({ posts: [newPost, ...get().posts] });
    return newPost;
  },

  addComment: (postId, content) => {
    const { sanitized, hasPhone, hasProfanity } = sanitizeContent(content);
    const user = get().user;
    const newComment: CommunityComment = {
      id: `cmt-${Date.now()}`,
      postId,
      authorId: user?.id || 'usr-rigr-owner-001',
      authorAlias: user?.aliasName || 'AnonymousRig',
      contentRaw: content,
      contentSanitized: sanitized,
      hasMaskedPhone: hasPhone,
      hasCensoredProfanity: hasProfanity,
      createdAt: new Date().toISOString()
    };

    const currentComments = get().comments[postId] || [];
    set({
      comments: {
        ...get().comments,
        [postId]: [...currentComments, newComment]
      },
      posts: get().posts.map(p => 
        p.id === postId ? { ...p, commentsCount: p.commentsCount + 1 } : p
      )
    });
    return newComment;
  },

  togglePostLike: (postId) => {
    set({
      posts: get().posts.map(p => {
        if (p.id === postId) {
          const isLiked = !p.isLiked;
          return {
            ...p,
            isLiked,
            likesCount: isLiked ? p.likesCount + 1 : p.likesCount - 1
          };
        }
        return p;
      })
    });
  },

  deletePostByAdmin: (postId) => {
    set({
      posts: get().posts.filter(p => p.id !== postId)
    });
  },

  orders: [
    {
      id: 'ord-001',
      orderCode: 'RIGR-2026-9481',
      equipmentId: 'eq-002',
      equipmentTitle: 'Sany SCC800C 80-Ton Crawler Crane',
      clientName: 'L&T Transportation Infra - Package 4',
      siteLocation: 'Navi Mumbai International Airport Expressway Site',
      city: 'Navi Mumbai',
      startDate: '2026-10-15',
      endDate: '2026-12-31',
      rentalType: 'dry',
      agreedRate: 850000,
      ratePeriod: 'monthly',
      fulfillmentStatus: 'active_on_site',
      paymentStatus: 'advance_paid',
      logbookHours: 248.5,
      notes: 'Safety inspection completed. Daily diesel supplied by client.',
      createdAt: '2026-10-10T11:00:00Z'
    }
  ],

  updateOrderMilestone: (orderId, milestone) => {
    set({
      orders: get().orders.map(o => o.id === orderId ? { ...o, fulfillmentStatus: milestone } : o)
    });
  },

  parkingRecords: [
    {
      id: 'prk-001',
      equipmentId: 'eq-004',
      equipmentTitle: 'Casagrande B125 Hydraulic Piling Rig',
      yardName: 'RIGR Central Machinery Hub - Manesar Depot',
      city: 'Manesar, Haryana',
      slotNumber: 'Slot B-14',
      checkInDate: '2026-11-15T10:00:00Z',
      status: 'parked_active',
      securityContact: 'RIGR Depot Security (+91 124 492 8800)',
      dailyCharge: 350,
      notes: 'Secured heavy machinery yard with 24/7 CCTV, armed guard and battery maintainer hookup.'
    }
  ],

  checkInToParking: (equipmentId, yardName, city, slotNumber) => {
    const eq = get().equipmentList.find(e => e.id === equipmentId);
    const newRecord: ParkingRecord = {
      id: `prk-${Date.now()}`,
      equipmentId,
      equipmentTitle: eq ? eq.title : 'Heavy Machinery',
      yardName,
      city,
      slotNumber,
      checkInDate: new Date().toISOString(),
      status: 'parked_active',
      securityContact: 'RIGR Yard Desk (+91 1800 200 4880)',
      dailyCharge: 350
    };

    set({
      parkingRecords: [newRecord, ...get().parkingRecords],
      equipmentList: get().equipmentList.map(e => e.id === equipmentId ? { ...e, status: 'parked' } : e)
    });
  },

  checkOutFromParking: (recordId) => {
    set({
      parkingRecords: get().parkingRecords.map(r => 
        r.id === recordId ? { ...r, status: 'checked_out' } : r
      )
    });
  }
}));

export const showAppAlert = (
  title: string, 
  message: string, 
  type: 'info' | 'success' | 'warning' | 'danger' = 'info', 
  onConfirm?: () => void,
  confirmText: string = 'OK'
) => {
  useAppStore.getState().showAlert(title, message, type, onConfirm, confirmText);
};
