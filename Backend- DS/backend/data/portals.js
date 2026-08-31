export const portals = [
  {
    id: "nsp",
    name: "National Scholarship Portal",
    type: "SCHOLARSHIP_PORTAL",
    officialUrl: "https://scholarships.gov.in/",
    schemesUrl:
      "https://scholarships.gov.in/All-Scholarships",
    studentUrl:
      "https://scholarships.gov.in/Students",
    academicYear: "2026-27",
    sourceType: "OFFICIAL_GOVERNMENT_PORTAL",
    lastVerified: new Date("2026-08-30"),
    status: "active",
  },

  {
    id: "myscheme",
    name: "myScheme",
    type: "GOVERNMENT_SCHEME_DISCOVERY",
    officialUrl: "https://www.myscheme.gov.in/",
    finderUrl:
      "https://search.myscheme.gov.in/",
    sourceType: "OFFICIAL_GOVERNMENT_PORTAL",
    lastVerified: new Date("2026-08-30"),
    status: "active",
  },

  {
    id: "aicte",
    name: "AICTE",
    type: "TECHNICAL_EDUCATION",
    officialUrl: "https://www.aicte-india.org/",
    sourceType: "STATUTORY_BODY",
    lastVerified: new Date("2026-08-30"),
    status: "active",
  },

  {
    id: "uidai",
    name: "UIDAI",
    type: "IDENTITY_SERVICES",
    officialUrl: "https://uidai.gov.in/",
    sourceType: "OFFICIAL_GOVERNMENT_AUTHORITY",
    lastVerified: new Date("2026-08-30"),
    status: "active",
  },

  {
    id: "reliance-foundation",
    name: "Reliance Foundation Scholarships",
    type: "PRIVATE_SCHOLARSHIP",
    officialUrl:
      "https://www.scholarships.reliancefoundation.org/UG_Scholarship",
    sourceType: "OFFICIAL_PRIVATE_PROVIDER",
    lastVerified: new Date("2026-08-30"),
    status: "active",
  },
];