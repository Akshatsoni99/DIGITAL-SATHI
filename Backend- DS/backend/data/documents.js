export const documents = [
  {
    id: "aadhaar",
    name: "Aadhaar",
    category: "Identity",
    description:
      "Aadhaar is commonly used as an identity document for many government services and applications.",
    note:
      "Exact Aadhaar requirement depends on the specific scheme or service.",
    commonlyRequiredFor: [
      "scholarship",
      "government-scheme",
      "identity-verification",
    ],
    issuingAuthority:
      "Unique Identification Authority of India (UIDAI)",
    validityNote:
      "Use the current official UIDAI guidance for applicable requirements.",
    officialSource: {
      name: "UIDAI",
      url: "https://uidai.gov.in/",
    },
    status: "active",
  },

  {
    id: "income-certificate",
    name: "Income Certificate",
    category: "Financial Eligibility",
    description:
      "An income certificate may be required when family income is used as an eligibility condition.",
    note:
      "Issuing authority and validity requirements vary by state and service.",
    commonlyRequiredFor: [
      "scholarship",
      "fee-support",
      "government-scheme",
    ],
    issuingAuthority:
      "Applicable State Government authority",
    validityNote:
      "Validity depends on the issuing authority and application.",
    officialSource: {
      name: "Relevant State Government authority",
      url: "https://www.india.gov.in/",
    },
    status: "needs_verification",
  },

  {
    id: "caste-certificate",
    name: "Caste Certificate",
    category: "Category",
    description:
      "A caste certificate may be required for category-based scholarships, reservations and government benefits.",
    note:
      "Exact format and issuing authority depend on the state and purpose.",
    commonlyRequiredFor: [
      "OBC",
      "SC",
      "ST",
      "category-based scholarship",
    ],
    issuingAuthority:
      "Applicable State Government authority",
    validityNote:
      "Validity and NCL requirements vary by scheme and state.",
    officialSource: {
      name: "Government of India / State Government",
      url: "https://www.india.gov.in/",
    },
    status: "needs_verification",
  },

  {
    id: "ncl-certificate",
    name: "OBC Non-Creamy Layer Certificate",
    category: "Category / Income Eligibility",
    description:
      "An OBC-NCL certificate may be required for schemes and admissions where OBC Non-Creamy Layer status is specifically required.",
    note:
      "NCL requirements and validity depend on the specific scheme, authority and academic year.",
    commonlyRequiredFor: [
      "OBC-NCL scholarship",
      "reservation",
      "education",
    ],
    issuingAuthority:
      "Applicable competent government authority",
    validityNote:
      "Always verify the validity period required by the particular application.",
    officialSource: {
      name: "Government of India",
      url: "https://www.india.gov.in/",
    },
    status: "needs_verification",
  },

  {
    id: "domicile-certificate",
    name: "Domicile / Residence Certificate",
    category: "Residence",
    description:
      "A domicile or residence certificate may be required for state-specific scholarships, schemes and admissions.",
    note:
      "Requirements vary by state and application.",
    commonlyRequiredFor: [
      "state scholarship",
      "state scheme",
      "state admission",
    ],
    issuingAuthority:
      "Applicable State Government authority",
    validityNote:
      "Check the current state-specific requirement.",
    officialSource: {
      name: "Government of India",
      url: "https://www.india.gov.in/",
    },
    status: "needs_verification",
  },

  {
    id: "bank-account",
    name: "Bank Account Details",
    category: "Financial",
    description:
      "Bank account details may be required for scholarship or benefit disbursement.",
    note:
      "Never upload or share your PIN, password, OTP or banking credentials with Digital Saathi.",
    commonlyRequiredFor: [
      "scholarship",
      "DBT",
      "financial-benefit",
    ],
    issuingAuthority:
      "Bank",
    validityNote:
      "Account and beneficiary requirements depend on the scheme.",
    officialSource: {
      name: "Government of India",
      url: "https://www.india.gov.in/",
    },
    status: "needs_verification",
  },

  {
    id: "academic-records",
    name: "Academic Records / Marksheets",
    category: "Education",
    description:
      "Academic records can be required to establish educational qualification and merit.",
    note:
      "Exact class, marks and document requirements depend on the scholarship.",
    commonlyRequiredFor: [
      "scholarship",
      "college",
      "merit-based scheme",
    ],
    issuingAuthority:
      "Relevant Board / University / Institution",
    validityNote:
      "Use the academic document requested by the particular application.",
    officialSource: {
      name: "National Scholarship Portal",
      url: "https://scholarships.gov.in/",
    },
    status: "needs_verification",
  },
];