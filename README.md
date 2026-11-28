# RIGR Owner & Fleet Management Mobile App 🚜🏗️

> **India's Dedicated Platform for Rig, Crane, and Heavy Construction Equipment Owners**

[![Expo SDK 58](https://img.shields.io/badge/Expo-SDK%2058-blue.svg)](https://expo.dev/)
[![React Native](https://img.shields.io/badge/React%20Native-0.88-61DAFB.svg)](https://reactnative.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-blue.svg)](https://www.typescriptlang.org/)
[![Tests](https://img.shields.io/badge/Tests-13%2F13%20Passing-success.svg)](https://jestjs.io/)
[![Bilingual](https://img.shields.io/badge/Language-English%20%7C%20%E0%A4%B9%E0%A4%BF%E0%A4%A8%E0%A5%8D%E0%A4%A6%E0%A5%80-orange.svg)]()

The **RIGR Owner App** is a specialized cross-platform mobile application built specifically for heavy machinery, rig, crane, excavator, and construction equipment fleet owners across India. It provides a complete operating system for equipment owners—combining fleet availability management, quotation bidding on infrastructure tenders, order fulfillment pipelines, yard parking staging, peer-to-peer spare parts trading, shared logistics, and an anonymous, fraud-protected community.

---

## 🌟 All 22 Features (Version 1 & Version 2)

### 🚜 Machines & Listings
* **1. List Machines (`app/(tabs)/index.tsx`)**: Easily add, showcase, and catalog fleet machinery with photos, daily/monthly rates, operating weights, and technical specs.
* **2. Machine Operational Status (`app/(tabs)/index.tsx`)**: Real-time status toggling with color-coded badges (*Available*, *On Site*, *Under Maintenance*, *Parked in Yard*, *In Transit*).
* **3. Regional Geo-Map Integration (`app/service-centres.tsx`)**: Regional map tracking fleet locations, active contractor job sites, staging depots, and service centers.

### 📋 Quotes & Orders
* **4. Submit Quotes (`app/quotes.tsx`)**: Submit competitive bid quotes against open infrastructure tenders (NHAI, metro rail, highway packages) with custom lead times, operator inclusion, and terms.
* **5. Quote History (`app/quotes.tsx`)**: Live tracking of submitted bids (*Submitted ➔ Under Review ➔ Shortlisted ➔ Awarded*).
* **6. Order Financial ROI Analytics (`app/quotes.tsx`)**: Automatic profit & loss ledger calculating gross revenue minus operator salaries, routine maintenance, equipment EMI, and fuel costs to show net profit and ROI %.

### 🔧 Maintenance, Parts & Service
* **7. Maintenance Data Logbook (`app/(tabs)/index.tsx`)**: Comprehensive digital service logbook tracking routine 250h/500h checks, hydraulic overhauls, engine work, service dates, and expenses.
* **8. Spare Parts RFQ (`app/spare-parts.tsx`)**: Broadcast urgent component requests (hydraulic pumps, seal kits, teeth) directly to verified parts distributors.
* **9. Unused Spares Marketplace (`app/spare-parts.tsx`)**: Peer-to-peer yard marketplace enabling owners to list and sell surplus, idle spare parts to other contractors.
* **10. Factory Parts Manual Requests (`app/spare-parts.tsx`)**: 1-tap technical requests to retrieve official manufacturer workshop parts catalogs and hydraulic schematics.
* **11. Service Centres Directory (`app/service-centres.tsx`)**: Verified diagnostic workshop network with ratings, distance in km, and direct service bay calling.
* **12. Expert Help (`app/(tabs)/index.tsx`)**: Request on-site senior hydraulic/mechanical technicians with emergency breakdown priority.
* **13. Shared Transport Trailers (`app/shared-transport.tsx`)**: Book payload space on returning, semi-empty low-bed and multi-axle trailers to save up to **40% on machine mobilization freight**.

### ⏰ Reminders & Alerts
* **14. Maintenance Service Countdown (`app/(tabs)/index.tsx`)**: Visual countdown alerts on machine cards indicating hours remaining until mandatory 250h/500h servicing.
* **15. Paperwork & Compliance Reminders (`app/(tabs)/index.tsx`)**: Advance renewal notifications for commercial insurance, road tax, and fitness certificates.
* **16. Local Operating Alerts (`app/service-centres.tsx`)**: Real-time advisories regarding regional construction bans (e.g., Delhi-NCR GRAP Stage 4 diesel bans) and highway wide-load transport windows.

### 🛡️ Community, Trust & Anti-Disintermediation
* **17. Owner Community Feed (`app/(tabs)/community.tsx`)**: Moderated discussion forum to exchange machine troubleshooting advice, operator leads, and market rate benchmarks.
* **18. Profanity & Abuse Filter (`src/services/moderation.ts`)**: Automated lexicon filter censoring English, Hindi (Devanagari), and Hinglish abusive words with `***`.
* **19. Contact Number Masking (`src/services/moderation.ts`)**: Advanced regex engine detecting standard and obfuscated 10-digit Indian mobile numbers, instantly replacing them with `[🔒 Contact Number Removed for Platform Safety]` to keep deals on-platform.
* **20. Auto-Assigned Display Names (`src/services/aliasGenerator.ts`)**: Users interact anonymously under generated heavy-machinery handles (e.g. `IronCrane42`, `MightyPiler88`) with a customizable shuffle picker.
* **21. Business Verification (KYC) (`app/kyc.tsx`)**: Multi-step business verification requiring PAN, GSTIN, business type, and document attachments verified via the Operations Admin Console.

### 🏆 Engagement & Gamification
* **22. Equipment Lessons & Perks (`app/lessons.tsx`)**: Daily bite-sized machine maintenance masterclasses with interactive quizzes awarding **RIGR Perks Points** redeemable for maintenance discounts and depot fees.

---

## 🏗️ Technology Stack

| Layer | Technology | Description |
| :--- | :--- | :--- |
| **Framework** | **React Native (Expo SDK 58)** | Unified cross-platform codebase supporting Android, iOS, and Web. |
| **Routing** | **Expo Router v58** | File-based navigation with native tabs, modal stacks, and deep linking. |
| **Language** | **TypeScript 5.7 (Strict)** | 100% typed entities, components, and state management. |
| **State Management** | **Zustand** | Lightweight, reactive centralized store with offline optimism. |
| **Localization** | **i18next + react-i18next** | Bilingual English & Hindi translation dictionaries with instant runtime toggling. |
| **Icons & UI** | **@expo/vector-icons** | Universal cross-platform Ionicons and vector glyphs. |
| **Testing** | **Jest + ts-jest** | Automated unit testing for regex moderation, alias generation, and i18n parity. |

---

## 📁 Project Directory Structure

```
d:\RIGR\
├── app/                              # Expo Router File-Based Routing
│   ├── (tabs)/                       # The 4 Core Bottom Tabs
│   │   ├── _layout.tsx               # Tab navigator with bilingual labels
│   │   ├── index.tsx                 # Tab 1: Equipment listings & maintenance log
│   │   ├── community.tsx             # Tab 2: Anonymized moderated community feed
│   │   ├── orders.tsx                # Tab 3: Rental fulfillment milestone pipeline
│   │   └── parking.tsx               # Tab 4: Staging yards & parking slots
│   ├── quotes.tsx                    # Quotes, tenders & order ROI analytics
│   ├── spare-parts.tsx               # Spare parts RFQ, marketplace & manuals
│   ├── shared-transport.tsx          # Shared low-bed transport trailers
│   ├── service-centres.tsx           # Regional map, service centres & alerts
│   ├── lessons.tsx                   # Equipment masterclasses & prize quiz
│   ├── kyc.tsx                       # Business KYC verification & alias selector
│   ├── admin.tsx                     # Operations Admin Console
│   ├── teaser.tsx                    # Logged-out guest teaser preview
│   └── _layout.tsx                   # Root stack layout & global providers
├── src/
│   ├── components/
│   │   ├── CustomConfirmModal.tsx    # High-contrast dark confirmation dialogs
│   │   ├── LiquidFlowAnimation.tsx   # Reanimated 60fps hydraulic fluid simulation
│   │   └── TopHeader.tsx             # Clean ultra-compact header with brand badge
│   ├── services/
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
├── tests/
│   ├── moderation.test.ts            # Unit tests for Indian phone & abuse filters
│   ├── aliasGenerator.test.ts        # Unit tests for anonymous alias generation
│   └── i18n.test.ts                  # Translation dictionary parity tests
├── package.json
└── tsconfig.json
```

---

## 🚀 Getting Started

### 1. Prerequisites
- **Node.js** v18+ (tested on Node v22)
- **npm** or **bun**

### 2. Installation
```bash
# Clone the repository
git clone https://github.com/Ayush08k/RigrAdminApp.git
cd RigrAdminApp

# Install dependencies
npm install --legacy-peer-deps
```

### 3. Run on Mobile (via Expo Go)
```bash
npm start
```
- Open **Expo Go** on your Android or iPhone and scan the displayed QR code.
- If using public or mobile hotspot Wi-Fi, run with tunnel mode:
  ```bash
  npx expo start --tunnel
  ```

### 4. Run in Web Browser
```bash
npm run web
```
- Opens the app at `http://localhost:8081` with mobile responsive view.

### 5. Run Automated Tests
```bash
npm test
```
- Executes Jest test suite validating phone masking regex, alias generators, and English/Hindi dictionary key parity.

---

## 🔒 Security & Privacy Features
- **Zero Disintermediation**: All contact numbers in community threads are censored to protect platform deals.
- **Identity Privacy**: Fleet owners interact exclusively under anonymous aliases (`IronCrane42`). Real legal identities are kept private and accessible only to verified billing/admin operations.
- **KYC Verification**: Rigorous document upload flow for business PAN and GSTIN before listings go live.

---

## 📄 License
This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
