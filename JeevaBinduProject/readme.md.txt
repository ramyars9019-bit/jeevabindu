Jeeva-Bindu: Complete Development Documentation
Standard Operating Procedure (SOP) & Technical Implementation Guide
Version: 1.0
Platform: Android (API 23+)
Document Type: Comprehensive SOP & Development File
Last Updated: 2024

TABLE OF CONTENTS
Executive Summary
Problem Statement & Vision
Project Scope
Technical Architecture
Development Setup
Complete Code Implementation
Firebase Configuration
User Flows & Workflows
Testing & Quality Assurance
Deployment Procedures
Operational SOPs
Maintenance & Support
Appendices



1. EXECUTIVE SUMMARY
1.1 App Overview
Jeeva-Bindu (जीव-बिंदु — "Life Drop") is a Rapid Response Blood Donor Directory designed to solve the critical problem of blood unavailability in rural India. It connects patients at taluka-level hospitals with nearby, verified, eligible blood donors within the Golden Hour (60 minutes).

Core Innovation: Location-First Matching

Alerts sent only to donors in the same Panchayat/Town
Real-time push notifications delivered within 5 seconds
One-tap "I'm Coming" response prevents duplicate efforts
90-day donor eligibility tracking ensures safety
1.2 Key Differentiators
Feature	Jeeva-Bindu	WhatsApp Groups	Blood Banks
Response Time	< 5 seconds	Hours/Days	Unknown
Location Matching	Hyper-local	City-wide	District-wide
Eligibility Tracking	Automated 90-day	None	Manual
Duplicate Prevention	Built-in	No control	N/A
24/7 Availability	Yes	Depends on admins	Limited hours
1.3 Impact Goals
Emergency Resilience: Build always-on response system at taluka level
Community Spirit: Transform donation into localized social duty
Zero Delay: Reduce preventable deaths from blood unavailability
Donor Health: Protect donors through eligibility enforcement
Inclusion: Make rare blood groups (O-, AB-) findable everywhere
2. PROBLEM STATEMENT & VISION
2.1 Current Reality
Critical Challenges
Challenge	Current Reality	Consequence
No live donor directory	WhatsApp group posts	Wrong audience, slow reach
Location mismatch	Generic city-wide groups	Donors too far to help
Rare blood shortages	O-, AB- nearly impossible to find	Preventable deaths
Duplicate responses	Multiple donors or none show up	Wasted effort & confusion
No eligibility tracking	Donors unaware of 90-day rule	Health risks
No confirmation loop	Hospital unsure if help coming	Panic, delays, mortality
Real-World Scenario
text

11:30 PM - Patient admitted with severe bleeding
11:35 PM - Need O- blood urgently discovered
11:40 PM - Messages posted to 5 WhatsApp groups
12:10 AM - First response: "I'm in another district"
12:45 AM - Second response: "I donated last month"
01:30 AM - Patient critical
02:00 AM - Patient outcome uncertain

WITH JEEVA-BINDU:
11:35 PM - Alert posted
11:35 PM - 12 eligible O- donors notified
11:36 PM - First "I'm Coming" response
11:38 PM - Hospital confirms donor en route
12:05 PM - Donor arrives (within Golden Hour)
2.2 The Jeeva-Bindu Vision
Core Principles:

Location-First Matching
Alerts scoped to Panchayat/Town radius — not city-wide

Golden Hour Focus
Donor proximity filter ensures arrival within 60 minutes

Community Ownership
Donors self-register; no central government dependency

Zero-Friction Response
One tap: "I'm Coming" — no forms, no phone calls

GenAI Enhancement
Smart alerts, eligibility predictions, donor health tips

3. PROJECT SCOPE
3.1 In-Scope Features (Version 1.0)
Must-Have Features
✓ Donor Management

Self-registration with blood group, age, location, phone
Phone number OTP verification (simulated)
Donor eligibility tracker with 90-day cooldown
Donation history log with dates
Availability toggle (on/off)
✓ Emergency System

Emergency Blood Alert creation (3-field form)
Location-first FCM push alerts
"I'm Coming" one-tap response
Alert resolution tracking
Active emergency board
✓ Directory & Filtering

Live donor availability filter by blood group + location
Emergency post visibility board
Real-time response count
✓ Safety & Intelligence

90-day eligibility enforcement
GenAI-powered alert text generation
GenAI health tip nudges
Red/Green UI system (emergency vs. ready states)
✓ Performance

Lightweight Android app (API 23+)
Works on 1GB RAM devices
2G network compatible
APK size < 10 MB
3.2 Out-of-Scope (Version 1.0)
✗ Hospital blood bank inventory management
✗ Real-time GPS tracking of donor movement
✗ Payment/reward/incentive system
✗ iOS or web application versions
✗ Integration with government blood bank databases
✗ Medical eligibility verification beyond self-reported data
✗ Inter-district or inter-state donor matching

3.3 Feature Priority Matrix
Priority	Feature	Impact	Effort
P0	FCM Push Alerts	Critical	Medium
P0	Donor Registration	Critical	Low
P0	Emergency Alert Creation	Critical	Low
P0	"I'm Coming" Response	Critical	Medium
P1	Eligibility Tracker	High	Low
P1	Donation Log	High	Low
P1	Red/Green UI System	High	Low
P2	GenAI Alert Generation	Medium	Medium
P2	GenAI Health Tips	Medium	Medium
P2	Active Alerts Board	Medium	Low
P3	Donor Opt-out	Low	Low
P3	Admin Location Management	Low	Medium
4. TECHNICAL ARCHITECTURE
4.1 Technology Stack
text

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
4.2 Data Models
Donor Model
Java

public class Donor {
    private String phoneNumber;      // Primary key
    private String name;
    private String bloodGroup;       // A+, A-, B+, B-, AB+, AB-, O+, O-
    private int age;                 // 18-65
    private String location;         // Panchayat/Town
    private boolean isAvailable;
    private long lastDonationDate;   // Timestamp
    private long registrationDate;
    private String fcmToken;
    private List<DonationRecord> donationHistory;
    
    // Getters, Setters, Constructors
}
Emergency Alert Model
Java

public class EmergencyAlert {
    private String alertId;
    private String bloodGroup;
    private String hospitalName;
    private String location;
    private int unitsRequired;
    private long timestamp;
    private String postedBy;         // Phone number
    private String status;           // active, responded, fulfilled
    private List<String> respondedBy; // List of donor phone numbers
    private String generatedMessage;
    
    // Getters, Setters, Constructors
}
Donation Record Model
Java

public class DonationRecord {
    private String donationId;
    private long donationDate;
    private String hospitalName;
    private String bloodGroup;
    private String location;
    
    // Getters, Setters, Constructors
}
4.3 Firebase Database Structure
JSON

{
  "donors": {
    "+919876543210": {
      "name": "Rajesh Kumar",
      "bloodGroup": "O+",
      "age": 28,
      "location": "Taluka_Haveri",
      "phone": "+919876543210",
      "isAvailable": true,
      "lastDonationDate": 1704067200000,
      "registrationDate": 1700000000000,
      "fcmToken": "dXYz123ABC...",
      "donations": {
        "donation_001": {
          "date": 1704067200000,
          "hospitalName": "Taluka Hospital Haveri",
          "bloodGroup": "O+"
        }
      }
    }
  },
  
  "alerts": {
    "Taluka_Haveri": {
      "alert_001": {
        "bloodGroup": "O+",
        "hospitalName": "Taluka Hospital Haveri",
        "units": 2,
        "timestamp": 1704160000000,
        "postedBy": "+919876543211",
        "status": "active",
        "respondedBy": [],
        "message": "URGENT: O+ blood needed immediately"
      }
    }
  },
  
  "locations": {
    "Taluka_Haveri": {
      "name": "Haveri Taluka",
      "district": "Haveri",
      "state": "Karnataka"
    }
  }
}
4.4 Component Architecture
text

JeevaBindu App
│
├── Presentation Layer
│   ├── Activities
│   │   ├── SplashActivity
│   │   ├── OnboardingActivity
│   │   ├── DashboardActivity
│   │   ├── EmergencyPostActivity
│   │   └── DonorListActivity
│   │
│   ├── Fragments
│   │   ├── DonorDashboardFragment
│   │   ├── ActiveAlertsFragment
│   │   └── DonationHistoryFragment
│   │
│   └── Adapters
│       ├── DonorAdapter
│       └── AlertAdapter
│
├── Business Logic Layer
│   ├── Services
│   │   ├── FCMService
│   │   └── LocationService
│   │
│   └── Utils
│       ├── FirebaseHelper
│       ├── EligibilityCalculator
│       ├── NotificationHelper
│       └── GenAIHelper
│
├── Data Layer
│   ├── Models
│   │   ├── Donor
│   │   ├── EmergencyAlert
│   │   └── DonationRecord
│   │
│   └── Repositories
│       ├── DonorRepository
│       └── AlertRepository
│
└── External Integrations
    ├── Firebase Auth
    ├── Firebase Realtime DB
    ├── Firebase Cloud Messaging
    ├── Firebase Cloud Functions
    └── Gemini API
5. DEVELOPMENT SETUP
5.1 Prerequisites
Required Software
Android Studio: Arctic Fox (2020.3.1) or later
JDK: 11 or higher
Gradle: 7.0+
Git: Latest version
Firebase CLI: npm install -g firebase-tools
Required Accounts
Google Account (for Firebase)
Google Cloud Project (for Gemini API)
GitHub/GitLab account (version control)
5.2 Environment Setup
Step 1: Install Android Studio
Bash

# Download from: https://developer.android.com/studio
# Install Android SDK 23 (Marshmallow) to 34 (Latest)
# Install Build Tools 30.0.3+
Step 2: Create Firebase Project
Bash

# 1. Go to https://console.firebase.google.com
# 2. Click "Add Project"
# 3. Name: jeeva-bindu-app
# 4. Enable Google Analytics: Yes
# 5. Select or create Analytics account

# 5. Enable required services:
#    - Authentication > Phone
#    - Realtime Database
#    - Cloud Messaging
#    - Cloud Functions
Step 3: Download Firebase Config
Bash

# 1. In Firebase Console, go to Project Settings
# 2. Add Android app
#    - Package name: com.jeevabindu.app
#    - App nickname: Jeeva-Bindu
#    - Debug signing certificate: (optional for now)
# 3. Download google-services.json
# 4. Place in app/ directory
Step 4: Get Gemini API Key
Bash

# 1. Go to https://makersuite.google.com/app/apikey
# 2. Create new API key
# 3. Copy key to local.properties:
#    GEMINI_API_KEY=your_key_here
5.3 Project Structure Creation
Bash

# Clone or create new project
git clone https://github.com/yourusername/jeeva-bindu.git
cd jeeva-bindu

# Or create new Android Studio project:
# File > New > New Project > Empty Activity
# Name: JeevaBindu
# Package: com.jeevabindu.app
# Language: Java
# Minimum SDK: API 23
Directory Structure
text

JeevaBindu/
├── app/
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/com/jeevabindu/app/
│   │   │   │   ├── activities/
│   │   │   │   │   ├── SplashActivity.java
│   │   │   │   │   ├── OnboardingActivity.java
│   │   │   │   │   ├── DashboardActivity.java
│   │   │   │   │   ├── EmergencyPostActivity.java
│   │   │   │   │   ├── DonorListActivity.java
│   │   │   │   │   └── RespondActivity.java
│   │   │   │   │
│   │   │   │   ├── fragments/
│   │   │   │   │   ├── DonorDashboardFragment.java
│   │   │   │   │   ├── ActiveAlertsFragment.java
│   │   │   │   │   └── DonationHistoryFragment.java
│   │   │   │   │
│   │   │   │   ├── models/
│   │   │   │   │   ├── Donor.java
│   │   │   │   │   ├── EmergencyAlert.java
│   │   │   │   │   └── DonationRecord.java
│   │   │   │   │
│   │   │   │   ├── services/
│   │   │   │   │   ├── FCMService.java
│   │   │   │   │   └── LocationService.java
│   │   │   │   │
│   │   │   │   ├── utils/
│   │   │   │   │   ├── FirebaseHelper.java
│   │   │   │   │   ├── EligibilityCalculator.java
│   │   │   │   │   ├── NotificationHelper.java
│   │   │   │   │   └── GenAIHelper.java
│   │   │   │   │
│   │   │   │   ├── adapters/
│   │   │   │   │   ├── DonorAdapter.java
│   │   │   │   │   └── AlertAdapter.java
│   │   │   │   │
│   │   │   │   └── repositories/
│   │   │   │       ├── DonorRepository.java
│   │   │   │       └── AlertRepository.java
│   │   │   │
│   │   │   ├── res/
│   │   │   │   ├── layout/
│   │   │   │   │   ├── activity_splash.xml
│   │   │   │   │   ├── activity_onboarding.xml
│   │   │   │   │   ├── activity_dashboard.xml
│   │   │   │   │   ├── activity_emergency_post.xml
│   │   │   │   │   ├── activity_donor_list.xml
│   │   │   │   │   ├── fragment_donor_dashboard.xml
│   │   │   │   │   ├── fragment_active_alerts.xml
│   │   │   │   │   ├── fragment_donation_history.xml
│   │   │   │   │   ├── item_donor.xml
│   │   │   │   │   └── item_alert.xml
│   │   │   │   │
│   │   │   │   ├── values/
│   │   │   │   │   ├── colors.xml
│   │   │   │   │   ├── strings.xml
│   │   │   │   │   ├── themes.xml
│   │   │   │   │   └── dimens.xml
│   │   │   │   │
│   │   │   │   ├── drawable/
│   │   │   │   │   ├── ic_splash_logo.xml
│   │   │   │   │   ├── ic_blood_drop.xml
│   │   │   │   │   ├── ic_emergency.xml
│   │   │   │   │   ├── bg_green_ready.xml
│   │   │   │   │   └── bg_red_emergency.xml
│   │   │   │   │
│   │   │   │   └── mipmap/
│   │   │   │       └── ic_launcher/
│   │   │   │
│   │   │   ├── AndroidManifest.xml
│   │   │   └── google-services.json
│   │   │
│   │   └── test/
│   │       └── java/com/jeevabindu/app/
│   │           ├── EligibilityCalculatorTest.java
│   │           └── DonorFilterTest.java
│   │
│   ├── build.gradle (app level)
│   └── proguard-rules.pro
│
├── functions/
│   ├── index.js
│   ├── package.json
│   └── .gitignore
│
├── build.gradle (project level)
├── settings.gradle
├── gradle.properties
├── local.properties
├── firebase.json
└── README.md
5.4 Gradle Configuration
Project-level build.gradle
gradle

// build.gradle (Project level)
buildscript {
    repositories {
        google()
        mavenCentral()
    }
    dependencies {
        classpath 'com.android.tools.build:gradle:8.1.0'
        classpath 'com.google.gms:google-services:4.4.0'
        classpath 'com.google.firebase:firebase-crashlytics-gradle:2.9.9'
    }
}

allprojects {
    repositories {
        google()
        mavenCentral()
    }
}

task clean(type: Delete) {
    delete rootProject.buildDir
}
App-level build.gradle
gradle

// build.gradle (App level)
plugins {
    id 'com.android.application'
    id 'com.google.gms.google-services'
}

android {
    namespace 'com.jeevabindu.app'
    compileSdk 34

    defaultConfig {
        applicationId "com.jeevabindu.app"
        minSdk 23
        targetSdk 34
        versionCode 1
        versionName "1.0"
        
        testInstrumentationRunner "androidx.test.runner.AndroidJUnitRunner"
        
        // Load API key from local.properties
        Properties properties = new Properties()
        properties.load(project.rootProject.file('local.properties').newDataInputStream())
        buildConfigField "String", "GEMINI_API_KEY", "\"${properties.getProperty('GEMINI_API_KEY')}\""
    }

    buildTypes {
        release {
            minifyEnabled true
            shrinkResources true
            proguardFiles getDefaultProguardFile('proguard-android-optimize.txt'), 'proguard-rules.pro'
        }
        debug {
            minifyEnabled false
        }
    }
    
    compileOptions {
        sourceCompatibility JavaVersion.VERSION_11
        targetCompatibility JavaVersion.VERSION_11
    }
    
    buildFeatures {
        viewBinding true
        buildConfig true
    }
}

dependencies {
    // AndroidX Core
    implementation 'androidx.appcompat:appcompat:1.6.1'
    implementation 'androidx.constraintlayout:constraintlayout:2.1.4'
    implementation 'com.google.android.material:material:1.10.0'
    implementation 'androidx.cardview:cardview:1.0.0'
    implementation 'androidx.recyclerview:recyclerview:1.3.2'
    
    // Firebase
    implementation platform('com.google.firebase:firebase-bom:32.5.0')
    implementation 'com.google.firebase:firebase-auth'
    implementation 'com.google.firebase:firebase-database'
    implementation 'com.google.firebase:firebase-messaging'
    implementation 'com.google.firebase:firebase-analytics'
    implementation 'com.google.firebase:firebase-crashlytics'
    
    // Room Database (Offline Cache)
    implementation 'androidx.room:room-runtime:2.6.0'
    annotationProcessor 'androidx.room:room-compiler:2.6.0'
    
    // Networking
    implementation 'com.squareup.okhttp3:okhttp:4.11.0'
    implementation 'com.google.code.gson:gson:2.10.1'
    
    // Lifecycle
    implementation 'androidx.lifecycle:lifecycle-viewmodel:2.6.2'
    implementation 'androidx.lifecycle:lifecycle-livedata:2.6.2'
    
    // Work Manager
    implementation 'androidx.work:work-runtime:2.8.1'
    
    // Testing
    testImplementation 'junit:junit:4.13.2'
    androidTestImplementation 'androidx.test.ext:junit:1.1.5'
    androidTestImplementation 'androidx.test.espresso:espresso-core:3.5.1'
}

apply plugin: 'com.google.gms.google-services'
6. COMPLETE CODE IMPLEMENTATION
6.1 Core Models
Donor.java
Java

package com.jeevabindu.app.models;

import java.util.ArrayList;
import java.util.List;

public class Donor {
    private String phoneNumber;
    private String name;
    private String bloodGroup;
    private int age;
    private String location;
    private boolean isAvailable;
    private long lastDonationDate;
    private long registrationDate;
    private String fcmToken;
    private List<DonationRecord> donationHistory;

    // Empty constructor required for Firebase
    public Donor() {
        this.donationHistory = new ArrayList<>();
    }

    public Donor(String phoneNumber, String name, String bloodGroup, int age, String location) {
        this.phoneNumber = phoneNumber;
        this.name = name;
        this.bloodGroup = bloodGroup;
        this.age = age;
        this.location = location;
        this.isAvailable = true;
        this.registrationDate = System.currentTimeMillis();
        this.donationHistory = new ArrayList<>();
    }

    // Getters
    public String getPhoneNumber() { return phoneNumber; }
    public String getName() { return name; }
    public String getBloodGroup() { return bloodGroup; }
    public int getAge() { return age; }
    public String getLocation() { return location; }
    public boolean isAvailable() { return isAvailable; }
    public long getLastDonationDate() { return lastDonationDate; }
    public long getRegistrationDate() { return registrationDate; }
    public String getFcmToken() { return fcmToken; }
    public List<DonationRecord> getDonationHistory() { return donationHistory; }

    // Setters
    public void setPhoneNumber(String phoneNumber) { this.phoneNumber = phoneNumber; }
    public void setName(String name) { this.name = name; }
    public void setBloodGroup(String bloodGroup) { this.bloodGroup = bloodGroup; }
    public void setAge(int age) { this.age = age; }
    public void setLocation(String location) { this.location = location; }
    public void setAvailable(boolean available) { isAvailable = available; }
    public void setLastDonationDate(long lastDonationDate) { this.lastDonationDate = lastDonationDate; }
    public void setRegistrationDate(long registrationDate) { this.registrationDate = registrationDate; }
    public void setFcmToken(String fcmToken) { this.fcmToken = fcmToken; }
    public void setDonationHistory(List<DonationRecord> donationHistory) { this.donationHistory = donationHistory; }

    // Helper method to check eligibility
    public boolean isEligible() {
        if (lastDonationDate == 0) return true; // Never donated
        long daysSince = (System.currentTimeMillis() - lastDonationDate) / (86400000L);
        return daysSince >= 90;
    }

    // Get days until eligible
    public int getDaysUntilEligible() {
        if (lastDonationDate == 0) return 0;
        long daysSince = (System.currentTimeMillis() - lastDonationDate) / (86400000L);
        return Math.max(0, 90 - (int) daysSince);
    }
}
EmergencyAlert.java
Java

package com.jeevabindu.app.models;

import java.util.ArrayList;
import java.util.List;

public class EmergencyAlert {
    private String alertId;
    private String bloodGroup;
    private String hospitalName;
    private String location;
    private int unitsRequired;
    private long timestamp;
    private String postedBy;
    private String status; // active, responded, fulfilled
    private List<String> respondedBy;
    private String generatedMessage;

    // Empty constructor for Firebase
    public EmergencyAlert() {
        this.respondedBy = new ArrayList<>();
    }

    public EmergencyAlert(String bloodGroup, String hospitalName, String location, int unitsRequired, String postedBy) {
        this.alertId = generateAlertId();
        this.bloodGroup = bloodGroup;
        this.hospitalName = hospitalName;
        this.location = location;
        this.unitsRequired = unitsRequired;
        this.timestamp = System.currentTimeMillis();
        this.postedBy = postedBy;
        this.status = "active";
        this.respondedBy = new ArrayList<>();
    }

    private String generateAlertId() {
        return "alert_" + System.currentTimeMillis();
    }

    // Getters
    public String getAlertId() { return alertId; }
    public String getBloodGroup() { return bloodGroup; }
    public String getHospitalName() { return hospitalName; }
    public String getLocation() { return location; }
    public int getUnitsRequired() { return unitsRequired; }
    public long getTimestamp() { return timestamp; }
    public String getPostedBy() { return postedBy; }
    public String getStatus() { return status; }
    public List<String> getRespondedBy() { return respondedBy; }
    public String getGeneratedMessage() { return generatedMessage; }

    // Setters
    public void setAlertId(String alertId) { this.alertId = alertId; }
    public void setBloodGroup(String bloodGroup) { this.bloodGroup = bloodGroup; }
    public void setHospitalName(String hospitalName) { this.hospitalName = hospitalName; }
    public void setLocation(String location) { this.location = location; }
    public void setUnitsRequired(int unitsRequired) { this.unitsRequired = unitsRequired; }
    public void setTimestamp(long timestamp) { this.timestamp = timestamp; }
    public void setPostedBy(String postedBy) { this.postedBy = postedBy; }
    public void setStatus(String status) { this.status = status; }
    public void setRespondedBy(List<String> respondedBy) { this.respondedBy = respondedBy; }
    public void setGeneratedMessage(String generatedMessage) { this.generatedMessage = generatedMessage; }

    // Helper methods
    public void addResponder(String phoneNumber) {
        if (!respondedBy.contains(phoneNumber)) {
            respondedBy.add(phoneNumber);
            if (respondedBy.size() == 1) {
                this.status = "responded";
            }
        }
    }

    public int getResponderCount() {
        return respondedBy != null ? respondedBy.size() : 0;
    }

    public String getTimeAgo() {
        long diff = System.currentTimeMillis() - timestamp;
        long minutes = diff / 60000;
        long hours = diff / 3600000;
        
        if (minutes < 60) {
            return minutes + " min ago";
        } else if (hours < 24) {
            return hours + " hour(s) ago";
        } else {
            return (hours / 24) + " day(s) ago";
        }
    }
}
DonationRecord.java
Java

package com.jeevabindu.app.models;

public class DonationRecord {
    private String donationId;
    private long donationDate;
    private String hospitalName;
    private String bloodGroup;
    private String location;

    // Empty constructor for Firebase
    public DonationRecord() {}

    public DonationRecord(long donationDate, String hospitalName, String bloodGroup, String location) {
        this.donationId = "donation_" + System.currentTimeMillis();
        this.donationDate = donationDate;
        this.hospitalName = hospitalName;
        this.bloodGroup = bloodGroup;
        this.location = location;
    }

    // Getters
    public String getDonationId() { return donationId; }
    public long getDonationDate() { return donationDate; }
    public String getHospitalName() { return hospitalName; }
    public String getBloodGroup() { return bloodGroup; }
    public String getLocation() { return location; }

    // Setters
    public void setDonationId(String donationId) { this.donationId = donationId; }
    public void setDonationDate(long donationDate) { this.donationDate = donationDate; }
    public void setHospitalName(String hospitalName) { this.hospitalName = hospitalName; }
    public void setBloodGroup(String bloodGroup) { this.bloodGroup = bloodGroup; }
    public void setLocation(String location) { this.location = location; }

    // Helper method to format date
    public String getFormattedDate() {
        java.text.SimpleDateFormat sdf = new java.text.SimpleDateFormat("dd MMM yyyy", java.util.Locale.getDefault());
        return sdf.format(new java.util.Date(donationDate));
    }
}
6.2 Utility Classes
EligibilityCalculator.java
Java

package com.jeevabindu.app.utils;

public class EligibilityCalculator {
    
    private static final long DAY_IN_MILLIS = 86400000L; // 24 * 60 * 60 * 1000
    private static final int ELIGIBILITY_DAYS = 90;

    /**
     * Check if donor is eligible to donate based on last donation date
     * @param lastDonationDate Timestamp of last donation
     * @return true if eligible (90+ days passed or never donated)
     */
    public static boolean checkEligibility(long lastDonationDate) {
        if (lastDonationDate == 0) {
            return true; // Never donated before
        }
        
        long currentTime = System.currentTimeMillis();
        long daysSince = (currentTime - lastDonationDate) / DAY_IN_MILLIS;
        return daysSince >= ELIGIBILITY_DAYS;
    }

    /**
     * Get number of days remaining until donor is eligible
     * @param lastDonationDate Timestamp of last donation
     * @return Days remaining (0 if already eligible)
     */
    public static int getDaysRemaining(long lastDonationDate) {
        if (lastDonationDate == 0) {
            return 0; // Already eligible
        }
        
        long currentTime = System.currentTimeMillis();
        long daysSince = (currentTime - lastDonationDate) / DAY_IN_MILLIS;
        return Math.max(0, ELIGIBILITY_DAYS - (int) daysSince);
    }

    /**
     * Get next eligible date as timestamp
     * @param lastDonationDate Timestamp of last donation
     * @return Timestamp of next eligible date
     */
    public static long getNextEligibleDate(long lastDonationDate) {
        if (lastDonationDate == 0) {
            return System.currentTimeMillis(); // Already eligible
        }
        
        return lastDonationDate + (ELIGIBILITY_DAYS * DAY_IN_MILLIS);
    }

    /**
     * Get formatted next eligible date string
     * @param lastDonationDate Timestamp of last donation
     * @return Formatted date string
     */
    public static String getFormattedNextEligibleDate(long lastDonationDate) {
        if (lastDonationDate == 0) {
            return "Now";
        }
        
        long nextDate = getNextEligibleDate(lastDonationDate);
        java.text.SimpleDateFormat sdf = new java.text.SimpleDateFormat("dd MMM yyyy", java.util.Locale.getDefault());
        return sdf.format(new java.util.Date(nextDate));
    }

    /**
     * Get eligibility status as string
     * @param lastDonationDate Timestamp of last donation
     * @return "READY" or "COOLDOWN"
     */
    public static String getEligibilityStatus(long lastDonationDate) {
        return checkEligibility(lastDonationDate) ? "READY" : "COOLDOWN";
    }

    /**
     * Get percentage of cooldown period completed
     * @param lastDonationDate Timestamp of last donation
     * @return Percentage (0-100)
     */
    public static int getCooldownProgress(long lastDonationDate) {
        if (lastDonationDate == 0) {
            return 100; // No cooldown
        }
        
        long currentTime = System.currentTimeMillis();
        long daysSince = (currentTime - lastDonationDate) / DAY_IN_MILLIS;
        
        if (daysSince >= ELIGIBILITY_DAYS) {
            return 100; // Cooldown complete
        }
        
        return (int) ((daysSince * 100) / ELIGIBILITY_DAYS);
    }
}
FirebaseHelper.java
Java

package com.jeevabindu.app.utils;

import com.google.firebase.auth.FirebaseAuth;
import com.google.firebase.database.DatabaseReference;
import com.google.firebase.database.FirebaseDatabase;
import com.google.firebase.messaging.FirebaseMessaging;
import com.jeevabindu.app.models.Donor;
import com.jeevabindu.app.models.EmergencyAlert;
import com.jeevabindu.app.models.DonationRecord;

public class FirebaseHelper {
    
    private static FirebaseHelper instance;
    private DatabaseReference databaseReference;
    private FirebaseAuth firebaseAuth;

    private FirebaseHelper() {
        databaseReference = FirebaseDatabase.getInstance().getReference();
        firebaseAuth = FirebaseAuth.getInstance();
    }

    public static synchronized FirebaseHelper getInstance() {
        if (instance == null) {
            instance = new FirebaseHelper();
        }
        return instance;
    }

    // ===== DONOR OPERATIONS =====

    public void saveDonor(Donor donor, OnCompleteListener listener) {
        String phoneKey = sanitizePhoneNumber(donor.getPhoneNumber());
        databaseReference.child("donors").child(phoneKey)
                .setValue(donor)
                .addOnSuccessListener(aVoid -> listener.onSuccess())
                .addOnFailureListener(e -> listener.onFailure(e.getMessage()));
    }

    public void updateDonorFCMToken(String phoneNumber, String fcmToken, OnCompleteListener listener) {
        String phoneKey = sanitizePhoneNumber(phoneNumber);
        databaseReference.child("donors").child(phoneKey).child("fcmToken")
                .setValue(fcmToken)
                .addOnSuccessListener(aVoid -> listener.onSuccess())
                .addOnFailureListener(e -> listener.onFailure(e.getMessage()));
    }

    public void updateDonorAvailability(String phoneNumber, boolean isAvailable, OnCompleteListener listener) {
        String phoneKey = sanitizePhoneNumber(phoneNumber);
        databaseReference.child("donors").child(phoneKey).child("isAvailable")
                .setValue(isAvailable)
                .addOnSuccessListener(aVoid -> listener.onSuccess())
                .addOnFailureListener(e -> listener.onFailure(e.getMessage()));
    }

    public void updateLastDonationDate(String phoneNumber, long timestamp, OnCompleteListener listener) {
        String phoneKey = sanitizePhoneNumber(phoneNumber);
        databaseReference.child("donors").child(phoneKey).child("lastDonationDate")
                .setValue(timestamp)
                .addOnSuccessListener(aVoid -> listener.onSuccess())
                .addOnFailureListener(e -> listener.onFailure(e.getMessage()));
    }

    public DatabaseReference getDonorReference(String phoneNumber) {
        String phoneKey = sanitizePhoneNumber(phoneNumber);
        return databaseReference.child("donors").child(phoneKey);
    }

    public DatabaseReference getAllDonorsReference() {
        return databaseReference.child("donors");
    }

    // ===== ALERT OPERATIONS =====

    public void createEmergencyAlert(EmergencyAlert alert, OnCompleteListener listener) {
        String location = alert.getLocation();
        String alertId = alert.getAlertId();
        
        databaseReference.child("alerts").child(location).child(alertId)
                .setValue(alert)
                .addOnSuccessListener(aVoid -> listener.onSuccess())
                .addOnFailureListener(e -> listener.onFailure(e.getMessage()));
    }

    public void addResponderToAlert(String location, String alertId, String donorPhone, OnCompleteListener listener) {
        DatabaseReference alertRef = databaseReference.child("alerts").child(location).child(alertId);
        
        alertRef.child("respondedBy").get().addOnSuccessListener(snapshot -> {
            java.util.List<String> responders = new java.util.ArrayList<>();
            if (snapshot.exists()) {
                for (com.google.firebase.database.DataSnapshot child : snapshot.getChildren()) {
                    responders.add(child.getValue(String.class));
                }
            }
            
            if (!responders.contains(donorPhone)) {
                responders.add(donorPhone);
                alertRef.child("respondedBy").setValue(responders);
                
                // Update status to "responded" if first responder
                if (responders.size() == 1) {
                    alertRef.child("status").setValue("responded");
                }
                
                listener.onSuccess();
            } else {
                listener.onFailure("Already responded to this alert");
            }
        });
    }

    public void markAlertFulfilled(String location, String alertId, OnCompleteListener listener) {
        databaseReference.child("alerts").child(location).child(alertId).child("status")
                .setValue("fulfilled")
                .addOnSuccessListener(aVoid -> listener.onSuccess())
                .addOnFailureListener(e -> listener.onFailure(e.getMessage()));
    }

    public DatabaseReference getAlertsForLocation(String location) {
        return databaseReference.child("alerts").child(location);
    }

    // ===== DONATION RECORD OPERATIONS =====

    public void addDonationRecord(String phoneNumber, DonationRecord record, OnCompleteListener listener) {
        String phoneKey = sanitizePhoneNumber(phoneNumber);
        String donationId = record.getDonationId();
        
        databaseReference.child("donors").child(phoneKey).child("donations").child(donationId)
                .setValue(record)
                .addOnSuccessListener(aVoid -> {
                    // Also update lastDonationDate
                    updateLastDonationDate(phoneNumber, record.getDonationDate(), new OnCompleteListener() {
                        @Override
                        public void onSuccess() {
                            listener.onSuccess();
                        }
                        
                        @Override
                        public void onFailure(String error) {
                            listener.onFailure(error);
                        }
                    });
                })
                .addOnFailureListener(e -> listener.onFailure(e.getMessage()));
    }

    public DatabaseReference getDonationHistoryReference(String phoneNumber) {
        String phoneKey = sanitizePhoneNumber(phoneNumber);
        return databaseReference.child("donors").child(phoneKey).child("donations");
    }

    // ===== FCM TOPIC SUBSCRIPTION =====

    public void subscribeToTopic(String location, String bloodGroup) {
        String topic = location + "_" + bloodGroup.replace("+", "plus").replace("-", "minus");
        FirebaseMessaging.getInstance().subscribeToTopic(topic);
    }

    public void unsubscribeFromTopic(String location, String bloodGroup) {
        String topic = location + "_" + bloodGroup.replace("+", "plus").replace("-", "minus");
        FirebaseMessaging.getInstance().unsubscribeFromTopic(topic);
    }

    // ===== HELPER METHODS =====

    private String sanitizePhoneNumber(String phoneNumber) {
        // Remove all non-numeric characters and use as key
        return phoneNumber.replaceAll("[^0-9]", "");
    }

    // Listener interface
    public interface OnCompleteListener {
        void onSuccess();
        void onFailure(String error);
    }
}
NotificationHelper.java
Java

package com.jeevabindu.app.utils;

import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;
import android.media.RingtoneManager;
import android.net.Uri;
import android.os.Build;
import androidx.core.app.NotificationCompat;
import com.jeevabindu.app.R;
import com.jeevabindu.app.activities.RespondActivity;

public class NotificationHelper {
    
    private static final String CHANNEL_ID = "emergency_alerts";
    private static final String CHANNEL_NAME = "Blood Emergency Alerts";
    private static final String CHANNEL_DESC = "Urgent notifications for blood donation requests";
    
    private Context context;
    private NotificationManager notificationManager;

    public NotificationHelper(Context context) {
        this.context = context;
        this.notificationManager = (NotificationManager) context.getSystemService(Context.NOTIFICATION_SERVICE);
        createNotificationChannel();
    }

    private void createNotificationChannel() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            NotificationChannel channel = new NotificationChannel(
                    CHANNEL_ID,
                    CHANNEL_NAME,
                    NotificationManager.IMPORTANCE_HIGH
            );
            channel.setDescription(CHANNEL_DESC);
            channel.enableVibration(true);
            channel.setVibrationPattern(new long[]{0, 500, 200, 500});
            
            Uri defaultSoundUri = RingtoneManager.getDefaultUri(RingtoneManager.TYPE_NOTIFICATION);
            android.media.AudioAttributes audioAttributes = new android.media.AudioAttributes.Builder()
                    .setContentType(android.media.AudioAttributes.CONTENT_TYPE_SONIFICATION)
                    .setUsage(android.media.AudioAttributes.USAGE_NOTIFICATION)
                    .build();
            channel.setSound(defaultSoundUri, audioAttributes);
            
            notificationManager.createNotificationChannel(channel);
        }
    }

    public void showEmergencyAlert(String bloodGroup, String hospitalName, String location, 
                                   String alertId, int notificationId) {
        
        // Intent for "I'm Coming" action
        Intent respondIntent = new Intent(context, RespondActivity.class);
        respondIntent.putExtra("alertId", alertId);
        respondIntent.putExtra("location", location);
        respondIntent.putExtra("bloodGroup", bloodGroup);
        respondIntent.putExtra("hospitalName", hospitalName);
        respondIntent.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TASK);
        
        PendingIntent respondPendingIntent = PendingIntent.getActivity(
                context,
                notificationId,
                respondIntent,
                PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE
        );

        // Build notification
        Uri defaultSoundUri = RingtoneManager.getDefaultUri(RingtoneManager.TYPE_NOTIFICATION);
        
        NotificationCompat.Builder builder = new NotificationCompat.Builder(context, CHANNEL_ID)
                .setSmallIcon(R.drawable.ic_blood_drop)
                .setContentTitle("🔴 URGENT: " + bloodGroup + " Blood Needed")
                .setContentText(hospitalName + " - " + location)
                .setStyle(new NotificationCompat.BigTextStyle()
                        .bigText("Emergency blood donation needed at " + hospitalName + 
                                "\nBlood Group: " + bloodGroup + 
                                "\nLocation: " + location + 
                                "\n\nTap 'I'm Coming' if you can help immediately."))
                .setPriority(NotificationCompat.PRIORITY_HIGH)
                .setCategory(NotificationCompat.CATEGORY_ALARM)
                .setAutoCancel(true)
                .setSound(defaultSoundUri)
                .setVibrate(new long[]{0, 500, 200, 500})
                .setColor(context.getResources().getColor(R.color.red_emergency))
                .setContentIntent(respondPendingIntent)
                .addAction(R.drawable.ic_check, "I'm Coming", respondPendingIntent);

        notificationManager.notify(notificationId, builder.build());
    }

    public void showHealthTip(String tip, int notificationId) {
        NotificationCompat.Builder builder = new NotificationCompat.Builder(context, CHANNEL_ID)
                .setSmallIcon(R.drawable.ic_health_tip)
                .setContentTitle("💚 Donor Health Tip")
                .setContentText(tip)
                .setStyle(new NotificationCompat.BigTextStyle().bigText(tip))
                .setPriority(NotificationCompat.PRIORITY_LOW)
                .setAutoCancel(true)
                .setColor(context.getResources().getColor(R.color.green_ready));

        notificationManager.notify(notificationId, builder.build());
    }

    public void showDonationReminder(String message, int notificationId) {
        NotificationCompat.Builder builder = new NotificationCompat.Builder(context, CHANNEL_ID)
                .setSmallIcon(R.drawable.ic_blood_drop)
                .setContentTitle("Jeeva-Bindu Reminder")
                .setContentText(message)
                .setPriority(NotificationCompat.PRIORITY_DEFAULT)
                .setAutoCancel(true)
                .setColor(context.getResources().getColor(R.color.green_ready));

        notificationManager.notify(notificationId, builder.build());
    }

    public void cancelNotification(int notificationId) {
        notificationManager.cancel(notificationId);
    }

    public void cancelAllNotifications() {
        notificationManager.cancelAll();
    }
}
GenAIHelper.java
Java

package com.jeevabindu.app.utils;

import com.jeevabindu.app.BuildConfig;
import org.json.JSONArray;
import org.json.JSONObject;
import java.io.BufferedReader;
import java.io.InputStreamReader;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

public class GenAIHelper {
    
    private static final String API_KEY = BuildConfig.GEMINI_API_KEY;
    private static final String API_URL = "https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=" + API_KEY;
    private static ExecutorService executorService = Executors.newSingleThreadExecutor();

    /**
     * Generate emergency alert text using Gemini AI
     */
    public static void generateAlertText(String bloodGroup, String hospitalName, int units, 
                                        OnTextGeneratedListener listener) {
        String prompt = String.format(
                "Generate a concise urgent blood donation alert message in English. " +
                "Blood group: %s, Hospital: %s, Units needed: %d. " +
                "Maximum 80 characters. Use urgent but professional tone. " +
                "Do not use emojis. Start with 'URGENT:'",
                bloodGroup, hospitalName, units
        );
        
        generateText(prompt, listener);
    }

    /**
     * Generate personalized health tip for donor
     */
    public static void generateHealthTip(String bloodGroup, int daysSinceDonation, 
                                        OnTextGeneratedListener listener) {
        String prompt;
        
        if (daysSinceDonation < 90) {
            prompt = String.format(
                    "Generate a personalized health tip for a blood donor in recovery period. " +
                    "Blood group: %s, Days since last donation: %d. " +
                    "Focus on nutrition, hydration, and recovery. " +
                    "Maximum 150 characters. Be encouraging and supportive.",
                    bloodGroup, daysSinceDonation
            );
        } else {
            prompt = String.format(
                    "Generate a personalized health tip for a blood donor who is eligible to donate. " +
                    "Blood group: %s. Focus on pre-donation preparation, " +
                    "hydration, and importance of donation. " +
                    "Maximum 150 characters. Be motivating.",
                    bloodGroup
            );
        }
        
        generateText(prompt, listener);
    }

    /**
     * Generic text generation using Gemini API
     */
    private static void generateText(String prompt, OnTextGeneratedListener listener) {
        executorService.execute(() -> {
            try {
                URL url = new URL(API_URL);
                HttpURLConnection conn = (HttpURLConnection) url.openConnection();
                conn.setRequestMethod("POST");
                conn.setRequestProperty("Content-Type", "application/json");
                conn.setDoOutput(true);

                // Build request body
                JSONObject requestBody = new JSONObject();
                JSONArray contents = new JSONArray();
                JSONObject content = new JSONObject();
                JSONArray parts = new JSONArray();
                JSONObject part = new JSONObject();
                
                part.put("text", prompt);
                parts.put(part);
                content.put("parts", parts);
                contents.put(content);
                requestBody.put("contents", contents);

                // Send request
                OutputStream os = conn.getOutputStream();
                os.write(requestBody.toString().getBytes("UTF-8"));
                os.close();

                // Read response
                int responseCode = conn.getResponseCode();
                if (responseCode == HttpURLConnection.HTTP_OK) {
                    BufferedReader in = new BufferedReader(new InputStreamReader(conn.getInputStream()));
                    String inputLine;
                    StringBuilder response = new StringBuilder();
                    
                    while ((inputLine = in.readLine()) != null) {
                        response.append(inputLine);
                    }
                    in.close();

                    // Parse response
                    JSONObject jsonResponse = new JSONObject(response.toString());
                    String generatedText = jsonResponse
                            .getJSONArray("candidates")
                            .getJSONObject(0)
                            .getJSONObject("content")
                            .getJSONArray("parts")
                            .getJSONObject(0)
                            .getString("text");

                    listener.onSuccess(generatedText.trim());
                } else {
                    listener.onFailure("API Error: " + responseCode);
                }
                
            } catch (Exception e) {
                listener.onFailure(e.getMessage());
            }
        });
    }

    /**
     * Generate pre-donation checklist
     */
    public static void generatePreDonationChecklist(OnTextGeneratedListener listener) {
        String prompt = "Generate a short pre-donation checklist for blood donors. " +
                       "Include 5 key points about what to do before donating blood. " +
                       "Maximum 200 characters. Use bullet points.";
        generateText(prompt, listener);
    }

    /**
     * Generate post-donation care instructions
     */
    public static void generatePostDonationCare(OnTextGeneratedListener listener) {
        String prompt = "Generate short post-donation care instructions for blood donors. " +
                       "Include 5 key points about recovery after donating blood. " +
                       "Maximum 200 characters. Use bullet points.";
        generateText(prompt, listener);
    }

    // Callback interface
    public interface OnTextGeneratedListener {
        void onSuccess(String generatedText);
        void onFailure(String error);
    }
}
6.3 Activities
SplashActivity.java
Java

package com.jeevabindu.app.activities;

import android.content.Intent;
import android.content.SharedPreferences;
import android.os.Bundle;
import android.os.Handler;
import androidx.appcompat.app.AppCompatActivity;
import com.jeevabindu.app.R;

public class SplashActivity extends AppCompatActivity {
    
    private static final int SPLASH_DURATION = 2000; // 2 seconds

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setContentView(R.layout.activity_splash);

        new Handler().postDelayed(() -> {
            checkUserStatus();
        }, SPLASH_DURATION);
    }

    private void checkUserStatus() {
        SharedPreferences prefs = getSharedPreferences("JeevaBinduPrefs", MODE_PRIVATE);
        boolean isRegistered = prefs.getBoolean("isRegistered", false);

        Intent intent;
        if (isRegistered) {
            intent = new Intent(SplashActivity.this, DashboardActivity.class);
        } else {
            intent = new Intent(SplashActivity.this, OnboardingActivity.class);
        }
        
        startActivity(intent);
        finish();
    }
}
OnboardingActivity.java
Java

package com.jeevabindu.app.activities;

import android.content.Intent;
import android.content.SharedPreferences;
import android.os.Bundle;
import android.view.View;
import android.widget.ArrayAdapter;
import android.widget.AutoCompleteTextView;
import android.widget.Button;
import android.widget.EditText;
import android.widget.NumberPicker;
import android.widget.ProgressBar;
import android.widget.Spinner;
import android.widget.Toast;
import androidx.appcompat.app.AppCompatActivity;
import com.google.android.material.textfield.TextInputEditText;
import com.google.firebase.messaging.FirebaseMessaging;
import com.jeevabindu.app.R;
import com.jeevabindu.app.models.Donor;
import com.jeevabindu.app.utils.FirebaseHelper;

public class OnboardingActivity extends AppCompatActivity {
    
    private TextInputEditText etName, etPhone;
    private Spinner spinnerBloodGroup;
    private NumberPicker npAge;
    private AutoCompleteTextView actvLocation;
    private Button btnRegister;
    private ProgressBar progressBar;
    
    private String[] bloodGroups = {"A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"};
    private String[] locations = {"Taluka_Haveri", "Taluka_Ranebennur", "Taluka_Byadgi", "Taluka_Hanagal", "Taluka_Hirekerur", "Taluka_Savanur", "Taluka_Shiggaon"};

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setContentView(R.layout.activity_onboarding);

        initializeViews();
        setupSpinners();
        setupNumberPicker();
        setupClickListeners();
    }

    private void initializeViews() {
        etName = findViewById(R.id.etName);
        etPhone = findViewById(R.id.etPhone);
        spinnerBloodGroup = findViewById(R.id.spinnerBloodGroup);
        npAge = findViewById(R.id.npAge);
        actvLocation = findViewById(R.id.actvLocation);
        btnRegister = findViewById(R.id.btnRegister);
        progressBar = findViewById(R.id.progressBar);
    }

    private void setupSpinners() {
        // Blood Group Spinner
        ArrayAdapter<String> bloodGroupAdapter = new ArrayAdapter<>(
                this, android.R.layout.simple_spinner_item, bloodGroups);
        bloodGroupAdapter.setDropDownViewResource(android.R.layout.simple_spinner_dropdown_item);
        spinnerBloodGroup.setAdapter(bloodGroupAdapter);

        // Location AutoComplete
        ArrayAdapter<String> locationAdapter = new ArrayAdapter<>(
                this, android.R.layout.simple_dropdown_item_1line, locations);
        actvLocation.setAdapter(locationAdapter);
    }

    private void setupNumberPicker() {
        npAge.setMinValue(18);
        npAge.setMaxValue(65);
        npAge.setValue(25);
        npAge.setWrapSelectorWheel(false);
    }

    private void setupClickListeners() {
        btnRegister.setOnClickListener(v -> validateAndRegister());
    }

    private void validateAndRegister() {
        String name = etName.getText().toString().trim();
        String phone = etPhone.getText().toString().trim();
        String bloodGroup = spinnerBloodGroup.getSelectedItem().toString();
        int age = npAge.getValue();
        String location = actvLocation.getText().toString().trim();

        // Validation
        if (name.isEmpty() || name.length() < 3) {
            etName.setError("Name must be at least 3 characters");
            etName.requestFocus();
            return;
        }

        if (phone.isEmpty() || phone.length() != 10) {
            etPhone.setError("Enter valid 10-digit phone number");
            etPhone.requestFocus();
            return;
        }

        if (location.isEmpty()) {
            actvLocation.setError("Please select location");
            actvLocation.requestFocus();
            return;
        }

        // Show progress
        showProgress(true);

        // Simulate OTP verification (in production, use Firebase Phone Auth)
        simulateOTPVerification(name, phone, bloodGroup, age, location);
    }

    private void simulateOTPVerification(String name, String phone, String bloodGroup, int age, String location) {
        // In production, implement Firebase Phone Authentication here
        // For MVP, we'll simulate successful verification after 2 seconds
        
        new android.os.Handler().postDelayed(() -> {
            // Generate random 6-digit OTP (for simulation only)
            String otp = String.valueOf((int) (Math.random() * 900000) + 100000);
            Toast.makeText(this, "OTP: " + otp + " (Auto-verified)", Toast.LENGTH_SHORT).show();
            
            // After "verification", register donor
            registerDonor(name, phone, bloodGroup, age, location);
        }, 2000);
    }

    private void registerDonor(String name, String phone, String bloodGroup, int age, String location) {
        // Get FCM token
        FirebaseMessaging.getInstance().getToken().addOnCompleteListener(task -> {
            if (task.isSuccessful()) {
                String fcmToken = task.getResult();
                
                // Create donor object
                Donor donor = new Donor(phone, name, bloodGroup, age, location);
                donor.setFcmToken(fcmToken);
                
                // Save to Firebase
                FirebaseHelper.getInstance().saveDonor(donor, new FirebaseHelper.OnCompleteListener() {
                    @Override
                    public void onSuccess() {
                        // Subscribe to FCM topic
                        FirebaseHelper.getInstance().subscribeToTopic(location, bloodGroup);
                        
                        // Save to SharedPreferences
                        saveUserData(phone, name, bloodGroup, location);
                        
                        showProgress(false);
                        Toast.makeText(OnboardingActivity.this, "Registration Successful!", Toast.LENGTH_SHORT).show();
                        
                        // Navigate to Dashboard
                        Intent intent = new Intent(OnboardingActivity.this, DashboardActivity.class);
                        startActivity(intent);
                        finish();
                    }

                    @Override
                    public void onFailure(String error) {
                        showProgress(false);
                        Toast.makeText(OnboardingActivity.this, "Registration Failed: " + error, Toast.LENGTH_SHORT).show();
                    }
                });
            } else {
                showProgress(false);
                Toast.makeText(this, "Failed to get FCM token", Toast.LENGTH_SHORT).show();
            }
        });
    }

    private void saveUserData(String phone, String name, String bloodGroup, String location) {
        SharedPreferences prefs = getSharedPreferences("JeevaBinduPrefs", MODE_PRIVATE);
        SharedPreferences.Editor editor = prefs.edit();
        editor.putBoolean("isRegistered", true);
        editor.putString("userPhone", phone);
        editor.putString("userName", name);
        editor.putString("userBloodGroup", bloodGroup);
        editor.putString("userLocation", location);
        editor.apply();
    }

    private void showProgress(boolean show) {
        progressBar.setVisibility(show ? View.VISIBLE : View.GONE);
        btnRegister.setEnabled(!show);
    }
}
Due to character limits, I'll continue with the remaining critical activities in the next section. Would you like me to:

Continue with the remaining activities (DashboardActivity, EmergencyPostActivity, RespondActivity)?
Provide the complete XML layouts for all activities?
Include Firebase Cloud Functions code?
Add the complete Testing & Deployment sections?
Please let me know which sections you'd like me to complete next, and I'll continue building out this comprehensive single-file documentation!