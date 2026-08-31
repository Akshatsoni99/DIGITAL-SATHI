import mongoose from "mongoose";

const schemeSchema = new mongoose.Schema(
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

    ministry: {
      type: String,
      default: "",
      trim: true,
    },

    category: {
      type: String,
      required: true,
      trim: true,
    },

    subCategory: {
      type: String,
      default: "",
      trim: true,
    },

    states: {
      type: [String],
      default: ["ALL_INDIA"],
    },

    targetGroups: {
      type: [String],
      default: [],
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

    status: {
      type: String,
      enum: ["active", "inactive", "needs_verification"],
      default: "needs_verification",
    },
  },
  {
    timestamps: true,
  },
);

schemeSchema.index({
  name: "text",
  category: "text",
  ministry: "text",
});

schemeSchema.index({ category: 1 });
schemeSchema.index({ states: 1 });
schemeSchema.index({ status: 1 });

export const Scheme =
  mongoose.models.Scheme || mongoose.model("Scheme", schemeSchema);
