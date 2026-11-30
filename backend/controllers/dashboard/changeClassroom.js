import handleErrorResponse from "../../helpers/handleErrorResponse.js";
import { Student, userModel } from "../../models/user.js";

const changeClassroom = async (req, res) => {
  const { payload, currentClassroom } = req.body;
  const classroomArray = currentClassroom.split("-");
  const color = classroomArray[0];
  const animal = classroomArray[1];
  const teacherID = req.context.tokens.payload.id;

  try {
    const teacher = await userModel.findById(teacherID);

    const studentsList = teacher.students;

    const ids = Object.keys(payload);
    const notYourStudent = ids.filter((id) => !studentsList.includes(id));

    if (notYourStudent.length > 0) {
      const errorMsg = "notYourStudent";
      return handleErrorResponse(res, req, errorMsg, 400, false);
    }

    const myClassroom = teacher.classrooms[animal];

    if (!myClassroom || !myClassroom.includes(color)) {
      // banna, è un attacco
      return handleErrorResponse(res, req, errorMsg, 400, false);
    }

    const add = [];
    const remove = [];

    for (const id in payload) {
      if (payload[id]) {
        add.push(id);
      } else {
        remove.push(id);
      }
    }

    const operations = [];

    if (add.length > 0) {
      operations.push({
        updateMany: {
          filter: { _id: { $in: add } },
          update: { $set: { classroom: classroomArray } },
        },
      });
    }

    if (remove.length > 0) {
      operations.push({
        updateMany: {
          filter: { _id: { $in: remove } },
          update: { $unset: { classroom: "" } },
        },
      });
    }

    if (operations.length > 0) {
      await Student.bulkWrite(operations);
    }

    res.status(200).json({ error: false, message: "success" });
  } catch (err) {
    console.error("Error in flashcards:", err);
    return handleErrorResponse(res, req, err.message, 500, false);
  }
};

export default changeClassroom;
