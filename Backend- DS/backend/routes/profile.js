import express from "express";

import { UserProfile } from "../models/UserProfile.js";

const router = express.Router();

router.get("/:sessionId", async (req, res) => {
  try {
    const profile = await UserProfile.findOne({
      sessionId: req.params.sessionId,
    }).lean();

    return res.json({
      success: true,
      data: profile,
    });
  } catch (error) {
    console.error("PROFILE GET ERROR:", error);

    return res.status(500).json({
      success: false,
      message: "Could not load user profile.",
    });
  }
});

router.post("/", async (req, res) => {
  try {
    const {
      sessionId,
      name,
      state,
      district,
      category,
      casteCertificate,
      ncl,
      familyIncome,
      educationLevel,
      boardPercentage,
      course,
      college,
      gender,
      disability,
      bpl,
      documents,
    } = req.body;

    if (!sessionId) {
      return res.status(400).json({
        success: false,
        message: "sessionId is required.",
      });
    }

    const profile = await UserProfile.findOneAndUpdate(
      { sessionId },
      {
        sessionId,
        name: name || "",
        state: state || "",
        district: district || "",
        category: category || "",
        casteCertificate: Boolean(casteCertificate),
        ncl: Boolean(ncl),
        familyIncome:
          familyIncome === "" || familyIncome == null
            ? null
            : Number(familyIncome),
        educationLevel: educationLevel || "",
        boardPercentage:
          boardPercentage === "" || boardPercentage == null
            ? null
            : Number(boardPercentage),
        course: course || "",
        college: college || "",
        gender: gender || "",
        disability: Boolean(disability),
        bpl: Boolean(bpl),
        documents: Array.isArray(documents) ? documents : [],
      },
      {
        new: true,
        upsert: true,
        runValidators: true,
      },
    ).lean();

    return res.json({
      success: true,
      data: profile,
    });
  } catch (error) {
    console.error("PROFILE SAVE ERROR:", error);

    return res.status(500).json({
      success: false,
      message: "Could not save user profile.",
    });
  }
});

export default router;
