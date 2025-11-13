require("dotenv").config();
const express = require("express");
const cors = require("cors");
const cookieSession = require("cookie-session");
const cookieParser = require("cookie-parser");
const cloudinary = require("cloudinary").v2;
const { connectWithDB, isUsingMemoryServer } = require("./config/db");
const { seedDatabase } = require("./utils/seedData");

const app = express();

const isProduction = process.env.NODE_ENV === "production";
const defaultPort = Number(process.env.PORT) || 4000;
const cookieLifetimeDays = Number(process.env.COOKIE_TIME ?? 7);
const sessionSecret = process.env.SESSION_SECRET || "local_session_secret";

const configureCloudinary = () => {
  const { CLOUDINARY_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET } =
    process.env;

  if (CLOUDINARY_NAME && CLOUDINARY_API_KEY && CLOUDINARY_API_SECRET) {
    cloudinary.config({
      cloud_name: CLOUDINARY_NAME,
      api_key: CLOUDINARY_API_KEY,
      api_secret: CLOUDINARY_API_SECRET,
    });
  } else {
    console.warn(
      "Cloudinary environment variables are missing. Skipping Cloudinary configuration."
    );
  }
};

// For handling cookies
app.use(cookieParser());

// Initialize cookie-session middleware
app.use(
  cookieSession({
    name: "session",
    maxAge: cookieLifetimeDays * 24 * 60 * 60 * 1000,
    keys: [sessionSecret],
    secure: isProduction,
    sameSite: isProduction ? "none" : "lax",
    httpOnly: true,
  })
);

// middleware to handle json
app.use(express.json());

// CORS - Allow all origins in development, specific origin in production
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

// use express router
app.use("/", require("./routes"));

const startServer = async () => {
  try {
    await connectWithDB();
    await seedDatabase();
    configureCloudinary();

    app.listen(defaultPort, (err) => {
      if (err) {
        console.error("Error in connecting to server: ", err);
        return;
      }
      console.log(`Server is running on port no. ${defaultPort}`);
      if (isUsingMemoryServer()) {
        console.log(
          "Server is using an in-memory MongoDB instance with seeded demo data."
        );
      }
    });
  } catch (error) {
    console.error("Failed to start server", error);
    process.exit(1);
  }
};

if (require.main === module) {
  startServer();
}

module.exports = app;
module.exports.startServer = startServer;

