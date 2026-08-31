import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import OpenAI from "openai";

import { connectDatabase } from "./config/database.js";

import { localAssistant } from "./services/localAssistant.js";
import { rankScholarships } from "./services/matchEngine.js";

import { Scholarship } from "./models/Scholarships.js";
import { UserProfile } from "./models/UserProfile.js";

import authRouter from "./routes/auth.js";
import profileRouter from "./routes/profile.js";
import matchingRouter from "./routes/matching.js";
import uploadsRouter from "./routes/uploads.js";

import schemesRouter from "./routes/schemes.js";
import scholarshipsRouter from "./routes/scholarships.js";
import documentsRouter from "./routes/documents.js";

import { portals } from "./data/portals.js";

dotenv.config();

const app = express();

const PORT = Number(process.env.PORT) || 5000;

const allowedOrigins = new Set(
  [
    process.env.FRONTEND_URL,
    "http://localhost:5173",
    "http://localhost:5174",
    "http://localhost:5175",
    "http://localhost:5176",
    "http://localhost:5177",
    "http://localhost:5178",
    "http://localhost:5179",
    "http://localhost:5180",
  ].filter(Boolean),
);

app.use(
  cors({
    origin(origin, callback) {
      if (!origin) {
        return callback(null, true);
      }

      if (allowedOrigins.has(origin)) {
        return callback(null, true);
      }

      return callback(new Error(`CORS blocked origin: ${origin}`));
    },
  }),
);

app.use(
  express.json({
    limit: "1mb",
  }),
);

// ==================================================
// OPENAI
// ==================================================

const openai = process.env.OPENAI_API_KEY
  ? new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    })
  : null;

// ==================================================
// BASIC
// ==================================================

app.get("/", (req, res) => {
  res.json({
    success: true,
    service: "Digital Saathi Backend",
    status: "running",
  });
});

app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    backend: true,
    database: true,
    openaiConfigured: Boolean(process.env.OPENAI_API_KEY),
    time: new Date().toISOString(),
  });
});

// ==================================================
// ROUTES
// ==================================================

app.use("/api/auth", authRouter);
app.use("/api/profile", profileRouter);
app.use("/api/matching", matchingRouter);

app.use("/api/schemes", schemesRouter);
app.use("/api/scholarships", scholarshipsRouter);
app.use("/api/documents", documentsRouter);

app.use("/api/uploads", uploadsRouter);

app.get("/api/portals", (req, res) => {
  res.json({
    success: true,
    count: portals.length,
    data: portals,
  });
});

// ==================================================
// AI CHAT
// ==================================================

app.post("/api/ai/chat", async (req, res) => {
  try {
    const { message, history = [], sessionId = null } = req.body;

    if (typeof message !== "string" || !message.trim()) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid message.",
      });
    }

    const cleanMessage = message.trim();

    if (cleanMessage.length > 4000) {
      return res.status(400).json({
        success: false,
        message: "Message is too long. Please keep it under 4000 characters.",
      });
    }

    // ----------------------------------------------
    // LOAD PROFILE
    // ----------------------------------------------

    let profile = null;

    if (typeof sessionId === "string" && sessionId.trim()) {
      profile = await UserProfile.findOne({
        sessionId: sessionId.trim(),
      }).lean();
    }

    // ----------------------------------------------
    // LOAD SCHOLARSHIPS
    // ----------------------------------------------

    let matches = [];

    if (profile) {
      const scholarships = await Scholarship.find({
        status: {
          $in: ["active", "needs_verification"],
        },
      })
        .lean()
        .limit(200);

      matches = rankScholarships(scholarships, profile);
    }

    const lower = cleanMessage.toLowerCase();

    const scholarshipQuestion =
      lower.includes("scholarship") ||
      lower.includes("scholarships") ||
      lower.includes("छात्रवृत्ति") ||
      lower.includes("student") ||
      lower.includes("financial aid");

    // ----------------------------------------------
    // PERSONALIZED DATABASE RESULT
    // ----------------------------------------------

    if (scholarshipQuestion && profile) {
      const relevantMatches = matches.filter(
        (item) =>
          item.match.status === "strong_match" ||
          item.match.status === "needs_verification",
      );

      const strongMatches = relevantMatches.filter(
        (item) => item.match.status === "strong_match",
      );

      const verificationMatches = relevantMatches.filter(
        (item) => item.match.status === "needs_verification",
      );

      const lines = [];

      lines.push(
        "Bhai, maine tere saved profile ke according scholarship database check kiya 👇",
      );

      lines.push("");

      lines.push(`📍 State: ${profile.state || "Not provided"}`);

      lines.push(`🎓 Category: ${profile.category || "Not provided"}`);

      lines.push(`📋 NCL: ${profile.ncl ? "Yes" : "No"}`);

      lines.push(`📋 BPL: ${profile.bpl ? "Yes" : "No"}`);

      lines.push(
        `📊 Percentage: ${profile.boardPercentage ?? "Not provided"}%`,
      );

      lines.push(
        `💰 Family income: ₹${profile.familyIncome ?? "Not provided"}`,
      );

      lines.push(`📚 Education: ${profile.educationLevel || "Not provided"}`);

      lines.push(`💻 Course: ${profile.course || "Not provided"}`);

      lines.push("");

      if (strongMatches.length) {
        lines.push("🎯 Strong database matches:");

        strongMatches.slice(0, 8).forEach((item, index) => {
          const s = item.scholarship;

          const m = item.match;

          lines.push(`${index + 1}. ${s.name}`);

          lines.push(`   Match: ${m.matchPercentage}%`);

          if (m.reasons?.length) {
            lines.push(`   Why: ${m.reasons.join(" ")}`);
          }

          if (s.officialPortal) {
            lines.push(`   Official portal: ${s.officialPortal}`);
          }

          lines.push("");
        });
      }

      if (verificationMatches.length) {
        lines.push("⚠️ Relevant but verification required:");

        verificationMatches.slice(0, 8).forEach((item, index) => {
          const s = item.scholarship;

          const m = item.match;

          lines.push(`${index + 1}. ${s.name}`);

          if (m.reasons?.length) {
            lines.push(`   Matches: ${m.reasons.join(" ")}`);
          }

          if (m.warnings?.length) {
            lines.push(`   Check: ${m.warnings.join(" ")}`);
          }

          lines.push(`   Official portal: ${s.officialPortal}`);

          lines.push("");
        });
      }

      if (relevantMatches.length === 0) {
        lines.push(
          "Abhi stored database conditions ke according koi relevant record nahi mila.",
        );

        lines.push("");
      }

      lines.push(
        "⚠️ Final eligibility aur current application rules official portal par verify karna zaroori hai.",
      );

      return res.json({
        success: true,
        source: "database-personalized",
        answer: lines.join("\n"),
        matches: relevantMatches.slice(0, 10),
      });
    }

    // ----------------------------------------------
    // NO PROFILE
    // ----------------------------------------------

    if (scholarshipQuestion && !profile) {
      return res.json({
        success: true,
        source: "profile-required",
        answer:
          "Bhai personalized matching ke liye pehle profile details save karni hongi — state, category, education, percentage, income aur course.",
        matches: [],
      });
    }

    // ----------------------------------------------
    // LOCAL IF OPENAI ABSENT
    // ----------------------------------------------

    if (!openai) {
      return res.json({
        success: true,
        source: "local-fallback",
        answer: localAssistant(cleanMessage, profile),
        matches,
      });
    }

    // ----------------------------------------------
    // SAFE HISTORY
    // ----------------------------------------------

    const safeHistory = Array.isArray(history)
      ? history
          .filter(
            (item) =>
              item &&
              (item.role === "user" || item.role === "assistant") &&
              typeof item.content === "string",
          )
          .slice(-10)
      : [];

    const profileContext = profile
      ? JSON.stringify(
          {
            state: profile.state,
            category: profile.category,
            ncl: profile.ncl,
            bpl: profile.bpl,
            familyIncome: profile.familyIncome,
            educationLevel: profile.educationLevel,
            boardPercentage: profile.boardPercentage,
            course: profile.course,
          },
          null,
          2,
        )
      : "No saved profile.";

    const relevantContext = matches
      .filter(
        (item) =>
          item.match.status === "strong_match" ||
          item.match.status === "needs_verification",
      )
      .slice(0, 10)
      .map((item) => ({
        name: item.scholarship.name,
        provider: item.scholarship.provider,
        status: item.match.status,
        reasons: item.match.reasons,
        warnings: item.match.warnings,
        eligibility: item.scholarship.eligibility,
        benefits: item.scholarship.benefits,
        portal: item.scholarship.officialPortal,
      }));

    const systemPrompt = `
You are Digital Saathi.

Reply in the user's own style.
If the user uses Hinglish, reply in natural Hinglish.
WhatsApp-style language is allowed.

You help with scholarships, government schemes,
documents and citizen services.

Do not invent:
- scholarship names
- eligibility
- deadlines
- benefit amounts
- URLs

Never call a user "100% eligible".

Database matching is a recommendation layer.
If important conditions are unknown,
say that official verification is required.

Never ask for:
- Aadhaar number
- OTP
- passwords
- UPI PIN
- ATM PIN
- bank passwords

User profile:
${profileContext}

Relevant database records:
${JSON.stringify(relevantContext, null, 2)}

Give the useful answer first.
Keep the response simple and conversational.
`.trim();

    // ----------------------------------------------
    // OPENAI
    // ----------------------------------------------

    try {
      const response = await openai.responses.create({
        model: "gpt-4.1-mini",
        input: [
          {
            role: "system",
            content: systemPrompt,
          },
          ...safeHistory,
          {
            role: "user",
            content: cleanMessage,
          },
        ],
        max_output_tokens: 900,
      });

      return res.json({
        success: true,
        source: "openai",
        answer:
          response.output_text?.trim() || localAssistant(cleanMessage, profile),
        matches,
      });
    } catch (aiError) {
      console.error("AI PROVIDER ERROR:", aiError);

      return res.json({
        success: true,
        source: "database-fallback",
        answer: localAssistant(cleanMessage, profile),
        matches,
      });
    }
  } catch (error) {
    console.error("CHAT ERROR:", error);

    return res.status(500).json({
      success: false,
      message: "Digital Saathi could not process the request.",
    });
  }
});

// ==================================================
// 404
// ==================================================

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "API route not found.",
  });
});

// ==================================================
// START
// ==================================================

async function startServer() {
  try {
    await connectDatabase();

    app.listen(PORT, () => {
      console.log("------------------------------------------");
      console.log("Digital Saathi Backend");
      console.log(`Server: http://localhost:${PORT}`);
      console.log(`OpenAI configured: ${Boolean(process.env.OPENAI_API_KEY)}`);
      console.log("------------------------------------------");
    });
  } catch (error) {
    console.error("Backend startup failed:", error);

    process.exit(1);
  }
}

startServer();
