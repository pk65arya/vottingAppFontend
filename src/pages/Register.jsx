import { useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

export default function Register() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");
    setLoading(true);

    try {
      await api.post("/auth/register", form);
      setMessage("Registration successful! Please check your email to verify your account.");
    } catch (err) {
      setError(err.response?.data?.error || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-500 via-purple-600 to-pink-500 p-4">
      <form
        onSubmit={handleSubmit}
        className="backdrop-blur-xl bg-white/20 shadow-2xl border border-white/30 rounded-xl px-8 py-10 w-full max-w-md text-white"
      >
        <h2 className="text-3xl font-bold mb-6 text-center drop-shadow-md">Register</h2>

        {message && (
          <div className="mb-4 text-center text-sm text-green-200 font-medium bg-green-900/30 p-2 rounded">
            {message}
          </div>
        )}
        {error && (
          <div className="mb-4 text-center text-sm text-red-200 font-medium bg-red-900/30 p-2 rounded">
            {error}
          </div>
        )}

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          className="w-full mb-4 p-3 rounded-lg bg-white/20 border border-white/30 placeholder-white/70 text-white focus:outline-none focus:ring-2 focus:ring-white"
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Password (min 6 characters)"
          value={form.password}
          onChange={handleChange}
          className="w-full mb-6 p-3 rounded-lg bg-white/20 border border-white/30 placeholder-white/70 text-white focus:outline-none focus:ring-2 focus:ring-white"
          required
          minLength={6}
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-white/30 hover:bg-white/50 disabled:bg-white/10 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-200"
        >
          {loading ? "Creating Account..." : "Create Account"}
        </button>

        <p className="mt-4 text-sm text-center text-white/80">
          Already have an account?{" "}
          <Link to="/login" className="underline hover:text-white font-semibold">
            Login
          </Link>
        </p>
      </form>
    </div>
  );
}
