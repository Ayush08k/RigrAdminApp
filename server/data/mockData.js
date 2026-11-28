/**
 * Initial Seed Datasets for RIGR Owner Platform
 * Used to populate Firestore collections or fallback storage.
 */

const SEED_OWNERS = [
  {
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
    avatarSeed: 'IronCrane42',
    rewardPoints: 250,
  }
];

const SEED_EQUIPMENT = [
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
    currentHours: 2450,
    compliance: {
      insuranceExpiryDate: '2027-04-15',
      fitnessExpiryDate: '2027-04-15',
      roadTaxExpiryDate: '2028-01-01',
      nationalPermitExpiryDate: '2027-12-31'
    },
    specifications: {
      operatingWeight: '20.5 Ton',
      bucketCapacity: '0.92 cu.m',
      enginePower: '133 HP'
    },
    photos: [
      'https://images.unsplash.com/photo-1578328819058-b69f3a3b0f6b?auto=format&fit=crop&w=800&q=80'
    ],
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
    dailyRate: 35000,
    monthlyRate: 750000,
    currentHours: 4120,
    compliance: {
      insuranceExpiryDate: '2027-01-20',
      fitnessExpiryDate: '2027-01-20'
    },
    specifications: {
      operatingWeight: '78 Ton',
      boomLength: '58 m',
      enginePower: '280 HP'
    },
    photos: [
      'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80'
    ],
    createdAt: '2026-01-12T11:00:00Z'
  },
  {
    id: 'eq-003',
    ownerId: 'usr-rigr-owner-001',
    title: 'JCB 3DX Super Backhoe Loader',
    category: 'backhoe_loader',
    make: 'JCB',
    model: '3DX Super',
    year: 2024,
    registrationNumber: 'MH-12-BL-2201',
    status: 'under_maintenance',
    locationCity: 'Chakan',
    locationState: 'Maharashtra',
    dailyRate: 9500,
    monthlyRate: 210000,
    currentHours: 980,
    compliance: {
      insuranceExpiryDate: '2027-08-10',
      fitnessExpiryDate: '2027-08-10'
    },
    specifications: {
      operatingWeight: '7.8 Ton',
      loaderBucket: '1.1 cu.m',
      enginePower: '76 HP'
    },
    photos: [
      'https://images.unsplash.com/photo-1508873696983-2df5293cb395?auto=format&fit=crop&w=800&q=80'
    ],
    createdAt: '2026-02-01T09:30:00Z'
  }
];

const SEED_MAINTENANCE = [
  {
    id: 'maint-001',
    equipmentId: 'eq-001',
    serviceDate: '2026-10-15',
    serviceType: 'routine_250h',
    operatingHours: 2400,
    cost: 14500,
    vendorName: 'RIGR Authorized Mobile Van',
    notes: 'Engine oil 15W40, hydraulic return filter and fuel water separator replaced.',
    nextDueHours: 2650
  },
  {
    id: 'maint-002',
    equipmentId: 'eq-002',
    serviceDate: '2026-09-01',
    serviceType: 'hydraulic_overhaul',
    operatingHours: 4000,
    cost: 62000,
    vendorName: 'Sany Heavy Workshop Panvel',
    notes: 'Main hoist hydraulic motor seals refitted, pressure test passed at 280 BAR.',
    nextDueHours: 4500
  }
];

const SEED_ORDERS = [
  {
    id: 'ord-001',
    orderNumber: 'RIGR-ORD-2026-8801',
    equipmentId: 'eq-002',
    equipmentTitle: 'Sany SCC800C 80-Ton Crawler Crane',
    clientName: 'Larsen & Toubro Construction',
    clientProjectName: 'Mumbai Coastal Road Project (Package 2)',
    siteLocation: 'Worli Seaface Reclamation, Mumbai',
    startDate: '2026-11-01',
    endDate: '2027-04-30',
    monthlyRate: 750000,
    totalContractValue: 4500000,
    fulfillmentStatus: 'active_on_site',
    paymentStatus: 'paid_partially',
    amountPaid: 1500000,
    milestones: [
      { status: 'confirmed', timestamp: '2026-10-25T10:00:00Z', notes: 'PO released and mobilization advance received' },
      { status: 'dispatched', timestamp: '2026-10-29T14:30:00Z', notes: 'Trailer convoy mobilized via Navi Mumbai' },
      { status: 'active_on_site', timestamp: '2026-11-01T08:00:00Z', notes: 'Crane load-tested and certified by Third Party' }
    ]
  }
];

const SEED_ROI_ANALYTICS = [
  {
    orderId: 'ord-001',
    equipmentTitle: 'Sany SCC800C 80-Ton Crawler Crane',
    orderCode: 'RIGR-ORD-2026-8801',
    grossRevenue: 1500000,
    fuelCost: 0, // Client scope
    operatorSalary: 75000,
    maintenanceExpense: 32000,
    emiExpense: 210000,
    platformFee: 45000,
    netProfit: 1138000,
    roiPercentage: 75.8
  }
];

const SEED_POSTS = [
  {
    id: 'post-1',
    authorAlias: 'ExcavatorKing',
    category: 'rates_and_rentals',
    title: 'Current Monthly Rates for 20-Ton Excavators in Pune MIDC?',
    content: 'What monthly rate are owners quoting for Tata Hitachi / Komatsu 20-tonners in Chakan industrial area? We got offered ₹2.8L/month (dry). Is that standard?',
    likesCount: 14,
    commentsCount: 3,
    createdAt: '2026-11-28T09:00:00Z',
    hasMaskedPhone: false,
    likedByMe: true
  },
  {
    id: 'post-2',
    authorAlias: 'HydraulicGuru',
    category: 'repairs_and_breakdowns',
    title: 'Boom cylinder seal kit recommendation for Tata Hitachi EX 200',
    content: 'If experiencing internal leak down under load, use polyurethane double-lip seals instead of standard nitrile rubber.',
    likesCount: 22,
    commentsCount: 5,
    createdAt: '2026-11-27T14:30:00Z',
    hasMaskedPhone: false,
    likedByMe: false
  }
];

const SEED_PARKING_YARDS = [
  {
    id: 'yard-1',
    name: 'RIGR Central Machinery Hub - Manesar Depot',
    city: 'Manesar, Haryana',
    capacity: '80 Slots (34 Available)',
    security: '24/7 Guarded, CCTV, Armed Gate',
    ratePerDay: 350
  },
  {
    id: 'yard-2',
    name: 'RIGR Western Corridor Logistics Park - Panvel Depot',
    city: 'Panvel, Maharashtra',
    capacity: '120 Slots (48 Available)',
    security: 'Biometric Access, Heavy Wash Bay, Weighbridge',
    ratePerDay: 400
  }
];

const SEED_PARKING_RECORDS = [
  {
    id: 'prk-001',
    equipmentId: 'eq-003',
    equipmentTitle: 'JCB 3DX Super Backhoe Loader',
    yardName: 'RIGR Western Corridor Logistics Park - Panvel Depot',
    city: 'Panvel, Maharashtra',
    slotNumber: 'Slot-B-14',
    checkInDate: '2026-11-20T11:00:00Z',
    status: 'parked_active',
    securityContact: 'RIGR Yard Desk (+91 1800 200 4880)',
    dailyCharge: 400
  }
];

const SEED_REQUIREMENTS = [
  {
    id: 'req-tender-101',
    clientName: 'NHAI Highway Expressway Package 4',
    category: 'excavator',
    city: 'Solapur',
    state: 'Maharashtra',
    durationMonths: 6,
    startDate: '2026-12-15',
    budgetMonthly: 340000,
    description: 'Need two 20-ton tracked excavators with breaker piping for rocky hill cutting.',
    quotesCount: 4,
    status: 'open'
  },
  {
    id: 'req-tender-102',
    clientName: 'Metro Rail Corporation Metro Viaduct',
    category: 'mobile_crane',
    city: 'Nagpur',
    state: 'Maharashtra',
    durationMonths: 4,
    startDate: '2026-12-01',
    budgetMonthly: 680000,
    description: 'Require 80-ton or 100-ton crawler crane for precast girder erection during night shifts.',
    quotesCount: 7,
    status: 'open'
  }
];

const SEED_QUOTES = [
  {
    id: 'quote-001',
    requirementId: 'req-tender-101',
    equipmentId: 'eq-001',
    equipmentTitle: 'Tata Hitachi EX 200 LC Excavator',
    clientName: 'NHAI Highway Expressway Package 4',
    monthlyBidRate: 335000,
    mobilizationDays: 3,
    operatorIncluded: true,
    notes: 'Certified operator included. Maintenance support team stationed in nearby Solapur.',
    status: 'submitted',
    submittedAt: '2026-11-28T12:00:00Z'
  }
];

const SEED_SPARES_RFQ = [
  {
    id: 'rfq-001',
    ownerId: 'usr-rigr-owner-001',
    partName: 'Main Hydraulic Pump Swash Plate & Barrel Assembly',
    machineMakeModel: 'Tata Hitachi EX 200 LC',
    quantity: 1,
    urgency: 'critical_breakdown',
    locationCity: 'Pune',
    status: 'open',
    createdAt: '2026-11-28T09:00:00Z'
  }
];

const SEED_UNUSED_SPARES = [
  {
    id: 'spare-001',
    sellerAlias: 'HeavyDriller88',
    sellerCity: 'Ahmedabad',
    partName: 'Komatsu PC210 Undercarriage Bottom Rollers (Set of 4)',
    partCategory: 'undercarriage',
    condition: 'brand_new',
    price: 18500,
    suitableMachines: 'Komatsu PC200 / PC210, Kobelco SK210',
    photoUrl: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=400&q=80',
    isAvailable: true,
    createdAt: '2026-11-27T10:00:00Z'
  }
];

const SEED_PARTS_MANUALS = [
  {
    id: 'man-001',
    equipmentMake: 'Tata Hitachi',
    equipmentModel: 'EX 200 LC',
    year: 2023,
    status: 'provided',
    downloadUrl: 'https://rigr.in/manuals/tata-hitachi-ex200lc-schematics.pdf',
    requestedAt: '2026-11-26T16:00:00Z'
  }
];

const SEED_SHARED_TRANSPORTS = [
  {
    id: 'tr-001',
    trailerOwnerAlias: 'ExpressHauler99',
    trailerType: 'low_bed',
    sourceCity: 'Pune',
    destinationCity: 'Nagpur',
    departureDate: '2026-11-30',
    availableCapacityTons: 35,
    estimatedCostSaving: 'Save ₹38,000 (35% off mobilization)',
    routeHighlights: 'Pune ➔ Aurangabad ➔ Amravati ➔ Nagpur',
    contactMasked: '+91 98XXX X4321'
  }
];

const SEED_SERVICE_CENTRES = [
  {
    id: 'sc-001',
    name: 'Hitachi Certified Equipment Care Hub',
    city: 'Pune',
    address: 'Plot 45, MIDC Chakan Phase II, Pune',
    phone: '+91 20 6710 4000',
    specialization: ['Hydraulic Testing Bay', 'Track Press', 'Engine Overhaul'],
    rating: 4.8,
    distanceKm: 8.5,
    latitude: 18.7606,
    longitude: 73.8567,
    verifiedRIGRPartner: true
  }
];

const SEED_OPERATING_ALERTS = [
  {
    id: 'alert-001',
    title: 'GRAP Stage-IV Construction Ban Enforced',
    severity: 'high',
    region: 'Delhi-NCR (Gurugram, Noida, Faridabad)',
    alertType: 'diesel_emission_grap',
    message: 'All non-essential diesel earthmoving machinery prohibited on open sites until air quality index improves.',
    validUntil: '2026-12-05'
  }
];

const SEED_LESSONS = [
  {
    id: 'lsn-01',
    title: 'Preventing Hydraulic Cavitation in Heavy Excavators',
    category: 'hydraulics',
    readTimeMinutes: 3,
    summary: 'Cavitation destroys hydraulic pump brass plates in under 50 operating hours.',
    content: 'Always inspect the hydraulic suction filter strainer before each shift. Operating with restricted suction creates vapor pockets.',
    quiz: {
      question: 'What is the primary cause of hydraulic pump cavitation?',
      options: [
        'Restricted suction line or clogged intake strainer',
        'Cold ambient temperature',
        'High engine RPM at idle',
        'Using synthetic gear grease'
      ],
      correctIndex: 0,
      explanation: 'Restriction on the pump intake creates vacuum cavitation which vaporizes fluid and ruins pump brass plates within hours.'
    },
    rewardPoints: 100,
    completed: false
  }
];

module.exports = {
  SEED_OWNERS,
  SEED_EQUIPMENT,
  SEED_MAINTENANCE,
  SEED_ORDERS,
  SEED_ROI_ANALYTICS,
  SEED_POSTS,
  SEED_PARKING_YARDS,
  SEED_PARKING_RECORDS,
  SEED_REQUIREMENTS,
  SEED_QUOTES,
  SEED_SPARES_RFQ,
  SEED_UNUSED_SPARES,
  SEED_PARTS_MANUALS,
  SEED_SHARED_TRANSPORTS,
  SEED_SERVICE_CENTRES,
  SEED_OPERATING_ALERTS,
  SEED_LESSONS
};
