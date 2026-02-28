import multer from "multer";
import path from "path";

/* =========================
   STORAGE CONFIG
========================= */
import fs from "fs";

if (!fs.existsSync("uploads")) {
  fs.mkdirSync("uploads");
}
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/");
  },
  filename: function (req, file, cb) {
    const uniqueName =
      Date.now() + "-" + Math.round(Math.random() * 1e9);

    cb(
      null,
      uniqueName + path.extname(file.originalname)
    );
  }
});

/* =========================
   FILE FILTER (Security)
========================= */
const fileFilter = (req, file, cb) => {
  const allowedTypes = [
    "application/pdf",
    "image/jpeg",
    "image/png",
    "image/jpg",
    "application/msword",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    "text/html",
    "text/css",
    "application/javascript",
    "text/javascript",
    "application/json",
    "text/plain",
    "application/octet-stream"
  ];

  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error("Unsupported file type"), false);
  }
};

/* =========================
   MULTER CONFIG (No Size Limit)
========================= */
const upload = multer({
  storage,
  fileFilter
});

export default upload;