// backend/server.js
import express from "express";
import fetch from "node-fetch";
import cors from "cors";
import dotenv from "dotenv";

const app = express();
app.use(cors());

dotenv.config();

const API_URL = process.env.API_URL;

// Endpoint that proxies the external API
app.get("/api/car/:plate", async (req, res) => {
  const { plate } = req.params;

  try {
    const response = await fetch(`${API_URL}${plate}`);
    
    if (!response.ok) {
      return res.status(response.status).json({ error: "Failed to fetch car details" });
    }

    const data = await response.json();
    res.json(data);
  } catch (error) {
    console.error("Error fetching data:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

// Start the server
app.listen(3001, () => console.log("Backend running on http://localhost:3001"));