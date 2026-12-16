import { API_URLS } from "../../constants/apiUrls";
import { fetchData } from "../fetchData";

const fetchPing = async (signal) => {
  const { base, ping } = API_URLS;
  const apiUrl = base + ping;

  const method = "GET";
  const credentials = "omit";
  const myData = null;
  const response = await fetchData(apiUrl, method, credentials, myData, {
    signal,
  });

  return response;
};

export default fetchPing;
