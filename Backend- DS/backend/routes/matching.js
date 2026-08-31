import express from "express";

import { Scholarship } from "../models/Scholarships.js";
import { UserProfile } from "../models/UserProfile.js";

import { rankScholarships } from "../services/matchEngine.js";

const router = express.Router();

router.get(
  "/scholarships/:sessionId",
  async (req, res) => {
    try {
      const { sessionId } = req.params;

      const profile = await UserProfile.findOne({
        sessionId,
      }).lean();

      if (!profile) {
        return res.status(404).json({
          success: false,
          message:
            "User profile not found. Please complete your profile first.",
        });
      }

      const scholarships =
        await Scholarship.find({
          status: {
            $in: [
              "active",
              "needs_verification",
            ],
          },
        }).lean();

      const results = rankScholarships(
        scholarships,
        profile,
      );

      return res.json({
        success: true,
        count: results.length,
        data: results,
      });
    } catch (error) {
      console.error(
        "MATCHING ERROR:",
        error,
      );

      return res.status(500).json({
        success: false,
        message:
          "Could not calculate scholarship matches.",
      });
    }
  },
);
                                   
export default router;