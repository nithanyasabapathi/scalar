# NEER-TRACE AI (நீர்-டிரேஸ்) – Intelligent Water Quality & Distribution Intelligence Platform

> **A Voice-First AI, IoT & Spatial Water Intelligence Platform** designed to help communities, municipal engineers, and water authorities monitor water quality, predict contamination trends, detect hydraulic pipeline leakages, and resolve citizen grievances through natural voice interaction.

---

## 🌟 Master Upgrade Innovations & Features

### 1. 🌐 Global Multilingual Translation System (20 Languages)
- **Automatic Language Detection**: Detects user browser locale and persists preference in `localStorage`.
- **Seamless Language Switcher**: Switch anytime from the header navbar with native regional typography.
- **11 Major Indian Languages**:
  - **Tamil (தமிழ்)**, **Hindi (हिन्दी)**, **Telugu (తెలుగు)**, **Malayalam (മലയാളം)**, **Kannada (ಕನ್ನಡ)**, **Bengali (বাংলা)**, **Marathi (मराठी)**, **Gujarati (ગુજરાતી)**, **Punjabi (ਪੰਜਾਬੀ)**, **Odia (ଓଡ଼ିଆ)**, **Urdu (اردو)**, plus **Tanglish**.
- **8 Major International Languages**:
  - **Spanish (Español)**, **French (Français)**, **German (Deutsch)**, **Arabic (العربية)**, **Chinese (中文)**, **Japanese (日本語)**, **Korean (한국어)**, **Portuguese (Português)**.
- **Right-to-Left (RTL) Layout Engine**: Dynamic `dir="rtl"` support for Arabic and Urdu.
- **Fail-Safe Translation Fallback**: English fallback mechanism ensures zero raw interface keys are ever displayed.

---

### 2. 🌊 Premium Animation System & Visual Identity
- **Color Palette**: Deep Blue (`#06152b`, `#0a2540`), Aqua (`#0ea5e9`, `#00bcd4`), Cyan (`#06b6d4`, `#22d3ee`), and White.
- **Animated Water-Wave Canvas**: Layered fluid SVG waves (`animate-wave-slow`, `animate-wave-fast`).
- **Interactive Transmission Grid Map**: Animated fluid particle streams (`animate-pipe-particles`) along transmission lines.
- **Pulsing Sonar Incident Markers**: Animated sonar rings (`animate-leak-sonar`) that highlight anomalous nodes.
- **Voice Waves & Ripples**: Real-time sound-wave bars and pulsating microphone ripple rings.
- **Reduced-Motion Support**: Built-in `@media (prefers-reduced-motion: reduce)` accessibility overrides.

---

### 3. 🧠 Advanced AI Intelligence Engine

#### A. Water Quality Intelligence (WQI)
- Calculates a weighted Water Quality Index ($0 - 100$) based on pH, Turbidity, TDS, and Temperature against **BIS IS 10500** standards.
- Evaluates risk levels (*Optimal*, *Acceptable*, *High Risk*) with plain-language explanations and recommended laboratory bacteriological tests.

#### B. Predictive Analytics (24-Hour Forecast)
- Autoregressive spatial-temporal lag models forecasting water clarity over $+6\text{h}$, $+12\text{h}$, $+18\text{h}$, and $+24\text{h}$.
- Dual-boundary confidence bands with real-time confidence scores ($88\% - 95\%$).

#### C. Hydraulic Leakage Detection Intelligence
- Real-time differential pressure telemetry and mass-balance deficit monitoring across District Metered Areas (DMA-04).
- Pinpoints suspect pipe segments (e.g. `SEG-DMA4-B: 700mm DI line`), coordinates, estimated water loss ($\text{kL/day}$), and step-by-step acoustic inspection plans.

#### D. Complaint Intelligence
- Automatic classification of citizen voice/text complaints into categories and urgency levels.
- Spatial hotspot clustering detecting duplicate grievances within the same ward/arterial corridor.
- Executive summaries and recommended field squad allocations.

#### E. Explainable AI (XAI)
For every detected anomaly, displays transparent model attribution answering:
1. *What was detected?*
2. *Which readings contributed?*
3. *Why is it important?*
4. *What is the estimated risk?*
5. *What should the authority investigate?*
6. *How confident is the model?*

---

### 4. 🤖 Multilingual NEER-TRACE AI Assistant
- Interactive floating conversational assistant available across all views.
- Natural language query answering on drinking water safety, network anomalies, and municipal grievances.
- Speech-to-Text (STT) and Text-to-Speech (TTS) audio replay in user's selected language.
- Explicitly distinguishes verified sensor readings from simulated information and AI predictions.

---

### 5. 👥 Role-Based Experiences

| Role | Target Audience | Primary Features |
| :--- | :--- | :--- |
| **Citizen Portal** | Residents, rural households, elderly | Big pulsing voice microphone orb, natural spoken Q&A, voice complaint filing, ticket status stepper, tap clarity status, rainfall correlation. |
| **Water Engineer** | Field engineers, SCADA operators | Interactive GIS network map, hydraulic leakage surveillance, 24h predictive curves, incident triage, XAI diagnostic modal, acoustic inspection steps. |
| **Administrator** | Municipal directors, regulators | SCADA executive KPIs, station-wise monitoring grid, complaint dispatch desk, team assignment, downloadable **CSV** and **JSON** audit reports, hardware node registry. |

---

### 6. 🚨 Intelligent Alert Management System
- 4 Alert Categories:
  - `Information`
  - `Warning`
  - `High Risk`
  - `Critical Investigation Required`
- Complete alert lifecycle: `Active` $\to$ `Acknowledged` $\to$ `Resolved` with engineer assignment and timestamped audit logs.

---

### 7. 🔒 Drinking-Water Safety Notice
> **Important**: Sensor telemetry reflects physical clarity, dissolved solids, and distribution pressure. Official drinking-water safety certification strictly requires accredited statutory laboratory bacteriological and chemical testing according to **BIS IS 10500** standards.

---

## 🚀 Running the Upgraded Platform

### 1. Full-Stack Production Server (Port 5001)
```bash
cd server
npm start
```
*Serves the REST API on `http://localhost:5001/api` and the full compiled client on `http://localhost:5001`.*

### 2. Frontend Development Server (Port 5173)
```bash
cd client
npm run dev
```
*Hot module reloading on `http://localhost:5173`.*
