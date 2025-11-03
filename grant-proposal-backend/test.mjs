import dotenv from "dotenv";
import { GoogleGenerativeAI } from "@google/generative-ai";

dotenv.config();

// ✅ Force SDK to use v1 endpoint
process.env.GOOGLE_API_BASE_URL = "https://generativelanguage.googleapis.com/v1/";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// ✅ Use the correct model
const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });


const result = await model.generateContent(
  "hi"
);

console.log(result.response.text());
