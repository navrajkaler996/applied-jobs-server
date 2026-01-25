require("dotenv").config();

const express = require("express");
const cors = require("cors");

const AppDataSource = require("./data-source");
const jobRoutes = require("./routes/jobRoutes");
const userRoutes = require("./routes/userRoutes");

const app = express();

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin) return callback(null, true);

      if (
        origin.startsWith("http://localhost:") ||
        origin.startsWith("chrome-extension://")
      ) {
        return callback(null, true);
      }

      return callback(null, true);
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);

app.use(express.json());

// Routes
app.use("/api/jobs", jobRoutes);
app.use("/api/auth", userRoutes);

// Server
AppDataSource.initialize()
  .then(() => {
    console.log("Database connected");

    app.listen(3001, () => {
      console.log("Server running on port 3001");
    });
  })
  .catch((err) => {
    console.error("Failed to connect to database:", err);
  });
