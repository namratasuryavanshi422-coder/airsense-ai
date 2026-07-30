import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import { CITIES_DATA, getAQICategory, generateHealthAdvisory } from "./src/data/mockCities.js";

const app = express();
const PORT = 3000;

app.use(express.json());

// Telemetry counters for Admin Dashboard
let requestCounter = 12480;
let topSearches: Record<string, number> = {
  "Delhi": 4120,
  "Mumbai": 3210,
  "Bengaluru": 2890,
  "Pune": 1540,
  "New York": 1200,
  "Tokyo": 980
};

// Initialize Gemini AI Client
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY || "",
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

// API Routes FIRST

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", service: "AirSense AI Engine", timestamp: new Date().toISOString() });
});

// Get Air Quality for city or coordinates
app.get("/api/air-quality", (req, res) => {
  requestCounter++;
  const cityName = req.query.city as string;
  const lat = parseFloat(req.query.lat as string);
  const lng = parseFloat(req.query.lng as string);

  let cityData;

  if (cityName) {
    topSearches[cityName] = (topSearches[cityName] || 0) + 1;
    cityData = CITIES_DATA.find(
      (c) => c.city.toLowerCase() === cityName.toLowerCase() || c.id.toLowerCase() === cityName.toLowerCase()
    );
  } else if (!isNaN(lat) && !isNaN(lng)) {
    // Find closest city
    let minDist = Infinity;
    let closestCity = CITIES_DATA[0];
    for (const c of CITIES_DATA) {
      const dist = Math.hypot(c.lat - lat, c.lng - lng);
      if (dist < minDist) {
        minDist = dist;
        closestCity = c;
      }
    }
    cityData = closestCity;
  }

  if (!cityData) {
    // If unknown city, construct dynamic data based on fallback generator
    const mockAqi = Math.floor(Math.random() * 120) + 35;
    const cat = getAQICategory(mockAqi);
    cityData = {
      id: (cityName || "custom").toLowerCase().replace(/\s+/g, "-"),
      city: cityName || "Current Location",
      country: "Global",
      location: `${cityName || "Selected Region"} Monitoring Station`,
      lat: isNaN(lat) ? 20.5937 : lat,
      lng: isNaN(lng) ? 78.9629 : lng,
      aqi: mockAqi,
      category: cat.category,
      color: cat.color,
      bgColor: cat.bgColor,
      textColor: cat.textColor,
      primaryPollutant: mockAqi > 100 ? "PM2.5" : "O3",
      weather: {
        temp: 26,
        humidity: 60,
        windSpeed: 12,
        pressure: 1012,
        condition: "Partly Hazy",
        icon: "sun-dim",
        visibility: 8,
        uvIndex: 6
      },
      pollutants: {
        pm25: Math.round(mockAqi * 0.5),
        pm10: Math.round(mockAqi * 0.9),
        co: +(mockAqi * 0.008).toFixed(1),
        no2: Math.round(mockAqi * 0.22),
        so2: Math.round(mockAqi * 0.07),
        o3: Math.round(mockAqi * 0.2)
      },
      healthAdvisory: generateHealthAdvisory(mockAqi),
      updatedAt: "Just now"
    };
  }

  res.json({ success: true, data: cityData });
});

// All Cities List
app.get("/api/cities", (req, res) => {
  res.json({ success: true, count: CITIES_DATA.length, data: CITIES_DATA });
});

// AI Insights endpoint (Server-side Gemini call)
app.post("/api/ai/insights", async (req, res) => {
  requestCounter++;
  const { city, aqi, pollutants, weather } = req.body;

  const targetCity = city || "Delhi";
  const targetAqi = aqi || 180;
  const targetPm25 = pollutants?.pm25 || 95;
  const targetTemp = weather?.temp || 28;

  try {
    if (process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== "MY_GEMINI_API_KEY") {
      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: `Analyze the air quality for ${targetCity}: AQI ${targetAqi}, PM2.5 ${targetPm25} ug/m3, Temperature ${targetTemp}°C. Provide environmental analysis and 24-hour predictions.`,
        config: {
          systemInstruction: "You are an expert environmental atmospheric scientist and public health officer for AirSense AI platform. Provide concise, high-value, actionable environmental summaries.",
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              summary: { type: Type.STRING, description: "Key analytical summary of atmospheric conditions" },
              keyFactors: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "3 top causes/factors driving current air quality"
              },
              recommendations: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "3 strategic health or lifestyle actions"
              },
              forecast24h: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    hour: { type: Type.STRING },
                    predictedAQI: { type: Type.NUMBER },
                    category: { type: Type.STRING },
                    summary: { type: Type.STRING }
                  }
                },
                description: "Hourly predictions for 6-hour intervals"
              },
              peakHour: { type: Type.STRING, description: "Expected peak pollution window" },
              safetyWindow: { type: Type.STRING, description: "Safest time window for outdoor activities" },
              trend: { type: Type.STRING, description: "improving | deteriorating | stable" },
              improvementPct: { type: Type.NUMBER, description: "Percentage change relative to yesterday" }
            },
            required: ["summary", "keyFactors", "recommendations", "forecast24h", "peakHour", "safetyWindow", "trend", "improvementPct"]
          }
        }
      });

      if (response.text) {
        const parsed = JSON.parse(response.text);
        return res.json({ success: true, aiSource: "gemini-3.6-flash", data: parsed });
      }
    }
  } catch (error) {
    console.warn("Gemini API call warning, serving atmospheric rule model fallback:", error);
  }

  // Atmospheric Rule Engine Fallback (guarantees zero UI downtime)
  const isPoor = targetAqi > 120;
  const fallback = {
    summary: isPoor
      ? `Air quality in ${targetCity} is currently elevated (AQI ${targetAqi}) primarily due to stagnant boundary layer wind speeds and PM2.5 particulate accumulation. Thermal inversion during early morning hours is suppressing vertical dispersion.`
      : `Air quality in ${targetCity} is favorable (AQI ${targetAqi}). Active maritime/regional wind circulation is maintaining optimal atmospheric dispersion and low particulate density.`,
    keyFactors: isPoor
      ? [
          "Low surface wind speeds (< 10 km/h) causing particulate trap",
          `Elevated PM2.5 concentrations (${targetPm25} µg/m³) from vehicular emissions`,
          "High relative humidity creating secondary aerosol formation"
        ]
      : [
          "Healthy convective mixing in atmospheric boundary layer",
          "Low local emission density during off-peak hours",
          "Optimal wind speed dispersing airborne particulate matter"
        ],
    recommendations: isPoor
      ? [
          "Wear an N95 certified mask if commuting during morning rush hours.",
          "Keep HEPA indoor air purifiers running in living areas.",
          "Postpone outdoor jogging to early afternoon when dispersion improves."
        ]
      : [
          "Ideal window for outdoor sports, cycling, and park recreation.",
          "Open windows during mid-day hours to refresh indoor ambient air.",
          "Maintain routine HVAC air filter cleaning schedules."
        ],
    forecast24h: [
      { hour: "06:00 AM", predictedAQI: Math.round(targetAqi * 1.15), category: getAQICategory(Math.round(targetAqi * 1.15)).category, summary: "Morning rush & thermal inversion peak" },
      { hour: "12:00 PM", predictedAQI: Math.round(targetAqi * 0.85), category: getAQICategory(Math.round(targetAqi * 0.85)).category, summary: "Solar heating improves vertical mixing" },
      { hour: "06:00 PM", predictedAQI: Math.round(targetAqi * 1.10), category: getAQICategory(Math.round(targetAqi * 1.10)).category, summary: "Evening traffic traffic buildup" },
      { hour: "12:00 AM", predictedAQI: Math.round(targetAqi * 0.95), category: getAQICategory(Math.round(targetAqi * 0.95)).category, summary: "Nighttime cooling and stabilization" }
    ],
    peakHour: isPoor ? "08:00 AM - 10:00 AM" : "07:30 PM",
    safetyWindow: isPoor ? "01:00 PM - 04:00 PM" : "06:00 AM - 06:00 PM",
    trend: isPoor ? "improving" : "stable",
    improvementPct: isPoor ? 14 : 6
  };

  return res.json({ success: true, aiSource: "rule-engine-fallback", data: fallback });
});

// Admin telemetry route
app.get("/api/admin/metrics", (req, res) => {
  const topCitiesArr = Object.entries(topSearches)
    .map(([city, count]) => {
      const cityObj = CITIES_DATA.find((c) => c.city.toLowerCase() === city.toLowerCase());
      return { city, count, aqi: cityObj ? cityObj.aqi : 85 };
    })
    .sort((a, b) => b.count - a.count);

  res.json({
    success: true,
    data: {
      totalRequests: requestCounter,
      activeUsers: 842,
      topCities: topCitiesArr,
      apiStatus: [
        { service: "OpenAQ Realtime Network", status: "operational", latencyMs: 42, uptime: "99.98%" },
        { service: "OpenWeather Pollution API", status: "operational", latencyMs: 38, uptime: "99.95%" },
        { service: "Gemini 3.6 Flash Intelligence", status: "operational", latencyMs: 120, uptime: "99.99%" },
        { service: "Global Station Vector Tile", status: "operational", latencyMs: 22, uptime: "100.0%" }
      ],
      latencyHistory: [
        { time: "00:00", ms: 35 },
        { time: "04:00", ms: 28 },
        { time: "08:00", ms: 62 },
        { time: "12:00", ms: 45 },
        { time: "16:00", ms: 50 },
        { time: "20:00", ms: 38 }
      ],
      requestDistribution: [
        { name: "Live Air Quality", value: 58 },
        { name: "AI Insights", value: 22 },
        { name: "Map Tiles", value: 12 },
        { name: "Historical Analytics", value: 8 }
      ]
    }
  });
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`AirSense AI Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
