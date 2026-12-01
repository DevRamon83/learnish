import handleErrorResponse from "../../helpers/handleErrorResponse.js";
import exerciseModel from "../../models/exercises.js";

const exercises = async (req, res) => {
  const log = false;
  try {
    const exercises = req.context.exercises;

    const exerciseList = await exerciseModel.aggregate([
      { $match: { lessonKey: { $in: exercises } } },
      { $sample: { size: 100 } },
    ]);

    return res.status(200).json(exerciseList);
  } catch (err) {
    console.error("Error in exercises:", err);
    return handleErrorResponse(res, req, err.message, 500, log);
  }
};

export default exercises;
