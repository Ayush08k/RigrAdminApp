/**
 * Firebase Admin SDK Configuration
 * Connects to Google Cloud Firestore & Firebase Auth.
 * Includes graceful in-memory Firestore-compatible adapter for local development when credentials are not yet supplied.
 */

const admin = require('firebase-admin');
const { 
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
} = require('../data/mockData');

let firestoreInstance = null;
let authInstance = null;
let isConnectedToCloudFirebase = false;

// 1. In-Memory Firestore-compatible Store Adapter (for local development & offline testing)
class MemoryCollectionReference {
  constructor(name, initialData = []) {
    this.name = name;
    this.items = [...initialData];
  }

  async get() {
    return {
      empty: this.items.length === 0,
      size: this.items.length,
      docs: this.items.map(item => ({
        id: item.id || `doc-${Date.now()}`,
        data: () => ({ ...item }),
        exists: true
      }))
    };
  }

  doc(id) {
    const self = this;
    return {
      async get() {
        const item = self.items.find(i => i.id === id);
        return {
          id,
          exists: !!item,
          data: () => item ? ({ ...item }) : null
        };
      },
      async set(data, options = {}) {
        const index = self.items.findIndex(i => i.id === id);
        const record = { id, ...data };
        if (index >= 0) {
          self.items[index] = options.merge ? { ...self.items[index], ...record } : record;
        } else {
          self.items.unshift(record);
        }
        return { writeTime: new Date() };
      },
      async update(data) {
        const index = self.items.findIndex(i => i.id === id);
        if (index >= 0) {
          self.items[index] = { ...self.items[index], ...data };
          return { writeTime: new Date() };
        }
        throw new Error(`Document ${id} not found in collection ${self.name}`);
      },
      async delete() {
        self.items = self.items.filter(i => i.id !== id);
        return { writeTime: new Date() };
      }
    };
  }

  async add(data) {
    const id = data.id || `${this.name}-${Date.now()}`;
    const record = { id, ...data };
    this.items.unshift(record);
    return this.doc(id);
  }

  where(field, op, value) {
    const filtered = this.items.filter(item => {
      if (op === '==') return item[field] === value;
      if (op === '!=') return item[field] !== value;
      if (op === '>') return item[field] > value;
      if (op === '<') return item[field] < value;
      return true;
    });
    return new MemoryCollectionReference(this.name, filtered);
  }

  orderBy(field, direction = 'asc') {
    const sorted = [...this.items].sort((a, b) => {
      if (direction === 'desc') {
        return (b[field] || '') > (a[field] || '') ? 1 : -1;
      }
      return (a[field] || '') > (b[field] || '') ? 1 : -1;
    });
    return new MemoryCollectionReference(this.name, sorted);
  }

  limit(count) {
    return new MemoryCollectionReference(this.name, this.items.slice(0, count));
  }
}

class MemoryFirestore {
  constructor() {
    this.collections = {
      owners: new MemoryCollectionReference('owners', SEED_OWNERS),
      equipment: new MemoryCollectionReference('equipment', SEED_EQUIPMENT),
      maintenance: new MemoryCollectionReference('maintenance', SEED_MAINTENANCE),
      orders: new MemoryCollectionReference('orders', SEED_ORDERS),
      roi_analytics: new MemoryCollectionReference('roi_analytics', SEED_ROI_ANALYTICS),
      community_posts: new MemoryCollectionReference('community_posts', SEED_POSTS),
      parking_yards: new MemoryCollectionReference('parking_yards', SEED_PARKING_YARDS),
      parking_records: new MemoryCollectionReference('parking_records', SEED_PARKING_RECORDS),
      requirements: new MemoryCollectionReference('requirements', SEED_REQUIREMENTS),
      quotes: new MemoryCollectionReference('quotes', SEED_QUOTES),
      spare_parts_rfq: new MemoryCollectionReference('spare_parts_rfq', SEED_SPARES_RFQ),
      unused_spares: new MemoryCollectionReference('unused_spares', SEED_UNUSED_SPARES),
      parts_manuals: new MemoryCollectionReference('parts_manuals', SEED_PARTS_MANUALS),
      shared_transports: new MemoryCollectionReference('shared_transports', SEED_SHARED_TRANSPORTS),
      service_centres: new MemoryCollectionReference('service_centres', SEED_SERVICE_CENTRES),
      operating_alerts: new MemoryCollectionReference('operating_alerts', SEED_OPERATING_ALERTS),
      lessons: new MemoryCollectionReference('lessons', SEED_LESSONS),
    };
  }

  collection(name) {
    if (!this.collections[name]) {
      this.collections[name] = new MemoryCollectionReference(name, []);
    }
    return this.collections[name];
  }
}

// 2. Initialize Firebase Admin SDK
function initFirebase() {
  try {
    const projectId = process.env.FIREBASE_PROJECT_ID;
    const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
    const privateKey = process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n');

    if (projectId && clientEmail && privateKey) {
      admin.initializeApp({
        credential: admin.credential.cert({
          projectId,
          clientEmail,
          privateKey,
        }),
      });
      firestoreInstance = admin.firestore();
      authInstance = admin.auth();
      isConnectedToCloudFirebase = true;
      console.log('✅ Connected to Google Cloud Firebase (Firestore & Auth)');
    } else if (process.env.GOOGLE_APPLICATION_CREDENTIALS) {
      admin.initializeApp({
        credential: admin.credential.applicationDefault()
      });
      firestoreInstance = admin.firestore();
      authInstance = admin.auth();
      isConnectedToCloudFirebase = true;
      console.log('✅ Connected to Firebase via Application Default Credentials');
    } else {
      console.log('ℹ️  No cloud Firebase credentials supplied. Using high-performance in-memory Firestore adapter.');
      console.log('💡 TIP: Set FIREBASE_PROJECT_ID, FIREBASE_CLIENT_EMAIL, and FIREBASE_PRIVATE_KEY in .env to connect to live Google Cloud Firestore.');
      firestoreInstance = new MemoryFirestore();
      authInstance = null;
    }
  } catch (error) {
    console.warn('⚠️ Firebase Admin initialization encountered an error:', error.message);
    console.log('ℹ️  Falling back to simulated Firestore store.');
    firestoreInstance = new MemoryFirestore();
  }
}

initFirebase();

module.exports = {
  db: firestoreInstance,
  auth: authInstance,
  isCloudFirebase: () => isConnectedToCloudFirebase
};
