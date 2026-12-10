import { API_URLS } from "../../constants/apiUrls";
import { fetchData } from "../fetchData";

const fetchStudentsClassroom = async (data) => {
  const { base, dashboard } = API_URLS;
  const apiUrl = base + dashboard.base + dashboard.changeClassroom;

  const method = "PATCH";
  const credentials = "include";
  const response = await fetchData(apiUrl, method, credentials, data);

  return response;
};

export default fetchStudentsClassroom;
