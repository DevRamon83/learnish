import bundle from "shared/index.js";
import handleErrorResponse from "../../helpers/handleErrorResponse.js";
const { langs } = bundle;

const exerciseCheck = (req, res, next) => {
  const { level, lesson, lang } = req.query;
  const context = req.context;
  const map = langs[lang]?.lessons?.englishLessons;

  if (!map) return handleErrorResponse(res, req, "invalidMap", 400, true, true);

  let isValid = true;
  let keyArray = [];

  if (!level) {
    isValid = map.has(lesson);
    keyArray.push(lesson);
  } else {
    const lessons = [...map.entries()]
      .filter(([, value]) => value.level === level)
      .map(([key]) => key);
    keyArray = lessons;
  }

  if (!isValid || keyArray.length === 0)
    return handleErrorResponse(res, req, "invalidLesson", 400, true, true);

  context.exercises = keyArray;

  next();
};

export default exerciseCheck;
