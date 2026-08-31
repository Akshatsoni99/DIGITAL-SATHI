import mongoose from "mongoose";

const userProfileSchema = new mongoose.Schema(
  {
    sessionId: {
      type: String,
      required: true,
      unique: true,
      index: true,
      trim: true,
    },

    name: {
      type: String,
      default: "",
      trim: true,
    },

    state: {
      type: String,
      default: "",
      trim: true,
    },

    district: {
      type: String,
      default: "",
      trim: true,
    },

    category: {
      type: String,
      default: "",
      trim: true,
    },

    casteCertificate: {
      type: Boolean,
      default: false,
    },

    ncl: {
      type: Boolean,
      default: false,
    },

    familyIncome: {
      type: Number,
      default: null,
    },

    educationLevel: {
      type: String,
      default: "",
      trim: true,
    },

    boardPercentage: {
      type: Number,
      default: null,
    },

    course: {
      type: String,
      default: "",
      trim: true,
    },

    college: {
      type: String,
      default: "",
      trim: true,
    },

    gender: {
      type: String,
      default: "",
      trim: true,
    },

    disability: {
      type: Boolean,
      default: false,
    },

    bpl: {
      type: Boolean,
      default: false,
    },

    documents: {
      type: [String],
      default: [],
    },
  },
  {
    timestamps: true,
  },
);

userProfileSchema.index({
  state: 1,
  category: 1,
  educationLevel: 1,
});

export const UserProfile =
  mongoose.models.UserProfile ||
  mongoose.model("UserProfile", userProfileSchema);
