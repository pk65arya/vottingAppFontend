import React, { useEffect, useState, useRef } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

const VerifyEmail = () => {
  const { token } = useParams();
  const [message, setMessage] = useState("Verifying your email...");
  const [success, setSuccess] = useState(null);
  const alreadyCalled = useRef(false); // To prevent multiple API calls

  useEffect(() => {
    const verifyToken = async () => {
      if (alreadyCalled.current) return;
      alreadyCalled.current = true;

      try {
        const response = await axios.get(
          `https://voting-app-g3i0.onrender.com/api/v1/auth/verify/${token}`
        );
        setSuccess(true);
        setMessage(`✅ ${response.data.message}`); 
      } catch (error) {
        console.error("Verification error:", error.response?.data || error.message);
        setSuccess(false);
        const errorMsg = error.response?.data?.message || "❌ Invalid or expired verification link.";
        setMessage(`❌ ${errorMsg}`);
      }
    };

    verifyToken();
  }, [token]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded shadow-md max-w-md text-center">
        <h2 className="text-2xl font-bold mb-4">Email Verification</h2>
        <p className={`text-lg ${success ? "text-green-600" : "text-red-600"}`}>
          {message}
        </p>
      </div>
    </div>
  );
};

export default VerifyEmail;
