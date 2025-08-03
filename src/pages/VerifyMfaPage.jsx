// src/pages/VerifyMfaPage.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function VerifyMfaPage() {
  const [mfaCode, setMfaCode] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleVerify = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const mfaToken = localStorage.getItem("mfaToken");
      const response = await axios.post("https://voting-app-g3i0.onrender.com/api/v1/auth/verifyMfa", {
        mfaToken,
        mfaCode,
      });

      localStorage.setItem("token", response.data.token);
      navigate("/dashboard"); // Or wherever you want to redirect after login
    } catch (err) {
      setError(err.response?.data?.message || "MFA verification failed");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-tr from-blue-500 to-purple-600 flex items-center justify-center">
      <div className="bg-white p-8 rounded-xl shadow-md w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6 text-center text-gray-700">MFA Verification</h2>
        {error && <p className="text-red-600 text-sm mb-4">{error}</p>}
        <form onSubmit={handleVerify}>
          <div className="mb-6">
            <label className="block text-gray-600 mb-2">Enter MFA Code</label>
            <input
                type="text"
                name="mfaCode"
                required
                pattern="[A-Za-z0-9]{6}"
                title="Enter 6 alphanumeric characters"
                value={mfaCode}
                onChange={(e) => setMfaCode(e.target.value)}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              />

          </div>

          <button
            type="submit"
            className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-2 px-4 rounded-lg transition"
          >
            Verify
          </button>
        </form>
      </div>
    </div>
  );
}
