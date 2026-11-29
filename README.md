# RIGR Owner & Fleet Management Full-Stack Platform 🚜🏗️

> **India's Dedicated Platform for Rig, Crane, and Heavy Construction Equipment Owners**

[![Expo SDK 58](https://img.shields.io/badge/Expo-SDK%2058-blue.svg)](https://expo.dev/)
[![React Native](https://img.shields.io/badge/React%20Native-0.88-61DAFB.svg)](https://reactnative.dev/)
[![Node.js Backend](https://img.shields.io/badge/Node.js-Express%205-green.svg)](https://nodejs.org/)
[![Firebase Database](https://img.shields.io/badge/Database-Google%20Firebase%20Firestore-orange.svg)](https://firebase.google.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-blue.svg)](https://www.typescriptlang.org/)
[![Tests](https://img.shields.io/badge/Tests-18%2F18%20Passing-success.svg)](https://jestjs.io/)
[![Bilingual](https://img.shields.io/badge/Language-English%20%7C%20%E0%A4%B9%E0%A4%BF%E0%A4%A8%E0%A5%8D%E0%A4%A6%E0%A5%80-orange.svg)]()

The **RIGR Owner Platform** is a full-stack, enterprise-grade operating system engineered specifically for heavy machinery, rig, crane, excavator, and construction equipment fleet owners across India. It couples a mobile frontend (React Native / Expo SDK 58) with a dedicated **Node.js Express backend** and **Google Firebase (Firestore + Authentication)** database.

---

## 🏛️ System Architecture

```
┌────────────────────────────────────────────────────────────────────────┐
│                      RIGR MOBILE FRONTEND                              │
│       React Native (Expo SDK 58) • Expo Router • Zustand State         │
│     Bilingual (English/Hindi) • Reanimated 4 Liquid Flow Animation     │
└───────────────────▲────────────────────────────────▲───────────────────┘
                    │                                │
            REST API Calls (fetch)           Firebase Client SDK
                    │                                │
┌───────────────────▼────────────────────────────────▼───────────────────┐
│                    NODE.JS / EXPRESS 5 BACKEND API                     │
│                  Server Port: 5000 (server/index.js)                   │
│   • Auth & OTP Engine        • Equipment & Telematics Fleet API        │
│   • Orders & ROI Ledger      • Anonymized & Moderated Community        │
│   • Staging Yard & Parking   • Spares RFQ & Surplus Yard Market        │
│   • Low-bed Transport Share  • Diagnostic Service Directory & Alerts   │
└───────────────────────────────────▲────────────────────────────────────┘
                                    │
                         Firebase Admin SDK (v14)
                                    │
┌───────────────────────────────────▼────────────────────────────────────┐
│                    GOOGLE FIREBASE CLOUD DATABASE                      │
│                                                                        │
│   🔥 Cloud Firestore Collections:                                      │
│      owners, equipment, maintenance, orders, roi_analytics,            │
│      posts, parking_yards, parking_records, requirements, quotes,      │
│      spares_rfq, unused_spares, parts_manuals, shared_transports,      │
│      service_centres, operating_alerts, lessons                        │
│                                                                        │
│   🔐 Firebase Authentication:                                          │
│      Email/Password Credentials, Google OAuth, 1-Time Password Reset   │
│                                                                        │
│   ⚡ Dual-Mode Firestore Adapter:                                       │
│      Automatically falls back to a zero-config in-memory Firestore     │
│      adapter with complete seed data when running locally/offline!     │
└────────────────────────────────────────────────────────────────────────┘
```

---

## 🌟 All 22 Features

### 🚜 Machines & Listings
* **1. List Machines (`app/(tabs)/index.tsx`, `/api/equipment`)**: Easily showcase and catalog fleet machinery with photos, daily/monthly rental rates, operating tonnage, and technical specs.
* **2. Machine Operational Status (`app/(tabs)/index.tsx`, `PATCH /api/equipment/:id/status`)**: Real-time status toggling (*Available*, *On Site*, *Under Maintenance*, *Parked in Yard*, *In Transit*) backed by custom dark confirmation dialogs.
* **3. Regional Geo-Map Integration (`app/service-centres.tsx`)**: Visual map tracking fleet locations, active contractor job sites, staging depots, and service centers.

### 📋 Quotes & Orders
* **4. Submit Quotes (`app/quotes.tsx`, `POST /api/quotes/submit`)**: Submit competitive bids on open infrastructure tenders (NHAI, metro rail, highway packages) with custom lead times, operator inclusion, and terms.
* **5. Quote History (`app/quotes.tsx`, `GET /api/quotes/my-quotes`)**: Live tracking of submitted bids (*Submitted ➔ Under Review ➔ Shortlisted ➔ Awarded*).
* **6. Order Financial ROI Analytics (`app/quotes.tsx`, `GET /api/orders/:id/roi`)**: Profit & loss ledger automatically computing gross revenue minus operator salaries, routine maintenance, equipment EMI, and fuel costs to calculate net margin and ROI %.

### 🔧 Maintenance, Parts & Service
* **7. Maintenance Data Logbook (`app/(tabs)/index.tsx`, `/api/equipment/:id/maintenance`)**: Digital service logbook recording 250h/500h checks, hydraulic overhauls, engine work, service dates, and expenses.
* **8. Spare Parts RFQ (`app/spare-parts.tsx`, `/api/spares/rfq`)**: Broadcast urgent component requests (hydraulic pumps, seal kits, teeth) directly to verified parts distributors.
* **9. Unused Spares Marketplace (`app/spare-parts.tsx`, `/api/spares/unused`)**: Peer-to-peer yard marketplace enabling owners to list and sell surplus, idle spare parts to other contractors.
* **10. Factory Parts Manual Requests (`app/spare-parts.tsx`, `/api/spares/manuals`)**: 1-tap technical requests to retrieve official manufacturer workshop parts catalogs and hydraulic schematics.
* **11. Service Centres Directory (`app/service-centres.tsx`, `/api/logistics/service-centres`)**: Verified diagnostic workshop network with ratings, distance in km, and direct service bay calling.
* **12. Expert Help (`app/(tabs)/index.tsx`)**: Request on-site senior hydraulic/mechanical technicians with emergency breakdown priority.
* **13. Shared Transport Trailers (`app/shared-transport.tsx`, `/api/logistics/shared-transports`)**: Book payload space on returning, semi-empty low-bed and multi-axle trailers to save up to **40% on machine mobilization freight**.

### ⏰ Reminders & Alerts
* **14. Maintenance Service Countdown (`app/(tabs)/index.tsx`)**: Visual countdown alerts on machine cards indicating hours remaining until mandatory 250h/500h servicing.
* **15. Paperwork & Compliance Reminders (`app/(tabs)/index.tsx`)**: Advance renewal notifications for commercial insurance, road tax, and fitness certificates.
* **16. Local Operating Alerts (`app/service-centres.tsx`, `/api/logistics/alerts`)**: Real-time advisories regarding regional construction bans (e.g., Delhi-NCR GRAP Stage 4 diesel bans) and highway wide-load transport windows.

### 🛡️ Community, Trust & Anti-Disintermediation
* **17. Owner Community Feed (`app/(tabs)/community.tsx`, `/api/community/posts`)**: Moderated discussion forum to exchange machine troubleshooting advice, operator leads, and market rate benchmarks.
* **18. Profanity & Abuse Filter (`src/services/moderation.ts`, `server/routes/community.js`)**: Dual frontend & backend lexicon filter censoring English, Hindi (Devanagari), and Hinglish abusive words with `***`.
* **19. Contact Number Masking (`src/services/moderation.ts`, `server/routes/community.js`)**: Regex engine detecting standard and obfuscated 10-digit Indian mobile numbers, instantly replacing them with `[🔒 Contact Number Removed for Platform Safety]` to prevent off-platform disintermediation.
* **20. Auto-Assigned Display Names (`src/services/aliasGenerator.ts`)**: Users interact anonymously under generated heavy-machinery handles (e.g. `IronCrane42`, `MightyPiler88`) with a customizable shuffle picker.
* **21. Business Verification (KYC) (`app/kyc.tsx`, `POST /api/auth/kyc`)**: Multi-step business verification requiring PAN, GSTIN, business type, and document attachments verified via the Operations Admin Console.

### 🏆 Engagement & Gamification
* **22. Equipment Lessons & Perks (`app/lessons.tsx`, `/api/lessons`)**: Daily bite-sized machine maintenance masterclasses with interactive quizzes awarding **RIGR Perks Points** redeemable for maintenance discounts and depot fees.

---

## 🛠️ Technology Stack

| Layer | Technology | Description |
| :--- | :--- | :--- |
| **Mobile Frontend** | **React Native (Expo SDK 58)** | Unified cross-platform codebase supporting Android, iOS, and Web. |
| **Navigation & Motion** | **Expo Router v58 (Material Up)** | Android Material Design transition (`fade_from_bottom`) with dark `#0B0F19` backdrop preventing white flashing. |
| **Backend Server** | **Node.js + Express 5** | High-performance RESTful API server with CORS and error handling (`server/`). |
| **Database** | **Google Firebase Firestore** | Document database storing fleet, orders, community posts, and quotes collections. |
| **Authentication & Registration** | **Firebase Auth & JWT** | Fleet Company registration (Company name, 15-char GSTIN, Phone, Location, Verified Email with 60s OTP), Password reset, and Google OAuth. |
| **State Management** | **Zustand** | Lightweight, reactive centralized store with optimistic updates and offline resilience. |
| **Localization** | **i18next + react-i18next** | Bilingual English & Hindi translation dictionaries with instant runtime toggling. |
| **Animation** | **React Native Reanimated 4** | 60 FPS hydraulic liquid flow simulation with ambient particle physics. |
| **Testing** | **Jest + ts-jest** | Automated test suite validating auth registration, moderation regex, alias generation, and i18n parity. |

---

## 📁 Project Directory Structure

```
d:\RIGR\
├── app/                              # Expo Router Mobile Screens
│   ├── (tabs)/                       # Core Bottom Tabs
│   │   ├── _layout.tsx               # Tab navigator with sceneStyle: #0B0F19
│   │   ├── index.tsx                 # Tab 1: Equipment listings & maintenance log
│   │   ├── community.tsx             # Tab 2: Anonymized moderated community feed
│   │   ├── orders.tsx                # Tab 3: Rental fulfillment milestone pipeline
│   │   ├── parking.tsx               # Tab 4: Staging yards & parking slots
│   │   └── other.tsx                 # Tab 5: Other features hub (KYC, Quotes, Spares, Admin, etc.)
│   ├── login.tsx                     # Owner Email/Password Login & Full Company Registration with OTP
│   ├── forgot-password.tsx           # 1-Time Password Reset OTP with 60s cooldown
│   ├── quotes.tsx                    # Quotes, tenders & order ROI analytics
│   ├── spare-parts.tsx               # Spare parts RFQ, marketplace & manuals
│   ├── shared-transport.tsx          # Shared low-bed transport trailers
│   ├── service-centres.tsx           # Regional map, service centres & alerts
│   ├── lessons.tsx                   # Equipment masterclasses & prize quiz
│   ├── kyc.tsx                       # Business KYC verification & alias selector
│   ├── admin.tsx                     # Operations Admin Console
│   └── _layout.tsx                   # Material Up motion stack, dark theme provider & confirm modal
├── server/                           # Node.js Express Backend
│   ├── config/
│   │   └── firebase.js               # Firebase Admin SDK & In-Memory Firestore Adapter
│   ├── data/
│   │   └── mockData.js               # Seed dataset covering all 22 RIGR features
│   ├── routes/
│   │   ├── auth.js                   # Login, Google OAuth, OTP reset, KYC API
│   │   ├── equipment.js              # Equipment fleet, status updates, maintenance logs
│   │   ├── orders.js                 # Orders pipeline & ROI calculation
│   │   ├── community.js              # Posts, comments, auto phone masking
│   │   ├── parking.js                # Yards, slot check-in, gate passes
│   │   ├── quotes.js                 # Contractor tenders & bid submissions
│   │   ├── spares.js                 # Spare parts RFQ, yard marketplace, manuals
│   │   ├── logistics.js              # Shared low-bed trailers, service centres, alerts
│   │   └── lessons.js                # Masterclasses, quizzes, perks reward points
│   └── index.js                      # Express server entrypoint & health check
├── src/
│   ├── components/
│   │   ├── CustomConfirmModal.tsx    # High-contrast dark confirmation dialogs
│   │   ├── LiquidFlowAnimation.tsx   # Reanimated 60fps hydraulic fluid simulation
│   │   └── TopHeader.tsx             # Clean ultra-compact header with brand badge
│   ├── services/
│   │   ├── api.ts                    # Typed client API SDK connecting to Node.js backend
│   │   ├── firebase.ts               # Client Firebase SDK configuration
│   │   ├── moderation.ts             # Phone masking & profanity filtering engine
│   │   ├── aliasGenerator.ts         # Anonymous machinery handle generator
│   │   └── i18n.ts                   # i18next runtime initialization
│   ├── locales/
│   │   ├── en.json                   # English translation dictionary
│   │   └── hi.json                   # Hindi translation dictionary (हिन्दी)
│   ├── store/
│   │   └── index.ts                  # Central Zustand state store & seed data
│   └── types/
│       └── index.ts                  # TypeScript definitions for all 22 features
├── tests/                            # Automated Jest Test Suite
├── .env.example                      # Environment variables template
├── package.json
└── tsconfig.json
```

---

## 📡 REST API Endpoints Reference

The Node.js backend runs on `http://localhost:5000` (or the port specified in `.env`).

| Category | Method | Endpoint | Description |
| :--- | :--- | :--- | :--- |
| **System** | `GET` | `/api/health` | Service health status, database connection mode, and uptime. |
| **Auth** | `POST` | `/api/auth/login` | Owner email and password authentication. |
| **Auth** | `POST` | `/api/auth/google` | Google OAuth authentication and auto-registration. |
| **Auth** | `POST` | `/api/auth/forgot-password/otp` | Request 1-time password reset OTP (enforces 60-second cooldown timer). |
| **Auth** | `POST` | `/api/auth/forgot-password/verify`| Verify 6-digit OTP and commit new owner password. |
| **Auth** | `POST` | `/api/auth/kyc` | Submit business verification details (PAN, GSTIN, documents). |
| **Equipment** | `GET` | `/api/equipment` | Retrieve all machines registered to the owner's fleet. |
| **Equipment** | `POST` | `/api/equipment` | Register a new machine into the fleet catalog. |
| **Equipment** | `PATCH` | `/api/equipment/:id/status` | Update machine status (`available`, `on_site`, `under_maintenance`, `parked_yard`). |
| **Equipment** | `GET` | `/api/equipment/:id/maintenance`| Fetch maintenance logbook history for a machine. |
| **Equipment** | `POST` | `/api/equipment/:id/maintenance`| Record a new maintenance service or overhaul event. |
| **Orders** | `GET` | `/api/orders` | Fetch active and completed equipment hire contracts. |
| **Orders** | `PATCH` | `/api/orders/:id/milestone` | Advance order progress (`confirmed` ➔ `dispatched` ➔ `active_on_site` ➔ `completed`). |
| **Orders** | `GET` | `/api/orders/:id/roi` | Calculate financial ROI breakdown (Revenue, EMI, Fuel, Net Profit). |
| **Community** | `GET` | `/api/community/posts` | List discussion posts (anonymized aliases and masked contact details). |
| **Community** | `POST` | `/api/community/posts` | Create new post with server-side phone number masking and profanity filter. |
| **Community** | `POST` | `/api/community/posts/:id/comments`| Add comment with server-side phone number masking. |
| **Parking** | `GET` | `/api/parking/yards` | List regional staging depots, capacities, and available parking slots. |
| **Parking** | `POST` | `/api/parking/check-in` | Check a machine into an authorized yard slot. |
| **Parking** | `POST` | `/api/parking/depart` | Issue yard departure gate pass for dispatch. |
| **Quotes** | `GET` | `/api/quotes/requirements` | Browse open infrastructure project tenders requiring machinery. |
| **Quotes** | `POST` | `/api/quotes/submit` | Submit custom quotation bid for a project tender. |
| **Quotes** | `GET` | `/api/quotes/my-quotes` | Track status of all quotes submitted by the owner. |
| **Spares** | `GET` | `/api/spares/rfq` | List urgent spare parts inquiries. |
| **Spares** | `POST` | `/api/spares/rfq` | Broadcast an urgent parts RFQ to verified suppliers. |
| **Spares** | `GET` | `/api/spares/unused` | Browse surplus yard parts listed by other equipment owners. |
| **Spares** | `POST` | `/api/spares/unused` | List surplus parts from owner's yard for sale. |
| **Spares** | `GET` | `/api/spares/manuals` | Request manufacturer workshop parts catalogs. |
| **Logistics** | `GET` | `/api/logistics/shared-transports`| Browse returning empty low-bed trailers. |
| **Logistics** | `POST` | `/api/logistics/shared-transports/:id/book`| Reserve payload space on a returning trailer. |
| **Logistics** | `GET` | `/api/logistics/service-centres` | Directory of verified heavy equipment diagnostic service centres. |
| **Logistics** | `GET` | `/api/logistics/alerts` | Regional construction bans (GRAP-4) and wide-load transport notices. |
| **Lessons** | `GET` | `/api/lessons` | Machinery masterclasses and daily quizzes. |
| **Lessons** | `POST` | `/api/lessons/:id/quiz` | Submit quiz answer and earn RIGR Perks points. |

---

## ⚙️ Environment Configuration

Copy the example environment template:

```bash
cp .env.example .env
```

### Backend Configuration (`.env`)
```ini
# Server Port
PORT=5000
NODE_ENV=development

# Google Firebase Cloud Firestore (Optional - fallback in-memory database used if not set)
FIREBASE_PROJECT_ID=rigr-heavy-equipment
FIREBASE_CLIENT_EMAIL=firebase-adminsdk@rigr-heavy-equipment.iam.gserviceaccount.com
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nMIIEvgIBADANBgkqhkiG9w0BAQEFAASCBKgwggSkAgEAAoIBAQC3...\n-----END PRIVATE KEY-----\n"
```

### Mobile Frontend Configuration (`.env` or Expo Constants)
```ini
# Mobile Backend API URL (use local IP for physical devices e.g. http://192.168.1.10:5000)
EXPO_PUBLIC_API_URL=http://localhost:5000

# Client Firebase SDK (Optional)
EXPO_PUBLIC_FIREBASE_API_KEY=AIzaSyMockApiKeyForDevelopmentOnly123456
EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=rigr-heavy-equipment.firebaseapp.com
EXPO_PUBLIC_FIREBASE_PROJECT_ID=rigr-heavy-equipment
EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET=rigr-heavy-equipment.appspot.com
EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=123456789012
EXPO_PUBLIC_FIREBASE_APP_ID=1:123456789012:web:abcdef1234567890abcdef
```

> [!NOTE]
> **Zero-Config Development**: If Google Cloud Firebase credentials are not supplied, the backend automatically initializes a high-performance in-memory Firestore adapter pre-seeded with all 22 RIGR platform features. You can run and test the complete stack immediately!

---

## 🚀 Getting Started

### 1. Prerequisites
- **Node.js** v18+ (tested on Node.js v22)
- **npm** (or bun)

### 2. Installation
```bash
# Clone the repository
git clone https://github.com/Ayush08k/RigrAdminApp.git
cd RigrAdminApp

# Install all frontend and backend dependencies
npm install --legacy-peer-deps
```

### 3. Start the Node.js Backend Server
In your first terminal:
```bash
npm run server:dev
```
- Server starts on `http://localhost:5000`.
- Health check available at `http://localhost:5000/api/health`.

### 4. Start the Mobile App (Expo)
In your second terminal:
```bash
npm start
```
- **Android / iOS Device**: Open the **Expo Go** app and scan the QR code displayed in the terminal.
- **Web Browser**: Press `w` in the terminal or run `npm run web` to open `http://localhost:8081`.

### 5. Run Automated Tests
```bash
npm test
```
- Runs the Jest test suite covering:
  - Indian 10-digit phone number masking regex (standard and obfuscated).
  - Profanity filtering in English, Hindi, and Hinglish.
  - Machinery anonymous alias generators.
  - Translation key parity across English (`en.json`) and Hindi (`hi.json`).

### 6. Verify TypeScript Types
```bash
npx tsc --noEmit
```

---

## 🔒 Security & Privacy Highlights
- **Anti-Disintermediation**: All contact numbers shared in public forums are automatically masked with `[🔒 Contact Number Removed for Platform Safety]`, ensuring business deals remain within the verified platform escrow.
- **Owner Anonymity**: Fleet owners interact under generated heavy machinery handles (e.g. `IronCrane42`, `HydraulicPiler99`). Real identities remain shielded until contracts are officially awarded.
- **Authentication Security**: 1-time password reset OTPs implement a strict 60-second cooldown timer to prevent brute-force and SMS bombing.
- **Enterprise Dark Theme**: High-contrast slate and amber visual theme (`#0F172A`, `#1E293B`, `#F59E0B`) with custom confirmation popups for critical operations.

---

## 📄 License
This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
