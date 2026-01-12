/**
 * MuseumAR Backend Server
 * Express.js server providing REST API for AR art placement application
 */

const express = require("express");
const cors = require("cors");
const path = require("path");

// Import routes
const artworkRoutes = require("./routes/artwork.routes");
const locationRoutes = require("./routes/location.routes");
const placementRoutes = require("./routes/placement.routes");

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(
  cors({
    origin: ["http://localhost:4200", "http://localhost:3000"],
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files (3D models, images)
app.use("/assets", express.static(path.join(__dirname, "../public")));

// API Routes
app.use("/api/artworks", artworkRoutes);
app.use("/api/locations", locationRoutes);
app.use("/api/placements", placementRoutes);

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    message: "MuseumAR API is running",
    timestamp: new Date().toISOString(),
  });
});

// Root endpoint
app.get("/", (req, res) => {
  res.json({
    name: "MuseumAR API",
    version: "1.0.0",
    endpoints: {
      artworks: "/api/artworks",
      locations: "/api/locations",
      placements: "/api/placements",
      health: "/api/health",
      assets: "/assets",
    },
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error("Error:", err.message);
  res.status(err.status || 500).json({
    error: {
      message: err.message || "Internal Server Error",
      status: err.status || 500,
    },
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    error: {
      message: "Endpoint not found",
      status: 404,
    },
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`
╔═══════════════════════════════════════════════════╗
║           MuseumAR Backend Server                 ║
╠═══════════════════════════════════════════════════╣
║  Status:    Running                               ║
║  Port:      ${PORT}                                  ║
║  API:       http://localhost:${PORT}/api             ║
║  Assets:    http://localhost:${PORT}/assets          ║
╚═══════════════════════════════════════════════════╝
    `);
});

module.exports = app;
