import mongoose from "mongoose";

const documentSchema = new mongoose.Schema(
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

    category: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      default: "",
    },

    commonlyRequiredFor: {
      type: [String],
      default: [],
    },

    issuingAuthority: {
      type: String,
      default: "",
    },

    validityNote: {
      type: String,
      default: "",
    },

    officialSource: {
      name: {
        type: String,
        default: "",
      },

      url: {
        type: String,
        default: "",
      },
    },

    status: {
      type: String,
      enum: ["active", "needs_verification"],
      default: "needs_verification",
    },
  },
  {
    timestamps: true,
  },
);

documentSchema.index({
  name: "text",
  category: "text",
});

export const DocumentItem =
  mongoose.models.DocumentItem ||
  mongoose.model("DocumentItem", documentSchema);
