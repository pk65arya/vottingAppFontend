import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import Layout from "../components/Layout";

export default function ProfileDashboard() {
  const [form, setForm] = useState({
    name: "",
    address: "",
    dob: "",
    voterId: "",
    faceData: "",
    idDocument: "",
  });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await api.get("/profile");
        if (res.data && res.data.data) {
          const profile = res.data.data;
          setForm({
            name: profile.name || "",
            address: profile.address || "",
            dob: profile.dob ? profile.dob.substring(0, 10) : "",
            voterId: profile.voterId || "",
            faceData: profile.faceData || "",
            idDocument: profile.idDocument || "",
          });
          setIsEditing(true);
        }
      } catch {
        setIsEditing(false);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    try {
      if (isEditing) {
        await api.put("/profile", form);
        setMessage("Profile updated successfully!");
      } else {
        await api.post("/profile", form);
        setMessage("Profile created successfully!");
        setIsEditing(true);
      }
      setTimeout(() => navigate("/dashboard/vote"), 1500);
    } catch (err) {
      setError(err.response?.data?.error || "Failed to save profile");
    }
  };

  if (loading) {
    return (
      <Layout>
        <div className="min-h-screen flex items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-br from-indigo-200 via-white to-indigo-100 flex items-center justify-center px-4 py-8">
        <form
          onSubmit={handleSubmit}
          className="bg-white shadow-xl rounded-2xl p-10 w-full max-w-2xl"
        >
          <h2 className="text-3xl font-bold mb-6 text-center text-indigo-700">
            {isEditing ? "Edit Profile" : "Create Profile"}
          </h2>

          {message && <p className="text-center text-green-600 mb-4 bg-green-50 p-2 rounded">{message}</p>}
          {error && <p className="text-center text-red-600 mb-4 bg-red-50 p-2 rounded">{error}</p>}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Full Name"
                required
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-400 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Date of Birth</label>
              <input
                name="dob"
                value={form.dob}
                onChange={handleChange}
                type="date"
                required
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-400 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
              <input
                name="address"
                value={form.address}
                onChange={handleChange}
                placeholder="Address"
                required
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-400 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Voter ID</label>
              <input
                name="voterId"
                value={form.voterId}
                onChange={handleChange}
                placeholder="Voter ID"
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-400 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Face Data (URL)</label>
              <input
                name="faceData"
                value={form.faceData}
                onChange={handleChange}
                placeholder="Face Data (base64 or URL)"
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-400 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">ID Document URL</label>
              <input
                name="idDocument"
                value={form.idDocument}
                onChange={handleChange}
                placeholder="ID Document URL"
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-400 focus:outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            className="mt-6 w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-xl transition duration-200"
          >
            {isEditing ? "Update Profile" : "Create Profile"}
          </button>
        </form>
      </div>
    </Layout>
  );
}
