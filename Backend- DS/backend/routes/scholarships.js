import express from "express";
import { Scholarship } from "../models/Scholarships.js";

const router = express.Router();

// GET all scholarships
router.get("/", async (req, res) => {
  try {
    const scholarships = await Scholarship.find({
      status: { $ne: "inactive" },
    })
      .sort({ name: 1 })
      .lean();

    res.json({
      success: true,
      count: scholarships.length,
      data: scholarships,
    });
  } catch (error) {
    console.error("GET /api/scholarships error:", error);

    res.status(500).json({
      success: false,
      message: "Could not load scholarships.",
    });
  }
});

// GET single scholarship
router.get("/:slug", async (req, res) => {
  try {
    const scholarship = await Scholarship.findOne({
      slug: req.params.slug,
    }).lean();

    if (!scholarship) {
      return res.status(404).json({
        success: false,
        message: "Scholarship not found.",
      });
    }

    res.json({
      success: true,
      data: scholarship,
    });
  } catch (error) {
    console.error("GET scholarship error:", error);

    res.status(500).json({
      success: false,
      message: "Could not load scholarship.",
    });
  }
});

export default router;
