import React, { useState, useContext } from "react";
import { toast } from "react-toastify";
import { sendOtp, verifyOtp } from "../api/auth.service";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

function LoginPage() {
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const auth = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return toast.error("Please enter your email");
    console.log("email is:- ", email);
    
    try {
      setLoading(true);
      const response = await sendOtp(email);
      console.log("respomse:- ", response);
      
      toast.success(response?.message || "OTP sent successfully!");
      setOtpSent(true);
    } catch (error: any) {
      toast.error(error?.response?.data?.message || "User not found");
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!otp) return toast.error("Please enter OTP");
  
    try {
      setLoading(true);
      const response = await verifyOtp(email, otp);
      if (response.success && response.token) {
        localStorage.setItem("token", response.token);
        auth?.login(response.token);
        toast.success("Login successful!");
        navigate("/dashboard");
      } else {
        toast.error(response.message || "OTP verification failed");
      }
    } catch (error:any) {
      toast.error(error?.response?.data?.message || "OTP verification failed");
    } finally {
      setLoading(false);
    }
  };
  

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
      <form
        onSubmit={otpSent ? handleVerifyOtp : handleSendOtp}
        className="bg-white dark:bg-gray-800 shadow-lg rounded-2xl p-6 w-full max-w-sm"
      >
        <h1 className="text-2xl font-semibold text-center mb-4 dark:text-white">
          {otpSent ? "Enter OTP" : "Login"}
        </h1>

        {!otpSent && (
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-2 border rounded-lg mb-4 outline-none dark:bg-gray-700 dark:text-white"
          />
        )}

        {otpSent && (
          <input
            type="text"
            placeholder="Enter OTP"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            className="w-full p-2 border rounded-lg mb-4 outline-none dark:bg-gray-700 dark:text-white"
          />
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition disabled:opacity-50"
        >
          {loading ? (otpSent ? "Verifying..." : "Sending...") : otpSent ? "Verify OTP" : "Send OTP"}
        </button>
      </form>
    </div>
  );
}

export default LoginPage;
