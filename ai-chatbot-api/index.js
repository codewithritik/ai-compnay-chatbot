import express from "express";
import cors from "cors";
import dotenv from "dotenv";
dotenv.config();

import { generate } from "./chat.js";

import multer from "multer";
import path from "path";
import fs from "fs";
import { chat } from "./ragChat.js";

console.log("ROTO_API_KEY:", process.env.ROTO_API_KEY);

const app = express();
const port = 5000;
app.use(cors());
app.use(express.json());

// ensure uploads directory exists
const uploadsDir = path.join(process.cwd(), "uploads");
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

// multer storage + file filter (PDF only)
const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, uploadsDir),
  filename: (_req, file, cb) => {
    // preserve the original filename (strip any path components)
    const original = path.basename(file.originalname);
    cb(null, original);
  },
});

const fileFilter = (_req, file, cb) => {
  if (
    file.mimetype === "application/pdf" ||
    path.extname(file.originalname).toLowerCase() === ".pdf"
  ) {
    cb(null, true);
  } else {
    cb(new Error("Only PDF files are allowed"), false);
  }
};

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 20 * 1024 * 1024 }, // 20 MB limit, adjust as needed
});

app.get("/", (req, res) => {
  res.send("Welcome to ChatDPT!");
});

app.post("/api/chat", async (req, res) => {
  const { message, threadId } = req.body;
  // todo: validate above fields

  if (!message || !threadId) {
    res.status(400).json({ message: "All fields are required!" });
    return;
  }

  console.log("Message", message);

  const result = await generate(message, threadId);
  res.json({ message: result });
});

// PDF upload route
app.post("/api/upload", upload.single("file"), (req, res) => {
  try {
    if (!req.file) {
      return res
        .status(400)
        .json({
          error: "No file uploaded or invalid file type. Only PDFs accepted.",
        });
    }

    // return file metadata; if you need to further process the PDF, do it here
    return res.json({
      message: "Upload successful",
      filename: req.file.filename,
      originalname: req.file.originalname,
      path: req.file.path,
      size: req.file.size,
    });
  } catch (err) {
    console.error("Upload error:", err);
    return res.status(500).json({ error: "Upload failed" });
  }
});

app.listen(port, () => {
  console.log(`Server is running on port: ${port}`);
});
