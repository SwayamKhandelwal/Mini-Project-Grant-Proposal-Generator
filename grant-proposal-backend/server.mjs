import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import proposalRoutes from "./routes/proposalRoutes.mjs";

dotenv.config();
const app = express();

app.use(cors()); // ✅ Allow all frontend requests
app.use(express.json());
app.use("/api/proposals", proposalRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
