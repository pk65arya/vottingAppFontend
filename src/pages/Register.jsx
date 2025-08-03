import { useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [message, setMessage] = useState('');

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setMessage('');

    try {
      const res = await axios.post('https://voting-app-g3i0.onrender.com/api/v1/auth/register', form);
      setMessage('Registration successful! Please verify your email.');
    } catch (err) {
      setMessage(err.response?.data?.msg || 'Registration failed');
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
          <div className="mb-4 text-center text-sm text-yellow-300 font-medium">
            {message}
          </div>
        )}

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          className="w-full mb-4 p-3 rounded-lg bg-white/20 border border-white/30 placeholder-white text-white focus:outline-none focus:ring-2 focus:ring-white"
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          className="w-full mb-6 p-3 rounded-lg bg-white/20 border border-white/30 placeholder-white text-white focus:outline-none focus:ring-2 focus:ring-white"
          required
        />

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <button
            type="submit"
            className="w-full sm:w-auto bg-white/30 hover:bg-white/50 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-200"
          >
            Create Account
          </button>

          <p className="text-sm text-center sm:text-right text-white/80">
            Already have an account?{' '}
            <Link to="/login" className="underline hover:text-white font-semibold">
              Login
            </Link>
          </p>
        </div>
      </form>
    </div>
  );
}

export default Register;
