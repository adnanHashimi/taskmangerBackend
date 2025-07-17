require("dotenv").config();
const express = require("express");
const cors = require("cors");
const cookiesParser = require("cookie-parser");
const helmet = require("helmet");
const morgan = require("morgan");
const compression = require("compression");
const mongoSanitize = require("express-mongo-sanitize");
const rateLimit = require("express-rate-limit");
const connectDB = require("./config/db");
const port = process.env.PORT || 5050;

const taskRoutes = require("./routes/taskRoutes");
const authRoutes = require("./routes/authRoutes");
const errorHandler = require("./middleware/errorHandler");

const app = express();

app.use(helmet());
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);
app.use(cookiesParser());
app.use(express.json());
app.use(morgan("dev"));
app.use(compression());
app.use((req, res, next) => {
  if (req.query) {
    const q = { ...req.query };
    Object.defineProperty(req, "query", {
      get: () => q,
      set: (v) => Object.assign(q, v),
      configurable: true,
    });
  }
  next();
});

app.use(mongoSanitize());
app.use(rateLimit({ windowMs: 15 * 60 * 1000, max: 100 }));

// Routes
app.get("/", (req, res) => {
  res.send("Welcome to the Task Management API");
});
app.use("/api/tasks", taskRoutes);
app.use("/api/auth", authRoutes);

app.use(errorHandler);

const start = async () => {
  try {
    await connectDB(process.env.MONGO_URI);
    app.listen(port, () => {
      console.log(`Server is running on port http://localhost:${port}`);
    });
  } catch (error) {
    console.log(`error in starting the server: ${error.message}`);
  }
};
start();
