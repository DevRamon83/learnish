import createTokenConfigs from "../../helpers/token/createTokenConfigs.js";
import setTokenAndCookie from "../../helpers/token/setTokenAndCookie.js";
import handleErrorResponse from "../../helpers/handleErrorResponse.js";
import { userModel } from "../../models/user.js";
import { studentsFinder } from "../../services/populateStudentsList.js";

const check = async (req, res) => {
  try {
    const { rotate, payload } = req.context.tokens;

    if (rotate) {
      const { accessConfig, refreshConfig } = createTokenConfigs(payload);
      await setTokenAndCookie(res, accessConfig);
      await setTokenAndCookie(res, refreshConfig);
    }

    const user = await userModel.findById(payload.id).lean();

    const isATeacher = user.userType === "teacher";
    const userLang = isATeacher ? user.taughtLang : user.targetLang;

    const response = {
      error: false,
      username: payload.username,
      id: payload.id,
      plan: payload.plan,
      type: payload.type,
      pic: user?.profilePic,
      teacherData: user.teacher ?? null,
      unreadMessages: user.unreadMessages,
      studentsList: null,
      targetLang: userLang ?? "us",
    };

    if (isATeacher) {
      response.classrooms = user.classrooms;
    } else {
      response.classroom = user.classroom;
    }

    const teacher = isATeacher ? user : user.teacher;
    const myClassroom = isATeacher ? null : user.classroom;
    const studentsList = await studentsFinder(
      response,
      teacher,
      myClassroom,
      isATeacher,
    );
    if (studentsList.error)
      return handleErrorResponse(res, req, "generic", 404, log);

    return res.status(200).json(response);
  } catch (err) {
    console.error("Error in check:", err);
    const log = false;
    return handleErrorResponse(res, req, err.message, 500, log);
  }
};

export default check;
