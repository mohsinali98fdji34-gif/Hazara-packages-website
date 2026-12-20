import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import app from "./app.js";
import { connectDB, getDbInfo } from "./db.js";
import { ensureSampleSeed } from "./seed.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, "../.env.local") });
dotenv.config({ path: path.resolve(__dirname, "../.env") });

const PORT = Number(process.env.PORT || 5000);

async function startServer() {
  try {
    await connectDB();
    await ensureSampleSeed();
    console.log("MongoDB connected:", getDbInfo());
  } catch (err) {
    console.warn("Server starting without MongoDB connection:", err.message);
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`HAZARA PACKAGES API listening on http://localhost:${PORT}`);
  });
}

startServer();
