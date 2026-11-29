# RIGR Owner & Fleet Management Full-Stack Platform 🚜🏗️

> **India's Dedicated Platform for Rig, Crane, Excavator, and Heavy Construction Equipment Owners**

[![Expo SDK 58](https://img.shields.io/badge/Expo-SDK%2058-blue.svg)](https://expo.dev/)
[![React Native](https://img.shields.io/badge/React%20Native-0.88-61DAFB.svg)](https://reactnative.dev/)
[![Node.js Backend](https://img.shields.io/badge/Node.js-Express%205-green.svg)](https://nodejs.org/)
[![Firebase Database](https://img.shields.io/badge/Database-Google%20Firebase%20Firestore-orange.svg)](https://firebase.google.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-blue.svg)](https://www.typescriptlang.org/)
[![Tests](https://img.shields.io/badge/Tests-18%2F18%20Passing-success.svg)](https://jestjs.io/)
[![Bilingual](https://img.shields.io/badge/Language-English%20%7C%20%E0%A4%B9%E0%A4%BF%E0%A4%A8%E0%A5%8D%E0%A4%A6%E0%A5%80-orange.svg)]()
[![Theme](https://img.shields.io/badge/Theme-Light%20High--Contrast-lightgrey.svg)]()

The **RIGR Owner Platform** is a full-stack, enterprise-grade operating system engineered specifically for heavy machinery, rig, crane, excavator, and construction equipment fleet owners across India. It couples a mobile frontend (React Native / Expo SDK 58) with a dedicated **Node.js Express backend** and **Google Firebase (Firestore + Authentication)** database.

---

## 🏛️ System Architecture

```
┌────────────────────────────────────────────────────────────────────────┐
│                      RIGR MOBILE FRONTEND                              │
│       React Native (Expo SDK 58) • Expo Router • Zustand State         │
│     Light Theme (#F8FAFC) • Bilingual (English/Hindi) • Reanimated 4    │
│     Centered Modals • 3-Dots Machinery Edit/Delete Action System       │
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

## 🌟 Core Features & Modules

### 🚜 1. Machines & Listings (`app/(tabs)/index.tsx`, `/api/equipment`)
- **Fleet Catalog**: Showcase and manage fleet equipment with photos, specifications, current operating hours, and location.
- **3-Dots Action Menu**: Each machinery card provides a dedicated 3-dots action menu (`ellipsis-vertical`).
  - **Edit Machinery & Rates**: Centered modal allowing owners to update daily rental rate (₹/day), monthly rental rate (₹/month), machine title, city location, registration/serial number, engine operating hours, year of manufacture, and operational status.
  - **Delete Machinery**: Triggers a high-contrast confirmation modal (`CustomConfirmModal`) to safely remove equipment from the fleet.
- **Machine Operational Status**: Real-time status toggling (*Available*, *On Site*, *Under Maintenance*, *Parked in Yard*, *In Transit*).
- **Strictly Centered Modals**: All popups and dialogs are strictly positioned in the center of the screen (`justifyContent: 'center', alignItems: 'center'`).

### 🔐 2. Authentication & Fleet Company Registration (`app/login.tsx`)
- **Centered Company Branding**: Prominently displays the official **RIGR OWNER** emblem and tagline.
- **Owner Sign In**: Email and password credentials with one-click verified demo autofill.
- **Fleet Company Registration**: Dedicated onboarding flow capturing:
  - Company / Business Name
  - 15-character GST Number (GSTIN) with real-time character counter and validation
  - Company Phone / Mobile Number
  - Company Location (City, State)
  - Business Email with 6-digit OTP verification and 60-second cooldown timer
- **Password Recovery**: Self-serve password reset via verified email OTP (`app/forgot-password.tsx`).

### 📋 3. Quotes, Tenders & Financial ROI (`app/quotes.tsx`)
- **Tender Bidding**: Submit competitive bids on infrastructure project tenders (NHAI, Metro Rail, Viaduct packages).
- **Bid Tracking**: Live status lifecycle (*Submitted ➔ Under Review ➔ Shortlisted ➔ Awarded*).
- **Order Financial ROI**: Profit & loss calculator computing gross contract revenue minus operator salaries, maintenance, machine EMI, and fuel expenses.

### 🔧 4. Maintenance, Parts & Shared Logistics
- **Maintenance Logbook (`app/(tabs)/index.tsx`)**: Digital log recording 250h/500h maintenance, hydraulic flushes, and costs.
- **Spare Parts RFQ (`app/spare-parts.tsx`)**: Broadcast urgent component requests directly to verified suppliers.
- **Surplus Spares Marketplace (`app/spare-parts.tsx`)**: Buy and sell surplus, unused machinery parts peer-to-peer.
- **Shared Transport Trailers (`app/shared-transport.tsx`)**: Book payload space on returning empty low-bed trailers to save up to **40% on mobilization freight**.
- **Service Centres & Geo-Map (`app/service-centres.tsx`)**: Verified diagnostic workshop directory and regional machinery notices (e.g. Delhi-NCR GRAP-4 diesel advisories).

### 🛡️ 5. Anonymized Community & Safety (`app/(tabs)/community.tsx`)
- **Anti-Disintermediation**: Automatic regex masking of Indian phone numbers (`[🔒 Contact Number Removed for Platform Safety]`).
- **Profanity Filter**: Bilingual profanity filtering across English, Hindi, and Hinglish.
- **Anonymous Handles**: Owners interact under generated handles (e.g., `IronCrane42`, `MightyPiler88`).

---

## 🎨 Theme & Visual Design Guidelines

- **Light High-Contrast Palette**:
  - **Canvas / Background**: `#F8FAFC` (Slate-50)
  - **Cards & Surfaces**: `#FFFFFF` with `#E2E8F0` border
  - **Primary Text**: `#0F172A` (Slate-900)
  - **Secondary Text**: `#64748B` (Slate-500)
  - **Primary Accent**: `#D97706` (Amber-600) / `#FEF3C7` (Amber-100 badge)
  - **Success / Verified**: `#059669` (Emerald-600) / `#D1FAE5` (Emerald-100)
  - **Warning / Alert**: `#EA580C` (Orange-600) / `#FFEDD5` (Orange-100)
  - **Danger / Delete**: `#DC2626` (Red-600) / `#FEE2E2` (Red-100)
- **Strict Color Rule**: Blue color is completely prohibited across all screens in accordance with brand identity.
- **Modal Centering**: All modals strictly use centered overlays (`justifyContent: 'center', alignItems: 'center'`).

---

## 📱 Building the Standalone `.apk` File

The project is fully pre-configured for **EAS Cloud Build** to generate standalone Android `.apk` files without needing a local Android Studio / SDK setup:

```bash
# 1. Log in to your free Expo account (if not already logged in)
npx eas-cli login

# 2. Build the standalone APK using the pre-configured preview profile
npx eas-cli build -p android --profile preview
```

- **Profile Configuration**: `eas.json` specifies `"buildType": "apk"` under the `preview` profile.
- **Android Package**: Configured as `com.rigr.owner` in `app.json`.
- **Dependency Compatibility**: `.npmrc` is configured with `legacy-peer-deps=true` to ensure clean cloud installation during the EAS build phase.

---

## 🔒 Security Best Practices

- **Strict Environment Exclusion**: `.gitignore` comprehensively blocks all `.env`, `.env.*`, `*.env`, and `.env.example` files to guarantee that secrets and keys are never pushed to GitHub.
- **Credential Protection**: Private keys (`*.key`, `*.pem`, `*.p12`, `*.p8`), keystores (`*.keystore`, `*.jks`), and service account files (`serviceAccountKey*.json`) are strictly ignored.
- **Zero Hardcoded Secrets**: All API URLs and service credentials resolve through environment variables or secure local configuration.

---

## 🚀 Running the App Locally

### 1. Start the Node.js Backend Server
In your first terminal:
```bash
npm run server
```
- Server starts on `http://localhost:5000`.
- Health check: `http://localhost:5000/api/health`.

### 2. Start the Metro Bundler
In your second terminal:
```bash
npx expo start
```
- **Physical Device**: Scan the QR code using the **Expo Go** app on Android.
- **Web Browser**: Press <kbd>w</kbd> to open at `http://localhost:8081`.
- **Tunnel Mode**: Run `npx expo start --tunnel` if your device and computer are on separate Wi-Fi networks.

### 3. Run Automated Unit Tests
```bash
npm test -- --no-cache
```
- 18 passing tests covering authentication, phone masking, profanity filtering, alias generation, and bilingual dictionary parity.

### 4. Verify TypeScript Types
```bash
npx tsc --noEmit
```
- Exits with code 0 (zero errors).

---

## 📄 License
This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
