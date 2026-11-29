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
    currentHours: 2460,
    compliance: {
      insuranceExpiryDate: '2027-04-15',
      fitnessExpiryDate: '2027-02-28',
      roadTaxExpiryDate: '2027-06-30'
    },
    specifications: {
      operatingWeight: '20.5 Ton',
      engineHp: '133 HP',
      bucketCapacity: '0.92 cu.m'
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
    compliance: {
      insuranceExpiryDate: '2026-12-18',
      fitnessExpiryDate: '2027-01-10'
    },
    specifications: {
      operatingWeight: '80 Ton',
      boomLength: '58 m',
      engineHp: '285 HP'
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
    compliance: {
      insuranceExpiryDate: '2027-08-20',
      fitnessExpiryDate: '2027-08-20'
    },
    specifications: {
      operatingWeight: '7.8 Ton',
      engineHp: '76 HP'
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
    compliance: {
      insuranceExpiryDate: '2026-12-25',
      fitnessExpiryDate: '2027-03-14'
    },
    specifications: {
      operatingWeight: '38 Ton',
      engineHp: '230 HP'
    },
    photos: ['https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=600&q=80'],
    createdAt: '2026-04-12T14:00:00Z'
  },
  {
    id: 'eq-005',
    ownerId: 'usr-rigr-owner-001',
    title: 'Kobelco SK380XDLC Heavy Mining Excavator',
    category: 'excavator',
    make: 'Kobelco',
    model: 'SK380XDLC',
    year: 2023,
    registrationNumber: 'KA-34-EX-9921',
    status: 'on_site',
    locationCity: 'Bellary',
    locationState: 'Karnataka',
    dailyRate: 28000,
    monthlyRate: 620000,
    currentHours: 3120,
    compliance: {
      insuranceExpiryDate: '2027-05-18',
      fitnessExpiryDate: '2027-05-10',
      roadTaxExpiryDate: '2027-07-31'
    },
    specifications: {
      operatingWeight: '37.8 Ton',
      engineHp: '268 HP',
      bucketCapacity: '2.1 cu.m'
    },
    photos: ['https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=600&q=80'],
    createdAt: '2026-05-20T09:00:00Z'
  },
  {
    id: 'eq-006',
    ownerId: 'usr-rigr-owner-001',
    title: 'ACE 25X 25-Ton Mobile Pick & Carry Crane',
    category: 'mobile_crane',
    make: 'ACE',
    model: '25X Multi-Drive',
    year: 2024,
    registrationNumber: 'TN-11-MC-3041',
    status: 'available',
    locationCity: 'Sriperumbudur',
    locationState: 'Tamil Nadu',
    dailyRate: 16000,
    monthlyRate: 360000,
    currentHours: 840,
    compliance: {
      insuranceExpiryDate: '2027-09-30',
      fitnessExpiryDate: '2027-09-15'
    },
    specifications: {
      operatingWeight: '25 Ton',
      engineHp: '160 HP',
      boomLength: '24 m'
    },
    photos: ['https://images.unsplash.com/photo-1541888946425-d0fbb186156a?auto=format&fit=crop&w=600&q=80'],
    createdAt: '2026-06-15T11:30:00Z'
  },
  {
    id: 'eq-007',
    ownerId: 'usr-rigr-owner-001',
    title: 'Caterpillar 140K Motor Grader',
    category: 'motor_grader',
    make: 'Caterpillar',
    model: '140K Cat',
    year: 2022,
    registrationNumber: 'MH-31-MG-6218',
    status: 'in_transit',
    locationCity: 'Nagpur',
    locationState: 'Maharashtra',
    dailyRate: 22000,
    monthlyRate: 480000,
    currentHours: 3740,
    compliance: {
      insuranceExpiryDate: '2027-01-20',
      fitnessExpiryDate: '2027-03-25'
    },
    specifications: {
      operatingWeight: '17.5 Ton',
      engineHp: '190 HP',
      bladeWidth: '14 ft moldboard'
    },
    photos: ['https://images.unsplash.com/photo-1581094288338-2314dddb7ece?auto=format&fit=crop&w=600&q=80'],
    createdAt: '2026-07-01T15:00:00Z'
  },
  {
    id: 'eq-008',
    ownerId: 'usr-rigr-owner-001',
    title: 'Hamm 311 Soil Compactor & Vibratory Roller',
    category: 'compactor',
    make: 'Hamm',
    model: '311 Soil Roller',
    year: 2023,
    registrationNumber: 'GJ-01-CR-8492',
    status: 'under_maintenance',
    locationCity: 'Ahmedabad',
    locationState: 'Gujarat',
    dailyRate: 11000,
    monthlyRate: 240000,
    currentHours: 2190,
    compliance: {
      insuranceExpiryDate: '2027-03-12',
      fitnessExpiryDate: '2027-04-18'
    },
    specifications: {
      operatingWeight: '11.2 Ton',
      engineHp: '134 HP',
      drumWidth: '2.14 m'
    },
    photos: ['https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=600&q=80'],
    createdAt: '2026-08-10T10:00:00Z'
  },
  {
    id: 'eq-009',
    ownerId: 'usr-rigr-owner-001',
    title: 'Putzmeister BSF 36-4 Concrete Boom Pump',
    category: 'boom_pump',
    make: 'Putzmeister',
    model: 'BSF 36-4',
    year: 2024,
    registrationNumber: 'TS-09-BP-4471',
    status: 'available',
    locationCity: 'Hyderabad',
    locationState: 'Telangana',
    dailyRate: 35000,
    monthlyRate: 780000,
    currentHours: 1150,
    compliance: {
      insuranceExpiryDate: '2027-11-20',
      fitnessExpiryDate: '2027-11-15'
    },
    specifications: {
      operatingWeight: '28 Ton',
      verticalReach: '35.6 m',
      outputRate: '160 cu.m/hr'
    },
    photos: ['https://images.unsplash.com/photo-1578328819058-b69f3a3b0f6b?auto=format&fit=crop&w=600&q=80'],
    createdAt: '2026-09-05T08:00:00Z'
  },
  {
    id: 'eq-010',
    ownerId: 'usr-rigr-owner-001',
    title: 'Komatsu WA380-6 Heavy Wheel Loader',
    category: 'wheel_loader',
    make: 'Komatsu',
    model: 'WA380-6',
    year: 2022,
    registrationNumber: 'WB-39-WL-5198',
    status: 'parked',
    locationCity: 'Durgapur',
    locationState: 'West Bengal',
    dailyRate: 18000,
    monthlyRate: 390000,
    currentHours: 4620,
    compliance: {
      insuranceExpiryDate: '2027-02-14',
      fitnessExpiryDate: '2027-06-22'
    },
    specifications: {
      operatingWeight: '18.2 Ton',
      engineHp: '197 HP',
      bucketCapacity: '3.3 cu.m'
    },
    photos: ['https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=600&q=80'],
    createdAt: '2026-10-12T16:00:00Z'
  }
];

const SEED_MAINTENANCE = [
  {
    id: 'maint-001',
    equipmentId: 'eq-001',
    serviceDate: '2026-10-10',
    serviceType: 'routine_250h',
    operatingHours: 2250,
    cost: 16500,
    vendorName: 'Tata Hitachi Authorized Pune Depot',
    notes: 'Engine oil 15W40, fuel filter and hydraulic return filter replaced.',
    nextDueHours: 2500
  },
  {
    id: 'maint-001b',
    equipmentId: 'eq-001',
    serviceDate: '2026-11-20',
    serviceType: 'hydraulic_oil_flush',
    operatingHours: 2440,
    cost: 8200,
    vendorName: 'Chakan Hydraulic Specialists',
    notes: 'Auxiliary line quick-coupler seals replaced and pressure tested at 320 bar.',
    nextDueHours: 2750
  },
  {
    id: 'maint-002',
    equipmentId: 'eq-002',
    serviceDate: '2026-09-01',
    serviceType: 'major_500h',
    operatingHours: 4000,
    cost: 42000,
    vendorName: 'Sany Heavy Workshop Panvel',
    notes: 'Full boom wire rope tension calibration and slew ring greasing.',
    nextDueHours: 4500
  },
  {
    id: 'maint-003',
    equipmentId: 'eq-003',
    serviceDate: '2026-10-25',
    serviceType: 'routine_250h',
    operatingHours: 750,
    cost: 12400,
    vendorName: 'JCB Pasco Heavy Earthmoving - Gurugram',
    notes: 'Transmission fluid flush, hydraulic strainer clean and grease pack.',
    nextDueHours: 1000
  },
  {
    id: 'maint-004',
    equipmentId: 'eq-004',
    serviceDate: '2026-11-02',
    serviceType: 'overhaul',
    operatingHours: 5180,
    cost: 65000,
    vendorName: 'Deccan Piling Specialist Workshop',
    notes: 'Rotary head kelly bar guide bushings overhauled and crowd cylinder seals replaced.',
    nextDueHours: 5680
  },
  {
    id: 'maint-005',
    equipmentId: 'eq-005',
    serviceDate: '2026-10-18',
    serviceType: 'wear_replacement',
    operatingHours: 3050,
    cost: 28000,
    vendorName: 'Bellary Mining Equipment Support',
    notes: 'Heavy rock bucket teeth and corner adapters replaced with Hensley hammerless teeth.',
    nextDueHours: 3500
  }
];

const SEED_ORDERS = [
  {
    id: 'ord-001',
    orderNumber: 'RIGR-2026-9481',
    equipmentId: 'eq-002',
    equipmentTitle: 'Sany SCC800C 80-Ton Crawler Crane',
    clientName: 'L&T Transportation Infra - Package 4',
    clientProjectName: 'Navi Mumbai International Airport Expressway Site',
    siteLocation: 'Navi Mumbai International Airport Expressway Site',
    startDate: '2026-10-15',
    endDate: '2026-12-31',
    monthlyRate: 850000,
    totalContractValue: 2125000,
    fulfillmentStatus: 'active_on_site',
    paymentStatus: 'advance_paid',
    amountPaid: 850000,
    milestones: [
      { status: 'confirmed', timestamp: '2026-10-10T11:00:00Z', notes: 'PO released and mobilization advance received' },
      { status: 'dispatched', timestamp: '2026-10-12T14:30:00Z', notes: 'Trailer convoy mobilized via Navi Mumbai' },
      { status: 'active_on_site', timestamp: '2026-10-15T08:00:00Z', notes: 'Crane load-tested and certified by Third Party' }
    ]
  },
  {
    id: 'ord-002',
    orderNumber: 'RIGR-2026-8812',
    equipmentId: 'eq-005',
    equipmentTitle: 'Kobelco SK380XDLC Heavy Mining Excavator',
    clientName: 'Jindal Steel & Mining Ltd',
    clientProjectName: 'Sandur Iron Ore Mining Block 3',
    siteLocation: 'Sandur Iron Ore Mining Block 3, Bellary',
    startDate: '2026-11-01',
    endDate: '2027-04-30',
    monthlyRate: 620000,
    totalContractValue: 3720000,
    fulfillmentStatus: 'active_on_site',
    paymentStatus: 'advance_paid',
    amountPaid: 1240000,
    milestones: [
      { status: 'confirmed', timestamp: '2026-10-25T14:30:00Z', notes: 'Contract executed with fuel supplied in pit' },
      { status: 'dispatched', timestamp: '2026-10-28T09:00:00Z', notes: 'Delivered on 50ft drop-deck low-bed' },
      { status: 'active_on_site', timestamp: '2026-11-01T07:00:00Z', notes: 'Commissioned on bench 4 ore face' }
    ]
  },
  {
    id: 'ord-003',
    orderNumber: 'RIGR-2026-7241',
    equipmentId: 'eq-007',
    equipmentTitle: 'Caterpillar 140K Motor Grader',
    clientName: 'Afcons Infrastructure Pvt Ltd',
    clientProjectName: 'Samruddhi Mahamarg Link Expressway Package 2',
    siteLocation: 'Samruddhi Mahamarg Link Expressway Package 2, Nagpur',
    startDate: '2026-11-28',
    endDate: '2027-02-28',
    monthlyRate: 480000,
    totalContractValue: 1440000,
    fulfillmentStatus: 'dispatched',
    paymentStatus: 'pending',
    amountPaid: 0,
    milestones: [
      { status: 'confirmed', timestamp: '2026-11-26T09:00:00Z', notes: 'Agreement locked on dry hire basis' },
      { status: 'dispatched', timestamp: '2026-11-28T06:30:00Z', notes: 'Loaded on return low-bed trailer' }
    ]
  },
  {
    id: 'ord-004',
    orderNumber: 'RIGR-2026-6190',
    equipmentId: 'eq-001',
    equipmentTitle: 'Tata Hitachi EX 200 LC Excavator',
    clientName: 'Hindustan Construction Co (HCC)',
    clientProjectName: 'Mumbai Coastal Road Marine Drive Package',
    siteLocation: 'Mumbai Coastal Road Marine Drive Package',
    startDate: '2026-08-01',
    endDate: '2026-10-31',
    monthlyRate: 340000,
    totalContractValue: 1020000,
    fulfillmentStatus: 'completed',
    paymentStatus: 'settled',
    amountPaid: 1020000,
    milestones: [
      { status: 'confirmed', timestamp: '2026-07-20T10:00:00Z', notes: 'Contract signed' },
      { status: 'dispatched', timestamp: '2026-07-28T10:00:00Z', notes: 'Site delivery complete' },
      { status: 'active_on_site', timestamp: '2026-08-01T08:00:00Z', notes: 'Reclamation work in progress' },
      { status: 'completed', timestamp: '2026-10-31T18:00:00Z', notes: 'Demobilization sign-off received' }
    ]
  },
  {
    id: 'ord-005',
    orderNumber: 'RIGR-2026-5502',
    equipmentId: 'eq-009',
    equipmentTitle: 'Putzmeister BSF 36-4 Concrete Boom Pump',
    clientName: 'NCC Limited - Urban Infrastructure',
    clientProjectName: 'Hyderabad Airport Metro Express Line',
    siteLocation: 'Hyderabad Airport Metro Express Line, Hyderabad',
    startDate: '2026-12-05',
    endDate: '2027-02-05',
    monthlyRate: 780000,
    totalContractValue: 1560000,
    fulfillmentStatus: 'confirmed',
    paymentStatus: 'advance_paid',
    amountPaid: 780000,
    milestones: [
      { status: 'confirmed', timestamp: '2026-11-28T16:00:00Z', notes: 'Advance escrow confirmed; scheduled dispatch Dec 4' }
    ]
  }
];

const SEED_ROI_ANALYTICS = [
  {
    orderId: 'ord-001',
    equipmentTitle: 'Sany SCC800C 80-Ton Crawler Crane',
    orderCode: 'RIGR-2026-9481',
    grossRevenue: 1700000,
    fuelCost: 0,
    operatorSalary: 95000,
    maintenanceExpense: 42000,
    emiExpense: 220000,
    platformFee: 34000,
    netProfit: 1309000,
    roiPercentage: 77.0
  },
  {
    orderId: 'ord-002',
    equipmentTitle: 'Kobelco SK380XDLC Heavy Mining Excavator',
    orderCode: 'RIGR-2026-8812',
    grossRevenue: 1240000,
    fuelCost: 160000,
    operatorSalary: 85000,
    maintenanceExpense: 38000,
    emiExpense: 180000,
    platformFee: 24800,
    netProfit: 752200,
    roiPercentage: 60.7
  },
  {
    orderId: 'ord-003',
    equipmentTitle: 'Caterpillar 140K Motor Grader',
    orderCode: 'RIGR-2026-7241',
    grossRevenue: 960000,
    fuelCost: 120000,
    operatorSalary: 68000,
    maintenanceExpense: 22000,
    emiExpense: 135000,
    platformFee: 19200,
    netProfit: 595800,
    roiPercentage: 62.1
  },
  {
    orderId: 'ord-004',
    equipmentTitle: 'Tata Hitachi EX 200 LC Excavator',
    orderCode: 'RIGR-2026-6190',
    grossRevenue: 1020000,
    fuelCost: 110000,
    operatorSalary: 72000,
    maintenanceExpense: 28000,
    emiExpense: 140000,
    platformFee: 20400,
    netProfit: 649600,
    roiPercentage: 63.7
  },
  {
    orderId: 'ord-005',
    equipmentTitle: 'Putzmeister BSF 36-4 Concrete Boom Pump',
    orderCode: 'RIGR-2026-5502',
    grossRevenue: 1560000,
    fuelCost: 0,
    operatorSalary: 90000,
    maintenanceExpense: 35000,
    emiExpense: 210000,
    platformFee: 31200,
    netProfit: 1193800,
    roiPercentage: 76.5
  }
];

const SEED_POSTS = [
  {
    id: 'post-101',
    authorAlias: 'MightyPiler88',
    category: 'troubleshooting',
    title: 'Hitachi EX200 hydraulic pump overheating after 5 hours continuous trenching',
    content: 'Engine oil is good, hydraulic filters replaced 150 hours ago. Any reliable hydraulic engineer in Pune area?',
    likesCount: 14,
    commentsCount: 2,
    createdAt: '2026-11-28T09:30:00Z',
    hasMaskedPhone: false,
    likedByMe: false
  },
  {
    id: 'post-102',
    authorAlias: 'NCR_DozerPro',
    category: 'market_rates',
    title: 'GRAP-4 Stage restrictions update for Delhi-NCR: Are BS-IV machines allowed on night shifts?',
    content: 'CAQM order says non-essential construction halted. Our site engineer claims night shift utility trenching is exempt. Anyone operating in Gurgaon currently?',
    likesCount: 22,
    commentsCount: 3,
    createdAt: '2026-11-28T14:10:00Z',
    hasMaskedPhone: false,
    likedByMe: true
  },
  {
    id: 'post-103',
    authorAlias: 'RockCrusher44',
    category: 'troubleshooting',
    title: 'Fuel consumption benchmark: Tata Hitachi EX210 vs Komatsu PC210 in basalt rock cutting',
    content: 'We are logging 16.5 L/hr on EX210 with rock breaker vs 14.8 L/hr on Komatsu PC210 under identical duty cycles. What are you guys getting on hard granite?',
    likesCount: 19,
    commentsCount: 2,
    createdAt: '2026-11-28T18:45:00Z',
    hasMaskedPhone: false,
    likedByMe: false
  },
  {
    id: 'post-104',
    authorAlias: 'PilerGuru07',
    category: 'operators',
    title: 'Urgent certified Casagrande / Sany piling rig operators needed in Vadodara Bullet Train corridor',
    content: 'Need 2 senior operators with minimum 5 years experience on hydraulic rotary piling rigs. Good accommodation, food, and ₹48,000 monthly in hand. Contact me at [🔒 Contact Number Removed for Platform Safety].',
    likesCount: 31,
    commentsCount: 4,
    createdAt: '2026-11-29T08:15:00Z',
    hasMaskedPhone: true,
    likedByMe: false
  },
  {
    id: 'post-105',
    authorAlias: 'HighwayMaster21',
    category: 'market_rates',
    title: 'Motor Grader monthly rental rates benchmark for NHAI expressway packages across Western India',
    content: 'Current dry rates for 140 HP class graders are averaging ₹4.6L to ₹5.2L/month depending on laser leveling attachments. Don’t undercut market rates fellows.',
    likesCount: 27,
    commentsCount: 1,
    createdAt: '2026-11-29T11:50:00Z',
    hasMaskedPhone: false,
    likedByMe: true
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
    name: 'Panvel Heavy Equipment Terminal',
    city: 'Navi Mumbai, Maharashtra',
    capacity: '120 Slots (18 Available)',
    security: 'CCTV Surveillance, Mobile Crane On-Site',
    ratePerDay: 400
  },
  {
    id: 'yard-3',
    name: 'Chakan Industrial Logistics Yard',
    city: 'Pune, Maharashtra',
    capacity: '60 Slots (22 Available)',
    security: 'Perimeter Fence, Hydraulic Service Bay',
    ratePerDay: 300
  },
  {
    id: 'yard-4',
    name: 'Nelamangala Heavy Equipment Hub',
    city: 'Bangalore, Karnataka',
    capacity: '90 Slots (41 Available)',
    security: '24/7 CCTV, High-Capacity Low-Bed Trailer Ramp',
    ratePerDay: 380
  },
  {
    id: 'yard-5',
    name: 'Sanand GIDC Machinery Staging Depot',
    city: 'Ahmedabad, Gujarat',
    capacity: '75 Slots (29 Available)',
    security: 'Armed Perimeter Security, High-Pressure Wash Bay',
    ratePerDay: 320
  }
];

const SEED_PARKING_RECORDS = [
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
  },
  {
    id: 'prk-002',
    equipmentId: 'eq-010',
    equipmentTitle: 'Komatsu WA380-6 Heavy Wheel Loader',
    yardName: 'Sanand GIDC Machinery Staging Depot',
    city: 'Ahmedabad, Gujarat',
    slotNumber: 'Slot A-06',
    checkInDate: '2026-11-20T14:30:00Z',
    status: 'parked_active',
    securityContact: 'Sanand Yard Supervisor (+91 79 2658 9911)',
    dailyCharge: 320,
    notes: 'Heavy earthmover staging slot with weekly engine turnover protocol.'
  },
  {
    id: 'prk-003',
    equipmentId: 'eq-003',
    equipmentTitle: 'JCB 3DX Super EcoXcellence Backhoe',
    yardName: 'Panvel Heavy Equipment Terminal',
    city: 'Navi Mumbai, Maharashtra',
    slotNumber: 'Slot C-22',
    checkInDate: '2026-10-10T12:00:00Z',
    status: 'checked_out',
    securityContact: 'Panvel Gate Security (+91 22 2748 1199)',
    dailyCharge: 400,
    notes: 'Dispatched for Gurugram road rehabilitation project.'
  }
];

const SEED_REQUIREMENTS = [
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
  },
  {
    id: 'req-tnd-03',
    clientName: 'RVNL High-Speed Rail Viaduct Package C4',
    category: 'piling_rig',
    city: 'Vadodara',
    state: 'Gujarat',
    durationMonths: 8,
    startDate: '2027-01-10',
    budgetMonthly: 1050000,
    description: 'Rotary hydraulic piling rig required for 1500mm diameter foundation pile drilling down to 32 meters in rocky strata.',
    quotesCount: 3,
    status: 'open'
  },
  {
    id: 'req-tnd-04',
    clientName: 'Dedicated Freight Corridor Corp (DFCCIL)',
    category: 'motor_grader',
    city: 'Rewari / Dadri Corridor',
    state: 'Haryana',
    durationMonths: 5,
    startDate: '2026-12-20',
    budgetMonthly: 490000,
    description: '14ft blade heavy motor grader for subgrade leveling and sub-ballast embankment spreading along rail corridor.',
    quotesCount: 1,
    status: 'open'
  },
  {
    id: 'req-tnd-05',
    clientName: 'Megha Engineering & Infra (MEIL)',
    category: 'boom_pump',
    city: 'Hyderabad Regional Ring Road',
    state: 'Telangana',
    durationMonths: 3,
    startDate: '2027-02-01',
    budgetMonthly: 800000,
    description: '36-meter truck mounted concrete boom pump with certified operator for elevated viaduct pier casting.',
    quotesCount: 5,
    status: 'open'
  }
];

const SEED_QUOTES = [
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
  },
  {
    id: 'quote-02',
    requirementId: 'req-tnd-03',
    equipmentId: 'eq-004',
    equipmentTitle: 'Casagrande B125 Hydraulic Piling Rig',
    clientName: 'RVNL High-Speed Rail',
    monthlyBidRate: 980000,
    mobilizationDays: 5,
    operatorIncluded: true,
    notes: 'Includes senior certified rig operator with 8 years high-speed rail piling experience.',
    status: 'submitted',
    submittedAt: '2026-11-25T14:30:00Z'
  },
  {
    id: 'quote-03',
    requirementId: 'req-tnd-04',
    equipmentId: 'eq-007',
    equipmentTitle: 'Caterpillar 140K Motor Grader',
    clientName: 'DFCCIL Rail Corridor',
    monthlyBidRate: 475000,
    mobilizationDays: 4,
    operatorIncluded: false,
    notes: 'Fitted with laser leveling mast and Trimble 3D guidance brackets.',
    status: 'under_review',
    submittedAt: '2026-11-27T16:00:00Z'
  },
  {
    id: 'quote-04',
    requirementId: 'req-tnd-05',
    equipmentId: 'eq-009',
    equipmentTitle: 'Putzmeister BSF 36-4 Concrete Boom Pump',
    clientName: 'Megha Engineering (MEIL)',
    monthlyBidRate: 780000,
    mobilizationDays: 2,
    operatorIncluded: true,
    notes: 'Equipped with ESSER high-pressure twin pipes and radio remote joystick.',
    status: 'submitted',
    submittedAt: '2026-11-28T11:15:00Z'
  }
];

const SEED_SPARES_RFQ = [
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
  },
  {
    id: 'rfq-02',
    ownerId: 'usr-rigr-owner-001',
    partName: 'Slew Ring Bearing Assembly',
    partNumber: 'SN-SCC800-SRB-9',
    machineMakeModel: 'Sany SCC800C Crawler Crane',
    quantity: 1,
    urgency: 'scheduled_overhaul',
    locationCity: 'Navi Mumbai',
    status: 'open',
    createdAt: '2026-11-28T16:30:00Z'
  },
  {
    id: 'rfq-03',
    ownerId: 'usr-rigr-owner-001',
    partName: 'Kelly Bar Drive Keys & Recoil Spring Set',
    partNumber: 'CSG-B125-KB-04',
    machineMakeModel: 'Casagrande B125 XP Piling Rig',
    quantity: 4,
    urgency: 'urgent_48h',
    locationCity: 'Manesar',
    status: 'quotes_received',
    createdAt: '2026-11-29T10:00:00Z'
  },
  {
    id: 'rfq-04',
    ownerId: 'usr-rigr-owner-001',
    partName: 'Grader Circle Drive Motor & Pinion Gear',
    partNumber: 'CAT-140K-CD-11',
    machineMakeModel: 'Caterpillar 140K Motor Grader',
    quantity: 1,
    urgency: 'scheduled_overhaul',
    locationCity: 'Nagpur',
    status: 'open',
    createdAt: '2026-11-29T15:00:00Z'
  }
];

const SEED_UNUSED_SPARES = [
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
  },
  {
    id: 'spare-03',
    sellerAlias: 'RockPiler99',
    sellerCity: 'Pune',
    partName: 'Komatsu PC210 Heavy Duty Track Rollers (Pair)',
    partCategory: 'undercarriage',
    condition: 'surplus_unused',
    price: 18500,
    suitableMachines: 'Komatsu PC200 / PC210-8 / PC210-10',
    photoUrl: 'https://images.unsplash.com/photo-1578328819058-b69f3a3b0f6b?auto=format&fit=crop&w=400&q=80',
    isAvailable: true,
    createdAt: '2026-11-26T14:15:00Z'
  },
  {
    id: 'spare-04',
    sellerAlias: 'DieselCommander19',
    sellerCity: 'Nagpur',
    partName: 'Cummins 6BT 24V Heavy Duty Starter Motor',
    partCategory: 'electrical',
    condition: 'brand_new',
    price: 15200,
    suitableMachines: 'Tata Hitachi EX200, ACE 25X, Escorts Cranes',
    photoUrl: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=400&q=80',
    isAvailable: true,
    createdAt: '2026-11-27T09:40:00Z'
  },
  {
    id: 'spare-05',
    sellerAlias: 'HighLiftFleet',
    sellerCity: 'Chennai',
    partName: 'Putzmeister DN125 Twin-Wall Concrete Delivery Pipe (3m length)',
    partCategory: 'delivery_line',
    condition: 'brand_new',
    price: 11000,
    suitableMachines: 'Putzmeister BSF 36 / Schwing Stetter Boom Pumps',
    photoUrl: 'https://images.unsplash.com/photo-1541888946425-d0fbb186156a?auto=format&fit=crop&w=400&q=80',
    isAvailable: true,
    createdAt: '2026-11-28T12:00:00Z'
  }
];

const SEED_PARTS_MANUALS = [
  {
    id: 'pman-01',
    equipmentMake: 'Casagrande',
    equipmentModel: 'B125 XP Piling Rig',
    year: 2021,
    status: 'provided',
    downloadUrl: 'https://rigr.in/manuals/casagrande-b125-parts.pdf',
    requestedAt: '2026-11-15T09:00:00Z'
  },
  {
    id: 'pman-02',
    equipmentMake: 'Sany',
    equipmentModel: 'SCC800C Crawler Crane',
    year: 2022,
    status: 'provided',
    downloadUrl: 'https://rigr.in/manuals/sany-scc800c-hydraulics.pdf',
    requestedAt: '2026-11-18T14:20:00Z'
  },
  {
    id: 'pman-03',
    equipmentMake: 'Kobelco',
    equipmentModel: 'SK380XDLC Mining Excavator',
    year: 2023,
    status: 'provided',
    downloadUrl: 'https://rigr.in/manuals/kobelco-sk380xdlc-parts.pdf',
    requestedAt: '2026-11-22T10:45:00Z'
  },
  {
    id: 'pman-04',
    equipmentMake: 'Caterpillar',
    equipmentModel: '140K Motor Grader',
    year: 2022,
    status: 'searching',
    requestedAt: '2026-11-28T17:10:00Z'
  }
];

const SEED_SHARED_TRANSPORTS = [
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
  },
  {
    id: 'tr-03',
    trailerOwnerAlias: 'SouthernHauler44',
    trailerType: 'semi_low_bed',
    sourceCity: 'Chennai Ennore Port',
    destinationCity: 'Bangalore Nelamangala Hub',
    departureDate: '2026-12-04',
    availableCapacityTons: 32,
    estimatedCostSaving: 'Save ₹21,000 (~38%)',
    routeHighlights: 'Returning after port machinery delivery via NH-48; full air suspension and load securing belts.',
    contactMasked: '[Book via RIGR Platform Dispatch]'
  },
  {
    id: 'tr-04',
    trailerOwnerAlias: 'DeccanLogistics07',
    trailerType: 'low_bed',
    sourceCity: 'Hyderabad ORR Junction',
    destinationCity: 'Nagpur Multi-Modal Hub',
    departureDate: '2026-12-07',
    availableCapacityTons: 28,
    estimatedCostSaving: 'Save ₹19,500 (~36%)',
    routeHighlights: 'Drop-deck heavy trailer with mechanical ramps returning north along NH-44 corridor.',
    contactMasked: '[Book via RIGR Platform Dispatch]'
  }
];

const SEED_SERVICE_CENTRES = [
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
  },
  {
    id: 'sc-03',
    name: 'North India Heavy Earthmoving Diagnostic Depot',
    city: 'Faridabad / NCR',
    address: 'Sector 58 Heavy Machinery Zone, Faridabad, Haryana',
    phone: '+91 129 418 7700',
    specialization: ['Electronic Telematics', 'ECU Flashing', 'Hydraulic Calibration'],
    rating: 4.9,
    distanceKm: 22.0,
    latitude: 28.3412,
    longitude: 77.3189,
    verifiedRIGRPartner: true
  },
  {
    id: 'sc-04',
    name: 'Deccan Heavy Piling & Crane Service Works',
    city: 'Bangalore',
    address: 'National Highway 48, Nelamangala Machinery Hub, Bangalore',
    phone: '+91 80 2839 5544',
    specialization: ['Kelly Bar Straightening', 'Rotary Head Drives', 'Slew Gearboxes'],
    rating: 4.7,
    distanceKm: 18.6,
    latitude: 13.0982,
    longitude: 77.3912,
    verifiedRIGRPartner: true
  },
  {
    id: 'sc-05',
    name: 'Central India Earthmover Diagnostic Bay',
    city: 'Nagpur',
    address: 'MIDC Industrial Area, Hingna Road, Nagpur, Maharashtra',
    phone: '+91 712 258 3311',
    specialization: ['Cat & Komatsu Diagnostics', 'Cylinder Resealing', 'Track Pin Overhauls'],
    rating: 4.8,
    distanceKm: 11.4,
    latitude: 21.1145,
    longitude: 79.0018,
    verifiedRIGRPartner: true
  }
];

const SEED_OPERATING_ALERTS = [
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
  },
  {
    id: 'alt-03',
    title: 'Western Ghats Quarrying & Blasting Moratorium',
    severity: 'high',
    region: 'Ratnagiri, Sindhudurg, Uttara Kannada',
    alertType: 'quarry_moratorium',
    message: 'District authorities have suspended rock blasting and heavy hydraulic breaker excavation near fragile hill slopes.',
    validUntil: '2026-12-18'
  },
  {
    id: 'alt-04',
    title: 'Samruddhi Mahamarg Heavy ODC Convoy Window',
    severity: 'medium',
    region: 'Nagpur to Shirdi Corridor (NH-701A)',
    alertType: 'traffic_advisory',
    message: 'Night transport window (11:00 PM - 05:00 AM) mandatory for all multi-axle trailer mobilizations exceeding 50 Ton gross weight.',
    validUntil: '2026-12-25'
  }
];

const SEED_LESSONS = [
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
  },
  {
    id: 'lsn-03',
    title: 'Crane Safe Load Indicator (SLI) Pre-Lift Checks',
    category: 'crane_safety',
    readTimeMinutes: 3,
    summary: 'Prevent catastrophic boom buckling through daily load-moment indicator verification.',
    content: 'Never bypass the Anti-Two-Block (A2B) switch or override crane SLI cut-offs. Always verify boom angle sensor alignment and check calibration certificates before lifting precast concrete girders.',
    quiz: {
      question: 'What is the primary danger of bypassing the Anti-Two-Block (A2B) safety switch?',
      options: [
        'Excessive diesel consumption in the crane hoist engine',
        'The hook block can collide with the boom tip sheave, snapping the hoist rope',
        'The outrigger hydraulic cylinders will lose pressure',
        'The slew swing brake will disengage automatically'
      ],
      correctIndex: 1,
      explanation: 'Two-blocking pulls the hook directly against the boom tip, instantly overloading and snapping the wire rope, dropping the suspended load.'
    },
    rewardPoints: 100,
    completed: false
  },
  {
    id: 'lsn-04',
    title: 'Heavy Diesel Turbocharger Cool-Down Procedure',
    category: 'engine_care',
    readTimeMinutes: 2,
    summary: 'Why idling your excavator engine for 3 minutes before shut-down saves ₹90,000.',
    content: 'Turbochargers spin at over 100,000 RPM reaching 700°C. Immediate key-off stops oil circulation while the impeller is still spinning red-hot, baking oil inside the shaft bearing into abrasive carbon sludge.',
    quiz: {
      question: 'Why must a turbo-diesel engine idle for 2-3 minutes after heavy duty work before shutoff?',
      options: [
        'To allow the alternator to recharge the starter batteries',
        'To allow engine oil to circulate and dissipate extreme heat from turbo bearings',
        'To drain excess diesel back into the primary fuel tank',
        'To recalibrate common-rail fuel injector solenoids'
      ],
      correctIndex: 1,
      explanation: 'Allowing the turbo to spool down while fresh oil flows prevents oil coking and shaft seizure.'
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
