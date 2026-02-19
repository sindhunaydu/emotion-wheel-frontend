import axios from "axios";

const API_URL = "https://api-uko1.onrender.com";

export const fetchEmotions = async () => {
  const response = await axios.get(`${API_URL}/api/emotions`);
  return response.data;
};