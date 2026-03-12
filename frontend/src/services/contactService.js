import API from "../api";

export const sendContactMessage = async (formData) => {
  // Using the central API utility to make the POST request
  // 'API.post' automatically strings the formData, adds headers, and evaluates exceptions
  const response = await API.post("/contact", formData);
  return response;
};