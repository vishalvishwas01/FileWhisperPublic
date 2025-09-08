// routes/ChatRouter.js
const express = require("express");
const { GoogleGenerativeAI } = require("@google/generative-ai"); // ✅ correct import
const { getDocumentText } = require("./FileRouter");
require("dotenv").config();

const router = express.Router();

// Initialize Gemini client
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

router.post("/chat", async (req, res) => {
  try {
    const { question } = req.body;
    const documentText = getDocumentText();

    if (!documentText) {
      return res.status(400).json({ error: "No document uploaded yet" });
    }
    if (!process.env.GEMINI_API_KEY) {
      console.error("Missing GEMINI_API_KEY in environment");
      return res
        .status(500)
        .json({ error: "Server misconfiguration: GEMINI_API_KEY missing" });
    }

    // const prompt = `You are a helpful assistant. Based on the following document:\n\n${documentText}\n\nAnswer the question: ${question}`;
    const prompt = `
      You are an AI assistant helping users understand documents.

      Document:
      """
      ${documentText}
      """

      Question:
      ${question}

      Answer in clear, concise language.
      - If the answer has multiple parts, format them as a bulleted or numbered list.
      - If the answer has sections (e.g. Name, Address, Summary), use "Header: Value" format.
      - Avoid unnecessary asterisks (*) or markdown unless specifically asked.
      - Keep the answer user-friendly and well-structured, like a professional report.
      `;

    // Pick model (fast one: gemini-1.5-flash, or gemini-1.5-pro for more reasoning)
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    // Ask Gemini
    const result = await model.generateContent(prompt);

    const answer = result.response.text() || "No response";

    res.json({ success: true, answer });
  } catch (err) {
    console.error("Gemini API Error:", err.message, err.response?.data);
    res.status(500).json({ error: "AI API failed", details: err.message });
  }
});

module.exports = router;
