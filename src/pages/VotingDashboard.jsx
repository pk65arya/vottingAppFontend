import { useEffect, useState } from "react";
import api from "../services/api";
import Layout from "../components/Layout";

export default function VotingDashboard() {
  const [elections, setElections] = useState([]);
  const [selectedElection, setSelectedElection] = useState(null);
  const [voteMessage, setVoteMessage] = useState("");
  const [myVotes, setMyVotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [castingVote, setCastingVote] = useState(false);
  const [generatingLink, setGeneratingLink] = useState(false);
  const [votingToken, setVotingToken] = useState("");

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [electionRes, voteRes] = await Promise.all([
        api.get("/elections"),
        api.get("/votes/my-votes"),
      ]);
      setElections(electionRes.data.data);
      setMyVotes(voteRes.data.data || []);
    } catch (err) {
      console.error("Error loading dashboard:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateLink = async (electionId) => {
    setGeneratingLink(true);
    setVoteMessage("");

    try {
      const res = await api.post("/votes/generate-link", { electionId });
      setVoteMessage(res.data.data.message + " (Check your email for the voting link)");
    } catch (err) {
      setVoteMessage(err.response?.data?.error || "Error generating link");
    } finally {
      setGeneratingLink(false);
    }
  };

  const handleCastVote = async (candidateId) => {
    if (!votingToken) {
      setVoteMessage("Please enter the voting token from your email");
      return;
    }

    setCastingVote(true);
    try {
      const res = await api.post(`/votes/cast/${votingToken}`, {
        candidateId,
        voterId: "self",
      });
      setVoteMessage("✅ " + res.data.data.message);
      setSelectedElection(null);
      setVotingToken("");
      fetchData();
    } catch (err) {
      setVoteMessage(err.response?.data?.error || "Error casting vote");
    } finally {
      setCastingVote(false);
    }
  };

  const hasVotedInElection = (electionId) => {
    return myVotes.some((v) => v.election?._id === electionId);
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
      <div className="min-h-screen p-6 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-3xl font-bold mb-6 text-center text-indigo-700">🗳️ Voting Dashboard</h1>

          {voteMessage && (
            <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg text-center text-blue-700">
              {voteMessage}
            </div>
          )}

          {/* Cast Vote Section */}
          {selectedElection && (
            <div className="bg-white p-6 rounded-xl shadow mb-8 border-2 border-indigo-200">
              <h2 className="text-xl font-semibold mb-2 text-indigo-700">
                Cast Your Vote: {selectedElection.title}
              </h2>
              <p className="text-gray-600 mb-4">{selectedElection.description}</p>

              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Enter Voting Token (from your email)
                </label>
                <input
                  type="text"
                  value={votingToken}
                  onChange={(e) => setVotingToken(e.target.value)}
                  placeholder="Paste your voting token here"
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-indigo-400 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                {selectedElection.candidates.map((candidate) => (
                  <div key={candidate._id} className="border rounded-lg p-4 hover:border-indigo-400 transition">
                    <h3 className="font-semibold text-lg">{candidate.name}</h3>
                    <p className="text-sm text-gray-500">{candidate.party}</p>
                    {candidate.bio && <p className="text-sm text-gray-600 mt-1">{candidate.bio}</p>}
                    <button
                      onClick={() => handleCastVote(candidate._id)}
                      disabled={castingVote}
                      className="mt-3 bg-green-600 hover:bg-green-700 disabled:bg-green-300 text-white px-4 py-2 rounded-lg text-sm transition"
                    >
                      {castingVote ? "Casting..." : "Vote for " + candidate.name}
                    </button>
                  </div>
                ))}
              </div>

              <button
                onClick={() => { setSelectedElection(null); setVotingToken(""); }}
                className="text-gray-500 hover:text-gray-700 text-sm"
              >
                ← Back to elections
              </button>
            </div>
          )}

          {/* Active Elections */}
          {!selectedElection && (
            <div className="bg-white p-6 rounded-xl shadow mb-8">
              <h2 className="text-xl font-semibold mb-4">Available Elections</h2>
              {elections.length === 0 ? (
                <p className="text-gray-500">No elections available currently.</p>
              ) : (
                <div className="space-y-4">
                  {elections.map((election) => (
                    <div key={election._id} className="border rounded-lg p-4 hover:bg-gray-50 transition">
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="font-semibold text-lg">{election.title}</h3>
                          <p className="text-sm text-gray-600">{election.description}</p>
                          <p className="text-xs text-gray-400 mt-1">
                            {new Date(election.startDate).toLocaleDateString()} - {new Date(election.endDate).toLocaleDateString()}
                            {" | "}
                            {election.candidates?.length || 0} candidates
                          </p>
                        </div>
                        <div className="flex flex-col gap-2">
                          {hasVotedInElection(election._id) ? (
                            <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium">
                              ✓ Voted
                            </span>
                          ) : (
                            <>
                              <button
                                onClick={() => handleGenerateLink(election._id)}
                                disabled={generatingLink}
                                className="bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-300 text-white px-4 py-2 rounded-lg text-sm transition"
                              >
                                {generatingLink ? "..." : "Get Voting Link"}
                              </button>
                              <button
                                onClick={() => setSelectedElection(election)}
                                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm transition"
                              >
                                Cast Vote
                              </button>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Past Votes */}
          <div className="bg-white p-6 rounded-xl shadow">
            <h2 className="text-xl font-semibold mb-4">Your Vote History</h2>
            {myVotes.length === 0 ? (
              <p className="text-gray-500">No votes recorded yet.</p>
            ) : (
              <div className="space-y-3">
                {myVotes.map((v) => (
                  <div key={v._id} className="border p-3 rounded-lg bg-gray-50">
                    <p className="font-medium">{v.election?.title || "Election"}</p>
                    <p className="text-sm text-gray-500">
                      Voted on: {new Date(v.timestamp).toLocaleString()}
                    </p>
                    {v.blockchainTxHash && (
                      <p className="text-xs text-gray-400 mt-1 font-mono">
                        TX: {v.blockchainTxHash.substring(0, 20)}...
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}
