import { useEffect, useState, useRef } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../services/api";

export default function VerifyEmail() {
  const { token } = useParams();
  const [message, setMessage] = useState("Verifying your email...");
  const [success, setSuccess] = useState(null);
  const alreadyCalled = useRef(false);

  useEffect(() => {
    const verifyToken = async () => {
      if (alreadyCalled.current) return;
      alreadyCalled.current = true;

      try {
        const response = await api.get(`/auth/verify/${token}`);
        setSuccess(true);
        setMessage(response.data.message || "Email verified successfully!");
      } catch (error) {
        setSuccess(false);
        setMessage(error.response?.data?.error || "Invalid or expired verification link.");
      }
    };

    verifyToken();
  }, [token]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="bg-white p-8 rounded-xl shadow-md max-w-md w-full text-center">
        <h2 className="text-2xl font-bold mb-4">Email Verification</h2>
        <p className={`text-lg mb-6 ${success ? "text-green-600" : success === false ? "text-red-600" : "text-gray-600"}`}>
          {success ? "✅ " : success === false ? "❌ " : "⏳ "}
          {message}
        </p>
        {success && (
          <Link
            to="/login"
            className="inline-block bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition"
          >
            Go to Login
          </Link>
        )}
      </div>
    </div>
  );
}
