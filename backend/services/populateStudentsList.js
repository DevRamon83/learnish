import { Student, Teacher } from "../models/user.js";

export const studentsFinder = async (
  configData,
  teacher,
  classroom,
  isATeacher,
) => {
  let exit = false;

  if (!isATeacher) {
    exit = !teacher || !classroom || classroom.length === 0;
  }

  if (exit) return { error: false };

  try {
    let students;

    if (isATeacher) {
      students = await Student.find({ _id: { $in: teacher.students } })
        .select("username _id profilePic -userType classroom")
        .lean();
    } else {
      const teacherDoc = await Teacher.findById(teacher.id)
        .select("students")
        .populate({
          path: "students",
          match: {
            classroom: classroom,
            username: { $ne: configData.username },
          },
          select: "username _id profilePic -userType classroom",
        })
        .lean();

      students = teacherDoc?.students ?? [];
    }

    configData.studentsList = students;
    return { error: false };
  } catch (err) {
    return { error: true };
  }
};
