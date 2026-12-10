import express from "express";
import protectedRoutes from "../middlewares/protectedRoutes.js";
import unlock from "../controllers/trackers/unlock.js";
import unlocked from "../controllers/trackers/unlocked.js";
import trackerValidation from "../middlewares/trackerValidation.js";

const trackersRoute = express.Router();

trackersRoute.post("/unlock", ...protectedRoutes, trackerValidation, unlock);
trackersRoute.get("/unlocked", ...protectedRoutes, unlocked);

export default trackersRoute;
