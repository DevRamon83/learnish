import "dotenv/config";
import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import mongoose from "mongoose";
import authRoute from "./routes/authRoute.js";
import { userModel } from "./models/user.js";
import { setPopulator } from "./utils/atomicUtils.js";
import dashboardRoute from "./routes/dashboardRoute.js";
import messagesRoute from "./routes/messagesRoute.js";
import trackersRoute from "./routes/trackersRoute.js";
import updateRoute from "./routes/updateRoute.js";
import { createServer } from "http";
import { Server } from "socket.io";
import initSocketLogic from "./initSocketLogic.js";

const app = express();
const server = createServer(app);

const env = process.env.NODE_ENV;
const ORIGIN = env === "DEV" ? process.env.ORIGIN_DEV : process.env.ORIGIN_PROD;
const PORT = process.env.PORT || 4000;

const tokensRevoked = new Set();
const usersBanned = new Set();

// Low-latency security cache. Using native Sets instead of an external Redis
// instance to avoid network overhead and stay within zero-budget constraints.
const securityCache = {
  tokensRevoked,
  usersBanned,
};

app.use(
  cors({
    origin: ORIGIN,
    methods: ["GET", "POST", "DELETE", "PATCH", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true,
  }),
);

app.use((req, res, next) => {
  res.setHeader("X-Content-Type-Options", "nosniff");
  next();
});

app.use(express.json({ limit: "10kb" }));

app.use(cookieParser());
app.set("securityCache", securityCache);

app.get("/api/ping", (req, res) => {
  res.status(200).json({ error: false, message: "ok" });
});
app.use("/api/auth", authRoute);
app.use("/api/dashboard", dashboardRoute);
app.use("/api/messages", messagesRoute);
app.use("/api/trackers", trackersRoute);
app.use("/api/update", updateRoute);

const connectedUsers = new Map();
const messages = new Map();

const contextMaps = {
  securityCache,
  connectedUsers,
  messages,
};

const io = new Server(server, {
  cors: {
    origin: ORIGIN,
    methods: ["GET", "POST"],
    credentials: true,
  },
});

initSocketLogic(io, contextMaps);

const connectionPromise = mongoose.connect(process.env[`MONGO_URI_${env}`]);

delete process.env[`MONGO_URI_${env}`];

connectionPromise
  .then(async () => {
    const unauthorizedUsers = await userModel.find(
      { $or: [{ isRevoked: true }, { isBanned: true }] },
      "username isRevoked isBanned",
    );
    setPopulator(unauthorizedUsers, tokensRevoked, usersBanned);

    server.listen(PORT, () => {
      env === "DEV" && console.log("server running on port ", PORT);
    });
  })
  .catch((error) => {
    console.error(error.message);
  });
