import { API_URLS } from "../../constants/apiUrls";
import { fetchData } from "../fetchData";

export const fetchExercise = async (lesson, lang) => {
  const { base, dashboard } = API_URLS;
  const apiUrl = base + dashboard.base + dashboard.exercises;

  // CEFR levels are 2-char strings by standard, while lesson slugs are always longer
  // of just 2 chars
  const param = lesson.length === 2 ? "level" : "lesson";

  // Exercises only reference a lesson,
  // so we only pass 'level' when fetching all lessons for that level
  const endpoint = `${apiUrl}?${param}=${lesson}&lang=${lang}`;

  const method = "GET";
  const credentials = "include";
  const myData = null;
  const response = await fetchData(endpoint, method, credentials, myData);

  return response;
};

export default fetchExercise;
