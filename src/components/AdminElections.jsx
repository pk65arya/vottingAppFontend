import { useState, useEffect } from "react";
import api from "../services/api";

export default function AdminElections() {
  const [elections, setElections] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    title: "",
    description: "",
    startDate: "",
    endDate: "",
    guidelines: "",
    candidates: [{ name: "", party: "", bio: "" }],
  });

  useEffect(() => {
    fetchElections();
  }, []);

  const fetchElections = async () => {
    try {
      const res = await api.get("/elections");
      setElections(res.data.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddCandidate = () => {
    setForm({
      ...form,
      candidates: [...form.candidates, { name: "", party: "", bio: "" }],
    });
  };

  const handleRemoveCandidate = (index) => {
    const updated = form.candidates.filter((_, i) => i !== index);
    setForm({ ...form, candidates: updated });
  };

  const handleCandidateChange = (index, field, value) => {
    const updated = [...form.candidates];
    updated[index][field] = value;
    setForm({ ...form, candidates: updated });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSaving(true);

    try {
      await api.post("/elections", form);
      setShowForm(false);
      setForm({
        title: "",
        description: "",
        startDate: "",
        endDate: "",
        guidelines: "",
        candidates: [{ name: "", party: "", bio: "" }],
      });
      fetchElections();
    } catch (err) {
      setError(err.response?.data?.error || "Failed to create election");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this election?")) return;
    try {
      await api.delete(`/elections/${id}`);
      fetchElections();
    } catch (err) {
      alert(err.response?.data?.error || "Failed to delete election");
    }
  };

  if (loading) {
    return <div className="text-center py-8"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600 mx-auto"></div></div>;
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold">Manage Elections</h2>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm transition"
        >
          {showForm ? "Cancel" : "+ New Election"}
        </button>
      </div>

      {/* Create Form */}
      {showForm && (
        <form onSubmit={handleSubmit} className="bg-gray-50 p-6 rounded-xl mb-6 border">
          {error && <p className="text-red-600 text-sm mb-3">{error}</p>}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <input
              placeholder="Election Title"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              required
              className="p-2 border rounded-lg"
            />
            <input
              placeholder="Description"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              required
              className="p-2 border rounded-lg"
            />
            <input
              type="datetime-local"
              value={form.startDate}
              onChange={(e) => setForm({ ...form, startDate: e.target.value })}
              required
              className="p-2 border rounded-lg"
            />
            <input
              type="datetime-local"
              value={form.endDate}
              onChange={(e) => setForm({ ...form, endDate: e.target.value })}
              required
              className="p-2 border rounded-lg"
            />
          </div>
          <textarea
            placeholder="Election Guidelines"
            value={form.guidelines}
            onChange={(e) => setForm({ ...form, guidelines: e.target.value })}
            required
            className="w-full p-2 border rounded-lg mb-4"
            rows={2}
          />

          <h4 className="font-medium text-sm text-gray-700 mb-2">Candidates</h4>
          {form.candidates.map((candidate, index) => (
            <div key={index} className="flex gap-2 mb-2 items-center">
              <input
                placeholder="Name"
                value={candidate.name}
                onChange={(e) => handleCandidateChange(index, "name", e.target.value)}
                required
                className="p-2 border rounded-lg flex-1"
              />
              <input
                placeholder="Party"
                value={candidate.party}
                onChange={(e) => handleCandidateChange(index, "party", e.target.value)}
                className="p-2 border rounded-lg flex-1"
              />
              <input
                placeholder="Bio"
                value={candidate.bio}
                onChange={(e) => handleCandidateChange(index, "bio", e.target.value)}
                className="p-2 border rounded-lg flex-1"
              />
              {form.candidates.length > 1 && (
                <button
                  type="button"
                  onClick={() => handleRemoveCandidate(index)}
                  className="text-red-500 hover:text-red-700 px-2"
                >
                  ✕
                </button>
              )}
            </div>
          ))}
          <button
            type="button"
            onClick={handleAddCandidate}
            className="text-sm text-indigo-600 hover:text-indigo-800 mb-4"
          >
            + Add Candidate
          </button>

          <div>
            <button
              type="submit"
              disabled={saving}
              className="bg-green-600 hover:bg-green-700 disabled:bg-green-300 text-white px-6 py-2 rounded-lg transition"
            >
              {saving ? "Creating..." : "Create Election"}
            </button>
          </div>
        </form>
      )}

      {/* Elections List */}
      <div className="space-y-3">
        {elections.map((election) => (
          <div key={election._id} className="bg-white border rounded-lg p-4 flex items-center justify-between">
            <div>
              <h3 className="font-medium">{election.title}</h3>
              <p className="text-sm text-gray-500">
                {new Date(election.startDate).toLocaleDateString()} - {new Date(election.endDate).toLocaleDateString()}
                {" | "}
                {election.candidates?.length || 0} candidates
              </p>
            </div>
            <button
              onClick={() => handleDelete(election._id)}
              className="text-red-500 hover:text-red-700 text-sm"
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
