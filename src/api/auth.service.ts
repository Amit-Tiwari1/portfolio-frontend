import api from "./axiosInstance";

// Send OTP
export const sendOtp = async (email: string) => {
  const res = await api.post("/auth/request-otp", { gmail: email });
  return res.data;
};

// Verify OTP
export const verifyOtp = async (email: string, otp: string) => {
  const res = await api.post("/auth/verify-otp", { gmail: email, otp });
  return res.data;
};

export const verifyToken = async () => {
  const res = await api.get("/auth/validate-token");
  return res.data;
};


