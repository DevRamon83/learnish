import express from "express";
import newSummary from "../controllers/dashboard/newSummary.js";
import summariesList from "../controllers/dashboard/summariesList.js";
import validateSummary from "../middlewares/dashboard/validateSummary.js";
import aiCorrection from "../controllers/dashboard/aiCorrection.js";
import newStats from "../controllers/dashboard/newStats.js";
import getStats from "../controllers/dashboard/getStats.js";
import protectedRoutes from "../middlewares/protectedRoutes.js";
import flashcards from "../controllers/dashboard/flashcards.js";
import teachersList from "../controllers/dashboard/teachersList.js";
import validateExercise from "../middlewares/dashboard/validateExercise.js";
import newExercise from "../controllers/dashboard/newExercise.js";
import studentData from "../controllers/dashboard/studentData.js";
import createClassroom from "../controllers/dashboard/createClassroom.js";
import validateClassroom from "../middlewares/dashboard/validateClassroom.js";
import changeClassroom from "../controllers/dashboard/changeClassroom.js";
import exerciseCheck from "../middlewares/dashboard/exerciseCheck.js";
import exercises from "../controllers/dashboard/exercises.js";
import { dictionary } from "../controllers/dashboard/dictionary.js";

const dashboardRoute = express.Router();

// need specific validation middleware
dashboardRoute.post("/summary", validateSummary, newSummary);

dashboardRoute.post("/correction", ...protectedRoutes, aiCorrection);
dashboardRoute.post("/stats", ...protectedRoutes, newStats);
dashboardRoute.get("/stats", ...protectedRoutes, getStats);
dashboardRoute.get("/flashcards", ...protectedRoutes, flashcards);
dashboardRoute.get("/summaries", ...protectedRoutes, summariesList);
dashboardRoute.get("/teachers", ...protectedRoutes, teachersList);
dashboardRoute.get("/student_data", ...protectedRoutes, studentData);
dashboardRoute.post(
  "/classroom",
  ...protectedRoutes,
  validateClassroom,
  createClassroom,
);

dashboardRoute.patch("/classroom", ...protectedRoutes, changeClassroom);

dashboardRoute.post(
  "/exercise",
  ...protectedRoutes,
  validateExercise,
  newExercise,
);

dashboardRoute.get("/exercises", ...protectedRoutes, exerciseCheck, exercises);
dashboardRoute.get("/words", ...protectedRoutes, dictionary);

export default dashboardRoute;
