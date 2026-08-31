import express from "express";
import { Scheme } from "../models/Schemes.js";

const router = express.Router();

// GET all schemes
router.get("/", async (req, res) => {
  try {
    const schemes = await Scheme.find({
      status: { $ne: "inactive" },
    })
      .sort({ name: 1 })
      .lean();

    res.json({
      success: true,
      count: schemes.length,
      data: schemes,
    });
  } catch (error) {
    console.error("GET /api/schemes error:", error);

    res.status(500).json({
      success: false,
      message: "Could not load schemes.",
    });
  }
});

// GET single scheme
router.get("/:slug", async (req, res) => {
  try {
    const scheme = await Scheme.findOne({
      slug: req.params.slug,
    }).lean();

    if (!scheme) {
      return res.status(404).json({
        success: false,
        message: "Scheme not found.",
      });
    }

    res.json({
      success: true,
      data: scheme,
    });
  } catch (error) {
    console.error("GET scheme error:", error);

    res.status(500).json({
      success: false,
      message: "Could not load scheme.",
    });
  }
});

export default router;
