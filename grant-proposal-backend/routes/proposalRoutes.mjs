import express from "express";
import dotenv from "dotenv";
import { GoogleGenerativeAI } from "@google/generative-ai";

dotenv.config();
console.log("GEMINI_API_KEY loaded:", process.env.GEMINI_API_KEY);

const router = express.Router();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

router.post("/generate", async (req, res) => {
  try {
    const { title, summary, keywords, fundingAgency } = req.body;

    const prompt = `

You are an AI specialized in writing academic and technical grant proposals.
Only generate a valid structured proposal if the project title and summary describe a real project idea.
Check all input fields and if any of them are incomplete or irrelevant, respond with: "Invalid input. Please provide a valid project description."


Write a detailed, structured grant proposal including:
1. Executive Summary
2. Objectives
3. Methodology
4. Budget
5. Timeline
6. Expected Outcomes
7. Dissemination Plan

Title: ${title}
Summary: ${summary}
Keywords: ${keywords?.join(", ") || ""}
Funding Agency: ${fundingAgency}
`;

    const result = await model.generateContent(prompt);
    const draft = result.response.text();

    res.json({ success: true, draft });
  } catch (error) {
    console.error("Error generating proposal:");
    console.error(error); // full debug info

    if (error.response) {
      console.error("Gemini API response data:", error.response.data);
    }

    res.status(500).json({
      success: false,
      error: error.message || "Failed to generate proposal",
    });
  }
});

export default router;
