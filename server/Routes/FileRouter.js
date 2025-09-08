// routes/FileRouter.js
const express = require("express");
const multer = require("multer");
const pdfParse = require("pdf-parse");
const mammoth = require("mammoth");
const fs = require("fs");
const path = require("path");

const router = express.Router();

// Store files in uploads/ with temp name
const upload = multer({ dest: "uploads/" });

let documentText = "";
let savedFileName = ""; // store current file name

function getDocumentText() {
  return documentText;
}

function getSavedFileName() {
  return savedFileName;
}

router.post("/upload", upload.single("file"), async (req, res) => {
  try {
    const userName = req.body.userName; // sent from frontend
    const fileExt = path.extname(req.file.originalname);
    const newFileName = `${userName}${fileExt}`;
    const newPath = path.join("uploads", newFileName);

    // Rename file to username.ext
    fs.renameSync(req.file.path, newPath);
    savedFileName = newFileName;

    // Parse text
    if (fileExt === ".pdf") {
      const dataBuffer = fs.readFileSync(newPath);
      const data = await pdfParse(dataBuffer);
      documentText = data.text;
    } else if (fileExt === ".docx") {
      const data = await mammoth.extractRawText({ path: newPath });
      documentText = data.value;
    } else {
      return res.status(400).json({ error: "Unsupported file type" });
    }

    res.json({
      success: true,
      message: "File uploaded successfully",
      fileName: savedFileName,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to process file" });
  }
});

router.get("/status/:userName", async (req, res) => {
  const userName = req.params.userName;
  const pdfPath = path.join("uploads", `${userName}.pdf`);
  const docxPath = path.join("uploads", `${userName}.docx`);

  try {
    if (fs.existsSync(pdfPath)) {
      savedFileName = `${userName}.pdf`;
      const dataBuffer = fs.readFileSync(pdfPath);
      const data = await pdfParse(dataBuffer);
      documentText = data.text;
      return res.json({ success: true, fileName: savedFileName });
    }
    if (fs.existsSync(docxPath)) {
      savedFileName = `${userName}.docx`;
      const data = await mammoth.extractRawText({ path: docxPath });
      documentText = data.value;
      return res.json({ success: true, fileName: savedFileName });
    }

    // no file found
    savedFileName = "";
    documentText = "";
    res.json({ success: false, message: "No file uploaded" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error checking file status" });
  }
});

// Delete file
router.delete("/delete", (req, res) => {
  try {
    if (savedFileName) {
      const filePath = path.join("uploads", savedFileName);
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
      savedFileName = "";
      documentText = "";
      return res.json({ success: true, message: "File deleted successfully" });
    }
    res.status(404).json({ error: "No file to delete" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to delete file" });
  }
});

module.exports = { router, getDocumentText, getSavedFileName };
