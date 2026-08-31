import mongoose from "mongoose";

const scholarshipSchema = new mongoose.Schema(
  {
    slug: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
    },

    name: {
      type: String,
      required: true,
      trim: true,
    },

    provider: {
      type: String,
      default: "",
      trim: true,
    },

    category: {
      type: String,
      required: true,
      trim: true,
    },

    educationLevels: {
      type: [String],
      default: [],
    },

    courses: {
      type: [String],
      default: [],
    },

    states: {
      type: [String],
      default: ["ALL_INDIA"],
    },

    socialCategories: {
      type: [String],
      default: [],
    },

    genderEligibility: {
      type: [String],
      default: [],
    },

    incomeLimit: {
      type: Number,
      default: null,
    },

    minimumPercentage: {
      type: Number,
      default: null,
    },

    eligibility: {
      type: String,
      default: "",
    },

    benefits: {
      type: String,
      default: "",
    },

    documents: {
      type: [String],
      default: [],
    },

    applicationProcess: {
      type: String,
      default: "",
    },

    officialPortal: {
      type: String,
      required: true,
    },

    source: {
      name: {
        type: String,
        default: "",
      },

      url: {
        type: String,
        default: "",
      },
    },

    lastVerified: {
      type: Date,
      default: null,
    },

    applicationWindow: {
      openFrom: {
        type: Date,
        default: null,
      },

      closesOn: {
        type: Date,
        default: null,
      },
    },

    status: {
      type: String,
      enum: ["active", "inactive", "needs_verification"],
      default: "needs_verification",
    },

    requiresNcl: {
      type: Boolean,
      default: false,
    },

    requiresCasteCertificate: {
      type: Boolean,
      default: false,
    },

    requiresBpl: {
      type: Boolean,
      default: false,
    },

    requiresDisability: {
      type: Boolean,
      default: false,
    },
    requiresManualVerification: {
      type: Boolean,
      default: false,
    },

    verificationReason: {
      type: String,
      default: "",
      trim: true,
    },
  },
  {
    timestamps: true,
  },
);

scholarshipSchema.index({
  name: "text",
  provider: "text",
  category: "text",
});

scholarshipSchema.index({ category: 1 });
scholarshipSchema.index({ states: 1 });
scholarshipSchema.index({ socialCategories: 1 });
scholarshipSchema.index({ educationLevels: 1 });
scholarshipSchema.index({ status: 1 });

export const Scholarship =
  mongoose.models.Scholarship ||
  mongoose.model("Scholarship", scholarshipSchema);
