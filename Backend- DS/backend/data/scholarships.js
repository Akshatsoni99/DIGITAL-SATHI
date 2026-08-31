export const scholarships = [
  {
    id: "pm-yasasvi-top-class-college-obc-ebc-dnt",
    name: "PM YASASVI Central Sector Scheme of Top Class Education in College for OBC, EBC and DNT Students",
    provider: "Department of Social Justice and Empowerment",
    category: "OBC / EBC / DNT",
    educationLevels: ["UNDERGRADUATE", "POSTGRADUATE"],
    courses: [],
    states: ["ALL_INDIA"],
    socialCategories: ["OBC", "EBC", "DNT"],
    genderEligibility: [],
    incomeLimit: null,
    minimumPercentage: null,
    eligibility:
      "For eligible OBC, EBC and DNT students under the current scheme rules. Current institution, income, merit and other conditions must be verified from the official NSP scheme specification.",
    benefits:
      "Financial support under the PM YASASVI Top Class Education framework. Current benefit components should be verified from the official scheme specification.",
    documents: [
      "aadhaar",
      "caste-certificate",
      "income-certificate",
      "academic-records",
      "bank-account",
    ],
    applicationProcess:
      "Check the current scheme specification on NSP and complete the applicable student and institute verification process.",
    officialPortal: "https://scholarships.gov.in/",
    source: {
      name: "National Scholarship Portal",
      url: "https://scholarships.gov.in/All-Scholarships",
    },
    lastVerified: new Date("2026-08-30"),
    applicationWindow: {
      openFrom: new Date("2026-06-01"),
      closesOn: new Date("2026-10-31"),
    },
    status: "active",
    requiresNcl: false,
    requiresCasteCertificate: false,
    requiresBpl: false,
    requiresDisability: false,
  },

  {
    id: "pm-usp-csss",
    name: "PM-USP Central Sector Scheme of Scholarship for College and University Students (CSSS)",
    provider: "Department of Higher Education",
    category: "Merit Based",
    educationLevels: ["UNDERGRADUATE", "POSTGRADUATE"],
    courses: [],
    states: ["ALL_INDIA"],
    socialCategories: [],
    genderEligibility: [],
    incomeLimit: null,
    minimumPercentage: null,
    eligibility:
      "Merit-based scholarship for eligible college and university students under the current PM-USP CSSS conditions. Exact merit, income, academic and renewal conditions must be verified from NSP.",
    benefits: "Scholarship support under the applicable PM-USP CSSS framework.",
    documents: [
      "aadhaar",
      "academic-records",
      "income-certificate",
      "bank-account",
    ],
    applicationProcess:
      "Check the current PM-USP CSSS information on NSP and follow the official application or renewal process that applies to you.",
    officialPortal: "https://scholarships.gov.in/",
    source: {
      name: "National Scholarship Portal",
      url: "https://scholarships.gov.in/All-Scholarships",
    },
    lastVerified: new Date("2026-08-30"),
    applicationWindow: {
      openFrom: new Date("2026-06-01"),
      closesOn: new Date("2026-09-30"),
    },
    status: "active",
    requiresNcl: false,
    requiresCasteCertificate: false,
    requiresBpl: false,
    requiresDisability: false,
  },

  {
    id: "aicte-swanath-technical-degree",
    name: "AICTE - Swanath Scholarship Scheme (Technical Degree)",
    provider: "All India Council for Technical Education",
    category: "Technical Education",
    educationLevels: ["UNDERGRADUATE"],
    courses: [
      "ENGINEERING",
      "TECHNICAL",
      "COMPUTER SCIENCE",
      "ARTIFICIAL INTELLIGENCE",
    ],
    states: ["ALL_INDIA"],
    socialCategories: [],
    genderEligibility: [],
    incomeLimit: null,
    minimumPercentage: null,
    eligibility:
      "For eligible technical-degree students under the current AICTE Swanath scheme rules. Applicant-specific welfare conditions must be verified from the official NSP scheme specification.",
    benefits:
      "Scholarship support under the applicable AICTE Swanath framework.",
    documents: [
      "aadhaar",
      "academic-records",
      "income-certificate",
      "bank-account",
    ],
    applicationProcess:
      "Check the current AICTE Swanath listing on NSP and complete the official application and verification process.",
    officialPortal: "https://scholarships.gov.in/",
    source: {
      name: "National Scholarship Portal",
      url: "https://scholarships.gov.in/All-Scholarships",
    },
    lastVerified: new Date("2026-08-30"),
    applicationWindow: {
      openFrom: new Date("2026-06-01"),
      closesOn: new Date("2026-10-31"),
    },
    status: "active",
  },

  {
    id: "aicte-pragati-technical-degree",
    name: "AICTE - Pragati Scholarship Scheme for Girl Students (Technical Degree)",
    provider: "All India Council for Technical Education",
    category: "Technical Education",
    educationLevels: ["UNDERGRADUATE"],
    courses: [
      "ENGINEERING",
      "TECHNICAL",
      "COMPUTER SCIENCE",
      "ARTIFICIAL INTELLIGENCE",
    ],
    states: ["ALL_INDIA"],
    socialCategories: [],
    genderEligibility: ["FEMALE", "GIRL"],
    incomeLimit: null,
    minimumPercentage: null,
    eligibility:
      "For eligible girl students under the current AICTE Pragati conditions. Current family-income, admission and other requirements must be verified from the official scheme specification.",
    benefits:
      "Scholarship support under the applicable AICTE Pragati framework.",
    documents: [
      "aadhaar",
      "academic-records",
      "income-certificate",
      "bank-account",
    ],
    applicationProcess:
      "Check the current AICTE Pragati scheme on NSP and complete the applicable official process.",
    officialPortal: "https://scholarships.gov.in/",
    source: {
      name: "National Scholarship Portal",
      url: "https://scholarships.gov.in/All-Scholarships",
    },
    lastVerified: new Date("2026-08-30"),
    applicationWindow: {
      openFrom: new Date("2026-06-01"),
      closesOn: new Date("2026-10-31"),
    },
    status: "active",
  },

  {
    id: "aicte-saksham-technical-degree",
    name: "AICTE - Saksham Scholarship Scheme for Specially Abled Students (Technical Degree)",
    provider: "All India Council for Technical Education",
    category: "Disability",
    educationLevels: ["UNDERGRADUATE"],
    courses: [
      "ENGINEERING",
      "TECHNICAL",
      "COMPUTER SCIENCE",
      "ARTIFICIAL INTELLIGENCE",
    ],
    states: ["ALL_INDIA"],
    socialCategories: [],
    genderEligibility: [],
    incomeLimit: null,
    minimumPercentage: null,
    eligibility:
      "For eligible specially abled technical-degree students under the current AICTE Saksham conditions. Disability certification and other conditions must be verified from the official scheme specification.",
    benefits:
      "Scholarship support under the applicable AICTE Saksham framework.",
    documents: ["aadhaar", "academic-records", "bank-account"],
    applicationProcess:
      "Check the current AICTE Saksham listing on NSP and follow the official application process.",
    officialPortal: "https://scholarships.gov.in/",
    source: {
      name: "National Scholarship Portal",
      url: "https://scholarships.gov.in/All-Scholarships",
    },
    lastVerified: new Date("2026-08-30"),
    applicationWindow: {
      openFrom: new Date("2026-06-01"),
      closesOn: new Date("2026-10-31"),
    },
    status: "active",
    requiresDisability: true,
  },

  {
    id: "pm-scholarship-capf-assam-rifles",
    name: "Prime Minister's Scholarship Scheme for Central Armed Police Forces and Assam Rifles",
    provider: "Ministry of Home Affairs",
    category: "Welfare Based",
    educationLevels: ["UNDERGRADUATE"],
    courses: [],
    states: ["ALL_INDIA"],
    socialCategories: [],
    genderEligibility: [],
    incomeLimit: null,
    minimumPercentage: null,
    eligibility:
      "For eligible wards under the current PMSS CAPF and Assam Rifles conditions. Relationship to eligible personnel and other conditions must be verified from the official scheme specification.",
    benefits:
      "Scholarship support under the current PM Scholarship Scheme framework.",
    documents: ["aadhaar", "academic-records", "bank-account"],
    applicationProcess:
      "Check the current PMSS CAPF and Assam Rifles listing on NSP before applying.",
    officialPortal: "https://scholarships.gov.in/",
    source: {
      name: "National Scholarship Portal",
      url: "https://scholarships.gov.in/All-Scholarships",
    },
    lastVerified: new Date("2026-08-30"),
    applicationWindow: {
      openFrom: new Date("2026-06-01"),
      closesOn: new Date("2026-10-31"),
    },
    requiresManualVerification: true,
    verificationReason:
      "This scholarship requires applicant/ward eligibility conditions that are not captured in the current profile.",
    status: "active",
  },

  {
    id: "pm-scholarship-police-martyred-terror-naxal",
    name: "Prime Minister's Scholarship Scheme for Wards of States/UTs Police Personnel Martyred During Terror/Naxal Attacks",
    provider: "Ministry of Home Affairs",
    category: "Welfare Based",
    educationLevels: ["UNDERGRADUATE"],
    courses: [],
    states: ["ALL_INDIA"],
    socialCategories: [],
    genderEligibility: [],
    incomeLimit: null,
    minimumPercentage: null,
    eligibility:
      "For eligible wards under the current scheme conditions. Applicant relationship and service-related conditions must be verified from the official NSP scheme specification.",
    benefits:
      "Scholarship support under the applicable Prime Minister's Scholarship Scheme.",
    documents: ["aadhaar", "academic-records", "bank-account"],
    applicationProcess:
      "Check the current scheme specification on NSP before applying.",
    officialPortal: "https://scholarships.gov.in/",
    source: {
      name: "National Scholarship Portal",
      url: "https://scholarships.gov.in/All-Scholarships",
    },
    lastVerified: new Date("2026-08-30"),
    applicationWindow: {
      openFrom: new Date("2026-06-01"),
      closesOn: new Date("2026-10-31"),
    },
    requiresManualVerification: true,
    verificationReason:
      "This scholarship has applicant/service-related conditions that are not captured in the current Digital Saathi profile.",
    status: "active",
  },

  {
    id: "post-matric-students-disabilities",
    name: "Post Matric Scholarship for Students with Disabilities",
    provider: "Department of Empowerment of Persons with Disabilities",
    category: "Disability",
    educationLevels: ["UNDERGRADUATE", "POSTGRADUATE"],
    courses: [],
    states: ["ALL_INDIA"],
    socialCategories: [],
    genderEligibility: [],
    incomeLimit: null,
    minimumPercentage: null,
    eligibility:
      "For eligible students with disabilities under the current scheme rules. Disability and other applicable conditions must be verified on NSP.",
    benefits:
      "Scholarship support under the applicable post-matric disability framework.",
    documents: ["aadhaar", "academic-records", "bank-account"],
    applicationProcess:
      "Check the current scheme and applicable UDID requirements on NSP.",
    officialPortal: "https://scholarships.gov.in/",
    source: {
      name: "National Scholarship Portal",
      url: "https://scholarships.gov.in/All-Scholarships",
    },
    lastVerified: new Date("2026-08-30"),
    applicationWindow: {
      openFrom: new Date("2026-06-01"),
      closesOn: new Date("2026-10-31"),
    },
    status: "active",
    requiresDisability: true,
  },

  {
    id: "sc-top-class-education",
    name: "Central Sector Scholarship of Top Class Education for SC Students",
    provider: "Government of India",
    category: "SC",
    educationLevels: ["UNDERGRADUATE"],
    courses: [],
    states: ["ALL_INDIA"],
    socialCategories: ["SC"],
    genderEligibility: [],
    incomeLimit: null,
    minimumPercentage: null,
    eligibility:
      "For eligible SC students under the current Top Class Education conditions. Exact institution, income and academic conditions must be verified on NSP.",
    benefits:
      "Financial support under the applicable Top Class Education framework.",
    documents: [
      "aadhaar",
      "caste-certificate",
      "income-certificate",
      "academic-records",
      "bank-account",
    ],
    applicationProcess:
      "Check the current scheme specification on NSP before applying.",
    officialPortal: "https://scholarships.gov.in/",
    source: {
      name: "National Scholarship Portal",
      url: "https://scholarships.gov.in/All-Scholarships",
    },
    lastVerified: new Date("2026-08-30"),
    applicationWindow: {
      openFrom: new Date("2026-06-01"),
      closesOn: new Date("2026-10-31"),
    },
    status: "active",
  },

  {
    id: "st-national-fellowship-scholarship",
    name: "National Fellowship and Scholarship for Higher Education of ST Students",
    provider: "Ministry of Tribal Affairs",
    category: "ST",
    educationLevels: ["UNDERGRADUATE", "POSTGRADUATE"],
    courses: [],
    states: ["ALL_INDIA"],
    socialCategories: ["ST"],
    genderEligibility: [],
    incomeLimit: null,
    minimumPercentage: null,
    eligibility:
      "For eligible ST students under the current Ministry of Tribal Affairs and NSP conditions.",
    benefits:
      "Scholarship support under the applicable higher-education framework.",
    documents: [
      "aadhaar",
      "caste-certificate",
      "income-certificate",
      "academic-records",
      "bank-account",
    ],
    applicationProcess:
      "Check the current scheme specification and application process on NSP.",
    officialPortal: "https://scholarships.gov.in/",
    source: {
      name: "National Scholarship Portal",
      url: "https://scholarships.gov.in/All-Scholarships",
    },
    lastVerified: new Date("2026-08-30"),
    applicationWindow: {
      openFrom: new Date("2026-06-01"),
      closesOn: new Date("2026-10-31"),
    },
    status: "active",
  },

  {
    id: "railway-pm-scholarship",
    name: "Prime Minister's Scholarship Scheme for Ministry of Railways",
    provider: "Ministry of Railways",
    category: "Welfare Based",
    educationLevels: ["UNDERGRADUATE"],
    courses: [],
    states: ["ALL_INDIA"],
    socialCategories: [],
    genderEligibility: [],
    incomeLimit: null,
    minimumPercentage: null,
    eligibility:
      "For eligible wards under the current Ministry of Railways PM Scholarship Scheme conditions.",
    benefits:
      "Scholarship support under the applicable railway scholarship framework.",
    documents: ["aadhaar", "academic-records", "bank-account"],
    applicationProcess:
      "Check the current Ministry of Railways scholarship listing on NSP.",
    officialPortal: "https://scholarships.gov.in/",
    source: {
      name: "National Scholarship Portal",
      url: "https://scholarships.gov.in/All-Scholarships",
    },
    lastVerified: new Date("2026-08-30"),
    applicationWindow: {
      openFrom: new Date("2026-06-01"),
      closesOn: new Date("2026-10-31"),
    },
    requiresManualVerification: true,
    verificationReason:
      "This scholarship has Railway-employee ward conditions that are not captured in the current profile.",
    status: "active",
  },

  {
    id: "reliance-foundation-ug-2026-27",
    name: "Reliance Foundation Undergraduate Scholarships 2026-27",
    provider: "Reliance Foundation",
    category: "Private / Merit-cum-Means",
    educationLevels: ["UNDERGRADUATE"],
    courses: [],
    states: ["ALL_INDIA"],
    socialCategories: [],
    genderEligibility: [],
    incomeLimit: 1500000,
    minimumPercentage: 60,
    eligibility:
      "For first-year undergraduate students in academic year 2026-27 pursuing any subject stream, subject to the current Reliance Foundation scholarship conditions.",
    benefits:
      "Up to Rs. 2 lakh over the duration of the undergraduate degree, subject to the programme rules.",
    documents: [
      "aadhaar",
      "academic-records",
      "income-certificate",
      "bank-account",
    ],
    applicationProcess:
      "Apply through the official Reliance Foundation scholarship website.",
    officialPortal:
      "https://www.scholarships.reliancefoundation.org/UG_Scholarship",
    source: {
      name: "Reliance Foundation",
      url: "https://www.scholarships.reliancefoundation.org/UG_Scholarship",
    },
    lastVerified: new Date("2026-08-30"),
    applicationWindow: {
      openFrom: new Date("2026-08-01"),
      closesOn: null,
    },
    status: "active",
  },
];
