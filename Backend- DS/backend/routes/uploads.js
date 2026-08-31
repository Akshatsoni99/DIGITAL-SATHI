import express from "express";
import multer from "multer";
import path from "path";
import fs from "fs";

const router =
  express.Router();

const uploadDir =
  path.resolve("uploads");

fs.mkdirSync(
  uploadDir,
  {
    recursive: true,
  },
);

const storage =
  multer.diskStorage({
    destination(
      req,
      file,
      cb,
    ) {
      cb(
        null,
        uploadDir,
      );
    },

    filename(
      req,
      file,
      cb,
    ) {
      const safeName =
        file.originalname.replace(
          /[^a-zA-Z0-9._-]/g,
          "_",
        );

      cb(
        null,
        `${Date.now()}-${safeName}`,
      );
    },
  });

const upload =
  multer({
    storage,

    limits: {
      fileSize:
        10 * 1024 * 1024,
    },

    fileFilter(
      req,
      file,
      cb,
    ) {
      const allowedTypes = [
        "application/pdf",
        "image/jpeg",
        "image/png",
        "image/webp",
      ];

      if (
        allowedTypes.includes(
          file.mimetype,
        )
      ) {
        cb(
          null,
          true,
        );
      } else {
        cb(
          new Error(
            "Only PDF, JPG, PNG and WEBP files are supported.",
          ),
        );
      }
    },
  });

router.post(
  "/document",
  upload.single(
    "document",
  ),
  (req, res) => {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message:
          "Please select a document.",
      });
    }

    return res.status(201).json({
      success: true,
      message:
        "Document uploaded successfully.",
      file: {
        originalName:
          req.file.originalname,
        mimeType:
          req.file.mimetype,
        size:
          req.file.size,
      },
    });
  },
);

export default router;