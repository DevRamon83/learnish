const API_BASE = import.meta.env.PROD ? "/api" : "http://localhost:3000/api";
const SOCKET_BASE = import.meta.env.PROD
  ? "https://learnish-4nc6.onrender.com"
  : "http://localhost:3000";

export const API_URLS = {
  base: API_BASE,
  socket: SOCKET_BASE,
  ping: "/ping",
  auth: {
    base: "/auth",
    login: "/login",
    logout: "/logout",
    signup: "/signup",
    check: "/check",
    isUnique: "/unique",
    verify: "/verify/",
    forgotten: "/forgotten",
    reset: "/reset_password/",
    retrieve: "/retrieve",
  },
  dashboard: {
    base: "/dashboard",
    summaries: "/summaries",
    summary: "/summary",
    correction: "/correction",
    stats: "/stats",
    allStats: "/stats",
    flashcards: "/flashcards",
    teachers: "/teachers",
    newExercise: "/exercise",
    studentData: "/student_data",
    newClassroom: "/classroom",
    changeClassroom: "/classroom",
    exercises: "/exercises",
    words: "/words",
  },
  messages: {
    base: "/messages",
    new: "/contact",
    retrieveMessages: "/retrieve",
    updateMessages: "/update_unread",
  },
  trackers: {
    base: "/trackers",
    lessons: "/unlocked",
    unlock: "/unlock",
  },
  update: {
    base: "/update",
    profilePic: "/avatar",
    settings: "/settings",
    password: "/password",
    contract: "/contract",
    deactivate: "/deactivate",
    teacherAction: "/teacher",
  },
};
