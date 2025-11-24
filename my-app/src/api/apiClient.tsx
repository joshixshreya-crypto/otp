import axios from "axios";

const apiClient = axios.create({
  baseURL: "http://localhost:8000",
});

interface userCredentials {
  username: string;
  email: string;
  password: string;
}
interface otpPayload{
  userid: string | null;
  otpValue: number;
}

export const postCredentials = (payload: userCredentials) => {
  return apiClient.post("/add-creds", payload);
};

export const getCredentials = () => {
  return apiClient.get("/get-creds");
};

export const verifyOtp = (payload: otpPayload) => {
  return apiClient.post("/verify-otp" , payload);
};
