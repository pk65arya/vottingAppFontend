import { Link } from "react-router-dom";

export default function Landing() {
  return (
    <div className="min-h-screen bg-gradient-to-r from-purple-700 via-indigo-600 to-blue-600 text-white">
      {/* Hero Section */}
      <div className="flex flex-col items-center justify-center min-h-screen px-4">
        <div className="max-w-3xl text-center">
          <h1 className="text-5xl font-extrabold mb-6">
            Welcome to SecureVote 🗳️
          </h1>
          <p className="text-lg mb-8 text-white/90">
            A secure and transparent online voting system where every vote counts.
            Authenticate with MFA. Vote securely. Verify on blockchain.
          </p>

          <div className="flex justify-center gap-6 mb-12">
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

          {/* Features */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
              <div className="text-3xl mb-3">🔐</div>
              <h3 className="font-semibold text-lg mb-2">MFA Authentication</h3>
              <p className="text-sm text-white/80">
                Two-factor authentication via email ensures only verified users can vote.
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
              <div className="text-3xl mb-3">⛓️</div>
              <h3 className="font-semibold text-lg mb-2">Blockchain Verified</h3>
              <p className="text-sm text-white/80">
                Every vote is recorded with a blockchain transaction hash for transparency.
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
              <div className="text-3xl mb-3">🛡️</div>
              <h3 className="font-semibold text-lg mb-2">Secure & Private</h3>
              <p className="text-sm text-white/80">
                Time-limited voting links, rate limiting, and anonymous vote storage.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 text-center text-sm text-white/60">
          Empowering democracy with technology.
        </div>
      </div>
    </div>
  );
}
