import { useEffect, useState } from "react";
import api from "../services/api";
import Layout from "../components/Layout";

export default function Elections() {
  const [elections, setElections] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedElection, setSelectedElection] = useState(null);
  const [results, setResults] = useState(null);
  const [loadingResults, setLoadingResults] = useState(false);

  useEffect(() => {
    const fetchElections = async () => {
      try {
        const res = await api.get("/elections");
        setElections(res.data.data);
      } catch (err) {
        console.error("Error fetching elections:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchElections();
  }, []);

  const viewResults = async (electionId) => {
    setLoadingResults(true);
    try {
      const res = await api.get(`/elections/${electionId}/results`);
      setResults(res.data.data);
      setSelectedElection(electionId);
    } catch (err) {
      console.error("Error fetching results:", err);
    } finally {
      setLoadingResults(false);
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
      <div className="max-w-5xl mx-auto p-6">
        <h1 className="text-3xl font-bold mb-6 text-indigo-700">Elections</h1>

        {/* Results Modal */}
        {results && (
          <div className="mb-8 bg-white p-6 rounded-xl shadow border-2 border-indigo-200">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-indigo-700">{results.election.title} - Results</h2>
              <button
                onClick={() => { setResults(null); setSelectedElection(null); }}
                className="text-gray-500 hover:text-gray-700"
              >
                ✕ Close
              </button>
            </div>
            <p className="text-sm text-gray-500 mb-4">Total Votes: {results.totalVotes}</p>
            <div className="space-y-3">
              {results.results.map((r, idx) => (
                <div key={idx} className="border rounded-lg p-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="font-medium">{r.name}</span>
                      {r.party && <span className="text-sm text-gray-500 ml-2">({r.party})</span>}
                    </div>
                    <div className="text-right">
                      <span className="font-bold text-indigo-600">{r.votes} votes</span>
                      <span className="text-sm text-gray-500 ml-2">({r.percentage}%)</span>
                    </div>
                  </div>
                  <div className="mt-2 bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-indigo-600 rounded-full h-2 transition-all"
                      style={{ width: `${r.percentage}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Elections List */}
        {elections.length === 0 ? (
          <p className="text-gray-500 text-center">No elections have been created yet.</p>
        ) : (
          <div className="grid gap-4">
            {elections.map((election) => {
              const now = new Date();
              const isActive = new Date(election.startDate) <= now && now <= new Date(election.endDate);
              const isUpcoming = new Date(election.startDate) > now;
              const isEnded = new Date(election.endDate) < now;

              return (
                <div key={election._id} className="bg-white rounded-xl shadow p-6 hover:shadow-md transition">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-lg font-semibold">{election.title}</h3>
                      <p className="text-gray-600 text-sm mt-1">{election.description}</p>
                      <div className="flex items-center gap-4 mt-2 text-xs text-gray-400">
                        <span>Start: {new Date(election.startDate).toLocaleDateString()}</span>
                        <span>End: {new Date(election.endDate).toLocaleDateString()}</span>
                        <span>{election.candidates?.length || 0} candidates</span>
                      </div>
                      {election.guidelines && (
                        <p className="text-xs text-gray-500 mt-2 italic">{election.guidelines}</p>
                      )}
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        isActive ? "bg-green-100 text-green-700" :
                        isUpcoming ? "bg-yellow-100 text-yellow-700" :
                        "bg-gray-100 text-gray-700"
                      }`}>
                        {isActive ? "Active" : isUpcoming ? "Upcoming" : "Ended"}
                      </span>
                      <button
                        onClick={() => viewResults(election._id)}
                        disabled={loadingResults && selectedElection === election._id}
                        className="text-sm text-indigo-600 hover:text-indigo-800 underline"
                      >
                        View Results
                      </button>
                    </div>
                  </div>

                  {/* Candidates */}
                  {election.candidates && election.candidates.length > 0 && (
                    <div className="mt-4 border-t pt-3">
                      <h4 className="text-sm font-medium text-gray-700 mb-2">Candidates:</h4>
                      <div className="flex flex-wrap gap-2">
                        {election.candidates.map((c) => (
                          <span key={c._id} className="bg-indigo-50 text-indigo-700 px-3 py-1 rounded-full text-xs">
                            {c.name} {c.party && `(${c.party})`}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </Layout>
  );
}
