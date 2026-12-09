import bundle from "shared";
import handleErrorResponse from "../../helpers/handleErrorResponse.js";
import vocabularyModel from "../../models/vocabulary.js";
const { phonetic, constants } = bundle;

export const dictionary = async (req, res) => {
  const log = true;
  const { userLang } = req.query;

  if (!constants.langsArray.includes(userLang)) {
    const errorMsg = "invalidLang";
    return handleErrorResponse(res, req, errorMsg, 400, log);
  }

  try {
    const data = phonetic[userLang];
    const lessons = Object.keys(data);
    const words = lessons.flatMap((lesson) => data[lesson].words);

    const results = await vocabularyModel
      .find({
        word: { $in: words },
      })
      .select("word phrase phonetics translations metadata")
      .lean();

    return res.status(200).json(results);
  } catch (err) {
    console.error("Error in dictionary:", err);
    return handleErrorResponse(res, req, err.message, 500, log);
  }
};
