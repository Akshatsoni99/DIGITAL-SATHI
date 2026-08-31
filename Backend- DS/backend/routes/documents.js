import express from "express";
import { DocumentItem } from "../models/Document.js";

const router = express.Router();

// GET all documents
router.get("/", async (req, res) => {
  try {
    const documents = await DocumentItem.find({
      status: { $ne: "inactive" },
    })
      .sort({ name: 1 })
      .lean();

    res.json({
      success: true,
      count: documents.length,
      data: documents,
    });
  } catch (error) {
    console.error("GET /api/documents error:", error);

    res.status(500).json({
      success: false,
      message: "Could not load documents.",
    });  
  }
});

// GET single document
router.get("/:slug", async (req, res) => {
  try {
    const document = await DocumentItem.findOne({
      slug: req.params.slug,
    }).lean();

    if (!document) {
      return res.status(404).json({
        success: false,
        message: "Document not found.",
      });
    }

    res.json({
      success: true,
      data: document,
    });
  } catch (error) {
    console.error("GET document error:", error);

    res.status(500).json({
      success: false,
      message: "Could not load document.",
    });
  }
});

export default router;
