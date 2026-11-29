export type UserRole = 'owner' | 'admin' | 'moderator';

export type KYCStatus = 'unsubmitted' | 'pending_verification' | 'verified' | 'rejected';

export interface UserProfile {
  id: string;
  phoneNumber: string;
  email?: string;
  role: UserRole;
  aliasName: string; // e.g. "IronCrane42" (Public)
  realName: string; // Private
  businessName: string;
  businessType: 'proprietorship' | 'partnership' | 'pvt_ltd' | 'individual';
  panNumber: string;
  gstin?: string;
  companyLocation?: string;
  kycStatus: KYCStatus;
  kycRejectionReason?: string;
  preferredLanguage: 'en' | 'hi';
  avatarSeed: string;
}

export interface RegisterCompanyData {
  companyName: string;
  gstin: string;
  email: string;
  password?: string;
  companyNumber: string;
  companyLocation: string;
}

export type EquipmentCategory = 
  | 'excavator' 
  | 'mobile_crane' 
  | 'tower_crane' 
  | 'backhoe_loader' 
  | 'dump_truck' 
  | 'piling_rig' 
  | 'motor_grader' 
  | 'compactor'
  | 'boom_pump'
  | 'wheel_loader'
  | 'other';

export type EquipmentStatus = 
  | 'available' 
  | 'on_site' 
  | 'in_transit' 
  | 'under_maintenance' 
  | 'parked';

// Maintenance Record
export interface MaintenanceRecord {
  id: string;
  equipmentId: string;
  serviceDate: string;
  serviceType: 
    | 'routine_250h' 
    | 'major_500h' 
    | 'hydraulic_overhaul' 
    | 'engine_repair' 
    | 'track_replacement'
    | 'hydraulic_oil_flush'
    | 'calibration'
    | 'overhaul'
    | 'wear_replacement'
    | 'hydraulic_repair';
  operatingHours: number;
  cost: number;
  vendorName: string;
  notes: string;
  nextDueHours: number;
}

// Machine Compliance & Expiry Data
export interface MachineCompliance {
  insuranceExpiryDate: string;
  fitnessExpiryDate: string;
  roadTaxExpiryDate?: string;
  nationalPermitExpiryDate?: string;
}

export interface Equipment {
  id: string;
  ownerId: string;
  title: string;
  category: EquipmentCategory;
  make: string;
  model: string;
  year: number;
  registrationNumber: string;
  status: EquipmentStatus;
  locationCity: string;
  locationState: string;
  dailyRate: number;
  monthlyRate: number;
  currentHours: number;
  specifications: {
    operatingWeight?: string;
    engineHp?: string;
    boomLength?: string;
    bucketCapacity?: string;
    bladeWidth?: string;
    drumWidth?: string;
    verticalReach?: string;
    outputRate?: string;
  };
  compliance: MachineCompliance;
  photos: string[];
  createdAt: string;
}

export interface ServiceRequest {
  id: string;
  equipmentId: string;
  equipmentTitle: string;
  requestType: 'operator' | 'technician';
  urgency: 'immediate_breakdown' | 'within_24h' | 'scheduled';
  durationDays?: number;
  locationAddress: string;
  city: string;
  description: string;
  status: 'open' | 'assigned' | 'in_progress' | 'completed';
  assignedContact?: {
    name: string;
    phone: string;
  };
  createdAt: string;
}

// Quotes & Client Requirements
export interface ClientRequirement {
  id: string;
  clientName: string;
  category: EquipmentCategory;
  city: string;
  state: string;
  durationMonths: number;
  startDate: string;
  budgetMonthly: number;
  description: string;
  quotesCount: number;
  status: 'open' | 'evaluating' | 'awarded';
}

export interface EquipmentQuote {
  id: string;
  requirementId: string;
  equipmentId: string;
  equipmentTitle: string;
  clientName: string;
  monthlyBidRate: number;
  dailyBidRate?: number;
  mobilizationDays: number;
  operatorIncluded: boolean;
  notes: string;
  status: 'submitted' | 'under_review' | 'shortlisted' | 'accepted' | 'rejected';
  submittedAt: string;
}

export interface OrderROIAnalytics {
  orderId: string;
  equipmentTitle: string;
  orderCode: string;
  grossRevenue: number;
  fuelCost: number;
  operatorSalary: number;
  maintenanceExpense: number;
  emiExpense: number;
  platformFee: number;
  netProfit: number;
  roiPercentage: number;
}

// Spare Parts RFQ & Marketplace
export interface SparePartRFQ {
  id: string;
  ownerId: string;
  partName: string;
  partNumber?: string;
  machineMakeModel: string;
  quantity: number;
  urgency: 'critical_breakdown' | 'within_3_days' | 'standard' | 'urgent_48h' | 'scheduled_overhaul';
  locationCity: string;
  status: 'open' | 'quotes_received' | 'fulfilled';
  createdAt: string;
}

export interface UnusedSpareInventory {
  id: string;
  sellerAlias: string;
  sellerCity: string;
  partName: string;
  partCategory: 'hydraulic' | 'undercarriage' | 'engine' | 'electrical' | 'wear_teeth' | 'delivery_line';
  condition: 'brand_new' | 'surplus_unused' | 'refurbished';
  price: number;
  suitableMachines: string;
  photoUrl: string;
  isAvailable: boolean;
  createdAt: string;
}

export interface PartsManualRequest {
  id: string;
  equipmentMake: string;
  equipmentModel: string;
  year: number;
  status: 'searching' | 'provided' | 'unsupported';
  downloadUrl?: string;
  requestedAt: string;
}

// Shared Transport Logistics
export interface SharedTransportListing {
  id: string;
  trailerOwnerAlias: string;
  trailerType: 'low_bed' | 'semi_low_bed' | 'hydraulic_axle';
  sourceCity: string;
  destinationCity: string;
  departureDate: string;
  availableCapacityTons: number;
  estimatedCostSaving: string;
  routeHighlights: string;
  contactMasked: string;
}

// Service Centres & Maps
export interface ServiceCentre {
  id: string;
  name: string;
  city: string;
  address: string;
  phone: string;
  specialization: string[];
  rating: number;
  distanceKm: number;
  latitude: number;
  longitude: number;
  verifiedRIGRPartner: boolean;
}

export interface OperatingAlert {
  id: string;
  title: string;
  severity: 'high' | 'medium' | 'info';
  region: string;
  alertType: 'construction_ban' | 'monsoon_restriction' | 'traffic_advisory' | 'diesel_emission_grap' | 'quarry_moratorium';
  message: string;
  validUntil: string;
}

// Equipment Lessons & Gamification
export interface EquipmentLesson {
  id: string;
  title: string;
  category: 'hydraulics' | 'engine_care' | 'track_maintenance' | 'safety' | 'crane_safety';
  readTimeMinutes: number;
  summary: string;
  content: string;
  quiz: {
    question: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  };
  rewardPoints: number;
  completed?: boolean;
}

export interface CommunityPost {
  id: string;
  authorId: string;
  authorAlias: string;
  category: 'general' | 'troubleshooting' | 'market_rates' | 'operators';
  title: string;
  contentRaw: string;
  contentSanitized: string;
  hasMaskedPhone: boolean;
  hasCensoredProfanity: boolean;
  likesCount: number;
  commentsCount: number;
  isLiked?: boolean;
  createdAt: string;
}

export interface CommunityComment {
  id: string;
  postId: string;
  authorId: string;
  authorAlias: string;
  contentRaw: string;
  contentSanitized: string;
  hasMaskedPhone: boolean;
  hasCensoredProfanity: boolean;
  createdAt: string;
}

export type OrderFulfillmentStatus = 
  | 'confirmed' 
  | 'dispatched' 
  | 'active_on_site' 
  | 'work_completed' 
  | 'returned_to_yard' 
  | 'cancelled'
  | 'completed';

export type PaymentStatus = 
  | 'pending_advance' 
  | 'advance_paid' 
  | 'partially_paid' 
  | 'fully_settled'
  | 'pending'
  | 'settled';

export interface Order {
  id: string;
  orderCode: string;
  equipmentId: string;
  equipmentTitle: string;
  clientName: string;
  siteLocation: string;
  city: string;
  startDate: string;
  endDate: string;
  rentalType: 'dry' | 'wet_with_operator' | 'wet';
  agreedRate: number;
  ratePeriod: 'daily' | 'monthly';
  fulfillmentStatus: OrderFulfillmentStatus;
  paymentStatus: PaymentStatus;
  logbookHours: number;
  notes?: string;
  createdAt: string;
}

export type ParkingStatus = 'parked_active' | 'scheduled_arrival' | 'checked_out';

export interface ParkingRecord {
  id: string;
  equipmentId: string;
  equipmentTitle: string;
  yardName: string;
  city: string;
  slotNumber: string;
  checkInDate: string;
  expectedCheckOutDate?: string;
  status: ParkingStatus;
  securityContact: string;
  dailyCharge: number;
  notes?: string;
}
