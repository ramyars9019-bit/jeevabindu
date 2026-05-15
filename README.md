project title: Jeeva Bindhu Healthcare blood donation

App Overview:
Jeeva-Bindu (जीव-बिंदु — "Life Drop") is a Rapid Response Blood Donor Directory designed to solve the critical problem of blood unavailability in rural India. It connects patients at taluka-level hospitals with nearby, verified, eligible blood donors within the Golden Hour (60 minutes).

Core Innovation: Location-First Matching
Alerts sent only to donors in the same Panchayat/Town
Real-time push notifications delivered within 5 seconds
One-tap "I'm Coming" response prevents duplicate efforts
90-day donor eligibility tracking ensures safety

Problem Statement
In taluka-level hospitals, finding a blood donor for rare groups like O-negative is a crisis. People post on WhatsApp, but those messages often reach the wrong people or reach too late. There is no "Live Directory" of volunteers who are ready to donate in that specific town.

Objectives:
To develop a real-time, location-based blood donor directory for quick emergency response. 
To enable users to register as voluntary blood donors with essential details such as blood group, age, and location. 
To implement an instant alert system that notifies only eligible and nearby donors during emergencies. 
To provide a feature for donors to indicate “I’m Coming”, reducing duplication and confusion. 
To incorporate a donor eligibility tracker based on the standard 90-day donation cycle.

Technology Stack
┌─────────────────────────────────────────┐
│         PRESENTATION LAYER              │
│  Android (Java/Kotlin) + Material 3     │
└─────────────────────────────────────────┘
              ↓
┌─────────────────────────────────────────┐
│          BUSINESS LOGIC LAYER           │
│  - Eligibility Calculator               │
│  - Location Matcher                     │
│  - Notification Handler                 │
│  - GenAI Helper                         │
└─────────────────────────────────────────┘
              ↓
┌─────────────────────────────────────────┐
│           DATA LAYER                    │
│  - Firebase Realtime DB                 │
│  - SharedPreferences                    │
│  - Room DB (Offline Cache)              │
└─────────────────────────────────────────┘
              ↓
┌─────────────────────────────────────────┐
│         EXTERNAL SERVICES               │
│  - Firebase Authentication (Phone)      │
│  - Firebase Cloud Messaging (FCM)       │
│  - Gemini 1.5 Flash API                 │
│  - Firebase Cloud Functions             │
└─────────────────────────────────────────┘

Component Architecture


Jeeva-Bindu Android App
│
├── Presentation Layer
│   ├── Activities / Screens
│   │   ├── MainActivity
│   │   ├── LoginActivity
│   │   ├── RegisterActivity
│   │   ├── OnboardingActivity
│   │   ├── DashboardActivity
│   │   ├── EmergencyPostActivity
│   │   ├── DonorsActivity
│   │   ├── RespondActivity
│   │   ├── HealthActivity
│   │   └── ProfileActivity
│   │
│   └── XML Layouts
│       ├── activity_login.xml
│       ├── activity_register.xml
│       ├── activity_onboarding.xml
│       ├── activity_dashboard.xml
│       ├── activity_emergency_post.xml
│       ├── activity_donors.xml
│       ├── activity_respond.xml
│       ├── activity_health.xml
│       └── activity_profile.xml
│
├── Business Logic Layer
│   ├── FirebaseHelper
│   │   ├── Save donor details
│   │   ├── Create emergency alert
│   │   ├── Save “I’m Coming” response
│   │   ├── Close / fulfill alert
│   │   ├── Save donation logs
│   │   └── Save live location
│   │
│   ├── JeevaMessagingService
│   │   └── Handles Firebase Cloud Messaging alerts
│   │
│   ├── Eligibility Logic
│   │   └── Calculates next donation date using 90-day rule
│   │
│   ├── Location Logic
│   │   └── Captures donor live latitude and longitude
│   │
│   └── Simulated OTP Logic
│       └── Verifies donor phone number using demo OTP
│
├── Data Layer
│   ├── Models
│   │   ├── Donor
│   │   ├── EmergencyAlert
│   │   ├── DonationRecord
│   │   └── LiveLocation
│   │
│   ├── Firebase Realtime Database
│   │   ├── donors
│   │   ├── alerts
│   │   ├── responses
│   │   ├── donationLogs
│   │   └── liveLocations
│   │
│   └── Local Storage
│       └── SharedPreferences
│           ├── Login status
│           ├── Donor basic details
│           └── Last alert data
│
└── External Integrations
    ├── Firebase Realtime Database
    ├── Firebase Cloud Messaging
    ├── Google Play Services Location
    ├── Android Emulator / Android Device
    └── Generative AI for development support
