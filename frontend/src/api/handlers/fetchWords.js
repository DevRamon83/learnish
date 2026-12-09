import { API_URLS } from "../../constants/apiUrls";
import { fetchData } from "../fetchData";

export const fetchWords = async (lang, signal) => {
  const { base, dashboard } = API_URLS;
  const apiUrl = base + dashboard.base + dashboard.words;

  const endpoint = `${apiUrl}?userLang=${lang}`;

  const method = "GET";
  const credentials = "include";
  const myData = null;
  const response = await fetchData(endpoint, method, credentials, myData, {
    signal,
  });

  return response;
};

export default fetchWords;
