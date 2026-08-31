export const schemes = [
  {
    id: "myscheme",

    name: "myScheme",

    ministry:
      "Digital India Corporation / Government of India",

    category: "Scheme Discovery",

    subCategory:
      "Central and State Government Schemes",

    states: ["ALL_INDIA"],

    targetGroups: [
      "citizens",
      "students",
      "farmers",
      "women",
      "senior citizens",
      "workers",
    ],

    eligibility:
      "myScheme is the Government of India's national platform for discovering Central and State/UT government schemes based on citizen details.",

    benefits:
      "Helps citizens discover schemes based on demographic and eligibility information and provides scheme information and application guidance.",

    documents: [],

    applicationProcess:
      "Enter relevant citizen details on myScheme, review matching schemes, open the detailed scheme page and follow the official application route.",

    officialPortal:
      "https://www.myscheme.gov.in/",

    source: {
      name: "Government of India myScheme",
      url: "https://www.myscheme.gov.in/",
    },

    lastVerified: new Date("2026-08-25"),

    status: "active",
  },

  {
    id: "pm-kisan",

    name: "PM-KISAN",

    ministry:
      "Ministry of Agriculture & Farmers Welfare",

    category: "Agriculture",

    subCategory:
      "Income Support",

    states: ["ALL_INDIA"],

    targetGroups: [
      "farmers",
    ],

    eligibility:
      "Income support scheme for eligible landholding farmer families subject to the applicable PM-KISAN rules and exclusions.",

    benefits:
      "Income support subject to the current PM-KISAN scheme conditions.",

    documents: [
      "aadhaar",
      "land-records",
      "bank-account",
    ],

    applicationProcess:
      "Check eligibility and application/status services through the official PM-KISAN portal.",

    officialPortal:
      "https://pmkisan.gov.in/",

    source: {
      name: "PM-KISAN official portal",
      url: "https://pmkisan.gov.in/",
    },

    lastVerified: new Date("2026-08-25"),

    status: "active",
  },

  {
    id: "ayushman-bharat-pm-jay",

    name: "Ayushman Bharat PM-JAY",

    ministry:
      "Ministry of Health and Family Welfare",

    category: "Healthcare",

    subCategory:
      "Health Protection",

    states: ["ALL_INDIA"],

    targetGroups: [
      "eligible beneficiaries",
    ],

    eligibility:
      "Eligibility depends on the applicable PM-JAY beneficiary identification and scheme rules.",

    benefits:
      "Health protection benefits for eligible beneficiaries under the applicable PM-JAY framework.",

    documents: [
      "aadhaar",
    ],

    applicationProcess:
      "Use the official PM-JAY portal to check beneficiary information and available services.",

    officialPortal:
      "https://pmjay.gov.in/",

    source: {
      name: "Ayushman Bharat PM-JAY official portal",
      url: "https://pmjay.gov.in/",
    },

    lastVerified: new Date("2026-08-25"),

    status: "active",
  },

  {
    id: "pmay",

    name: "Pradhan Mantri Awas Yojana",

    ministry:
      "Government of India",

    category: "Housing",

    subCategory:
      "Housing Support",

    states: ["ALL_INDIA"],

    targetGroups: [
      "eligible households",
      "urban households",
      "rural households",
    ],

    eligibility:
      "Eligibility depends on the applicable PMAY component, location and current scheme rules.",

    benefits:
      "Housing assistance under the applicable PMAY component.",

    documents: [
      "aadhaar",
      "income-certificate",
      "residence-certificate",
    ],

    applicationProcess:
      "First identify the applicable PMAY component and then follow the official application route.",

    officialPortal:
      "https://pmaymis.gov.in/",

    source: {
      name: "PMAY official portal",
      url: "https://pmaymis.gov.in/",
    },

    lastVerified: new Date("2026-08-25"),
  
    status: "active",
  },
];