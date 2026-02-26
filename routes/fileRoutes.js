import express from "express";
import {
  uploadFile,
  getFiles,
  deleteFile
} from "../controllers/fileController.js";

import authMiddleware from "../middleware/authMiddleware.js";
import upload from "../middleware/uploadMiddleware.js";

const router = express.Router();

/* =========================
   UPLOAD FILE
========================= */
router.post(
  "/upload",
  authMiddleware,
  upload.single("file"),
  uploadFile
);

/* =========================
   GET FILES BY TEAM
========================= */
router.get("/team/:teamId", authMiddleware, getFiles);

/* =========================
   DELETE FILE
========================= */
router.delete(
  "/:fileId",
  authMiddleware,
  deleteFile
);

export default router;