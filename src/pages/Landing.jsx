import { Link } from 'react-router-dom';

export default function Landing() {
  return (
    <div className="min-h-screen bg-gradient-to-r from-purple-700 via-indigo-600 to-blue-600 text-white flex flex-col items-center justify-center px-4">
      <div className="max-w-3xl text-center">
        <h1 className="text-5xl font-extrabold mb-6">
          Welcome to SecureVote 🗳️
        </h1>
        <p className="text-lg mb-8">
          A secure and transparent online voting system where every vote counts. Authenticate. Vote. Verify.
        </p>

        <div className="flex justify-center gap-6">
          <Link
            to="/register"
            className="bg-white text-indigo-700 px-6 py-3 rounded-xl text-lg font-semibold shadow-md hover:bg-indigo-100 transition"
          >
            Register
          </Link>
          <Link
            to="/login"
            className="border-2 border-white px-6 py-3 rounded-xl text-lg font-semibold hover:bg-white hover:text-indigo-700 transition"
          >
            Login
          </Link>
        </div>
      </div>

      <div className="mt-12 text-center text-sm text-white/80">
        Empowering democracy with technology.
      </div>
    </div>
  );
}
