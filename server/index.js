import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import axios from "axios";
import path from "path";
import { fileURLToPath } from "url";

// Load environment variables
dotenv.config();

// Debug info (helps verify .env is loaded)
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
console.log("Current working directory:", process.cwd());
console.log("Looking for .env in:", __dirname);
console.log("API Key Loaded:", process.env.OPENWEATHER_API_KEY);

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;
const API_KEY = process.env.OPENWEATHER_API_KEY;

// Get current weather by city name
app.get("/api/weather/:city", async (req, res) => {
  try {
    const { city } = req.params;

    if (!API_KEY) {
      console.error("❌ Missing API key! Check your .env file.");
      return res.status(500).json({ error: "Server missing API key" });
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;
    const { data } = await axios.get(url);

    res.json({
      city: data.name,
      temperature: data.main.temp,
      description: data.weather[0].description,
      icon: data.weather[0].icon,
    });
  } catch (err) {
    console.error("❌ Error fetching weather:", err.response?.data || err.message);
    res.status(404).json({ error: "City not found" });
  }
});

app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));