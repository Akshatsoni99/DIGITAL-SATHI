import "dotenv/config";
import mongoose from "mongoose";

import { connectDatabase } from "../config/database.js";

import { Scheme } from "../models/Schemes.js";
import { Scholarship } from "../models/Scholarships.js";
import { DocumentItem } from "../models/Document.js";

import { schemes } from "../data/schemes.js";
import { scholarships } from "../data/scholarships.js";
import { documents } from "../data/documents.js";

function cleanStatus(value, fallback = "needs_verification") {
  const allowed = ["active", "inactive", "needs_verification"];

  if (typeof value !== "string") {
    return fallback;
  }

  const normalized = value.trim().toLowerCase();

  if (allowed.includes(normalized)) {
    return normalized;
  }

  return fallback;
}

function cleanText(value) {
  if (value === null || value === undefined) {
    return "";
  }

  return String(value).trim();
}

function cleanArray(value) {
  if (!Array.isArray(value)) {
    return [];
  }

  return value.map((item) => String(item).trim()).filter(Boolean);
}

function cleanNumber(value) {
  if (value === null || value === undefined || value === "") {
    return null;
  }

  const number = Number(value);

  return Number.isFinite(number) ? number : null;
}

async function seed() {
  console.log("");
  console.log("==========================================");
  console.log("      DIGITAL SAATHI DATABASE SEED");
  console.log("==========================================");

  try {
    await connectDatabase();

    console.log("");
    console.log("Clearing existing records...");

    await Promise.all([
      Scheme.deleteMany({}),
      Scholarship.deleteMany({}),
      DocumentItem.deleteMany({}),
    ]);

    console.log("Old records cleared.");

    // ==================================================
    // SCHEMES
    // ==================================================

    const schemeRecords = schemes.map((item) => ({
      slug: cleanText(item.id || item.slug),

      name: cleanText(item.name),

      ministry: cleanText(item.ministry),

      category: cleanText(item.category) || "General",

      subCategory: cleanText(item.subCategory),

      states:
        cleanArray(item.states).length > 0
          ? cleanArray(item.states)
          : ["ALL_INDIA"],

      targetGroups: cleanArray(item.targetGroups),

      eligibility: cleanText(item.eligibility || item.eligibilityText),

      benefits: cleanText(item.benefits || item.description || item.benefit),

      documents: cleanArray(item.documents),

      applicationProcess: cleanText(
        item.applicationProcess || item.application || item.howToApply,
      ),

      officialPortal: cleanText(
        item.officialPortal || item.applicationUrl || item.url,
      ),

      source: {
        name: cleanText(item.source?.name) || "Official government portal",

        url:
          cleanText(item.source?.url) ||
          cleanText(item.officialPortal || item.applicationUrl || item.url),
      },

      lastVerified: item.lastVerified ? new Date(item.lastVerified) : null,

      status: cleanStatus(item.status),
    }));

    // ==================================================
    // SCHOLARSHIPS
    // ==================================================

    const scholarshipRecords = scholarships.map((item) => ({
      slug: cleanText(item.id || item.slug),

      name: cleanText(item.name),

      provider: cleanText(item.provider || item.organization || item.ministry),

      category: cleanText(item.category) || "General",

      educationLevels: cleanArray(
        item.educationLevels || item.education || item.levels,
      ),

      courses: cleanArray(item.courses),

      states:
        cleanArray(item.states).length > 0
          ? cleanArray(item.states)
          : ["ALL_INDIA"],

      socialCategories: cleanArray(
        item.socialCategories || item.categories || item.casteCategories,
      ),

      genderEligibility: cleanArray(item.genderEligibility),

      incomeLimit: cleanNumber(item.incomeLimit),

      minimumPercentage: cleanNumber(
        item.minimumPercentage || item.minPercentage || item.minimumMarks,
      ),

      eligibility: cleanText(item.eligibility || item.eligibilityText),

      benefits: cleanText(item.benefits || item.description || item.benefit),

      documents: cleanArray(item.documents),

      applicationProcess: cleanText(
        item.applicationProcess || item.application || item.howToApply,
      ),

      officialPortal: cleanText(
        item.officialPortal || item.applicationUrl || item.url,
      ),

      source: {
        name: cleanText(item.source?.name) || "Official scholarship source",

        url:
          cleanText(item.source?.url) ||
          cleanText(item.officialPortal || item.applicationUrl || item.url),
      },

      lastVerified: item.lastVerified ? new Date(item.lastVerified) : null,

      status: cleanStatus(item.status),
    }));

    // ==================================================
    // DOCUMENTS
    // ==================================================

    const documentRecords = documents.map((item) => ({
      slug: cleanText(item.id || item.slug),

      name: cleanText(item.name),

      category: cleanText(item.category) || "General",

      description: cleanText(item.description),

      commonlyRequiredFor: cleanArray(item.commonlyRequiredFor),

      issuingAuthority: cleanText(item.issuingAuthority),

      validityNote: cleanText(item.validityNote || item.note),

      officialSource: {
        name:
          cleanText(item.officialSource?.name) || "Official government source",

        url:
          cleanText(item.officialSource?.url) || cleanText(item.officialPortal),
      },

      status: cleanStatus(item.status, "needs_verification"),
    }));

    console.log("");
    console.log("Preparing records...");
    console.log(`Schemes: ${schemeRecords.length}`);
    console.log(`Scholarships: ${scholarshipRecords.length}`);
    console.log(`Documents: ${documentRecords.length}`);

    // ==================================================
    // INSERT
    // ==================================================

    await Scheme.insertMany(schemeRecords);

    await Scholarship.insertMany(scholarshipRecords);

    await DocumentItem.insertMany(documentRecords);

    console.log("");
    console.log("==========================================");
    console.log("Seed completed successfully.");
    console.log("==========================================");

    console.log(`Schemes inserted: ${schemeRecords.length}`);

    console.log(`Scholarships inserted: ${scholarshipRecords.length}`);

    console.log(`Documents inserted: ${documentRecords.length}`);

    console.log("");
  } catch (error) {
    console.error("");
    console.error("Seed failed:");
    console.error(error);
    console.error("");
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

seed();
