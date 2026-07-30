import { useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");
    setLoading(true);

    try {
      await api.post("/auth/forgotPassword", { email });
      setMessage("Password reset email sent! Check your inbox.");
    } catch (err) {
      setError(err.response?.data?.error || "Failed to send reset email.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-pink-500 to-indigo-600 p-4">
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-md rounded-xl p-8 max-w-md w-full"
      >
        <h2 className="text-2xl font-bold mb-4 text-center text-gray-700">Forgot Password</h2>

        {message && <p className="text-sm text-center mb-4 text-green-600 bg-green-50 p-2 rounded">{message}</p>}
        {error && <p className="text-sm text-center mb-4 text-red-600 bg-red-50 p-2 rounded">{error}</p>}

        <input
          type="email"
          className="w-full p-3 border rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-pink-400"
          placeholder="Enter your registered email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-pink-500 text-white py-3 rounded-lg hover:bg-pink-600 disabled:bg-pink-300 transition"
        >
          {loading ? "Sending..." : "Send Reset Link"}
        </button>

        <p className="mt-4 text-sm text-center text-gray-600">
          <Link to="/login" className="text-pink-600 hover:underline">Back to Login</Link>
        </p>
      </form>
    </div>
  );
}
