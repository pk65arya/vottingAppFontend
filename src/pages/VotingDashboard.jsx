import { useEffect, useState } from "react";
import axios from "axios";

export default function VotingDashboard() {
  const [elections, setElections] = useState([]);
  const [selectedElection, setSelectedElection] = useState("");
  const [voteMessage, setVoteMessage] = useState("");
  const [voteLink, setVoteLink] = useState("");
  const [myVotes, setMyVotes] = useState([]);

  useEffect(() => {
    // Fetch elections and past votes on mount
    const fetchData = async () => {
      try {
        const [electionRes, voteRes] = await Promise.all([
          axios.get("https://voting-app-g3i0.onrender.com/api/v1/elections"),
          // axios.get("https://voting-app-g3i0.onrender.com/api/v1/votes/my-votes", { withCredentials: true }),
        ]);

        setElections(electionRes.data.data);
        // setMyVotes(voteRes.data.data);
      } catch (err) {
        console.error("Error loading dashboard:", err);
      }
    };

    fetchData();
  }, []);

  const handleGenerateLink = async () => {
    if (!selectedElection) return setVoteMessage("Please select an election.");

    try {
      const res = await axios.post(
        "https://voting-app-g3i0.onrender.com/api/v1/votes/generate-link",
        { electionId: selectedElection },
        { withCredentials: true }
      );
      setVoteMessage(res.data.data.message);
      // Link expires in 2 min — frontend link format
      setVoteLink(`/vote-temp/${selectedElection}`);
    } catch (err) {
      setVoteMessage(err.response?.data?.message || "Error generating link");
    }
  };

  return (
    <div className="min-h-screen p-6 bg-gray-50">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-6 text-center">🗳 Voting Dashboard</h1>

        {/* Voting Link Generator */}
        <div className="bg-white p-6 rounded-xl shadow mb-8">
          <h2 className="text-xl font-semibold mb-4">Generate Voting Link</h2>
          <div className="flex items-center space-x-4">
            <select
              className="border rounded p-2 w-full"
              value={selectedElection}
              onChange={(e) => setSelectedElection(e.target.value)}
            >
              <option value="">-- Select Election --</option>
              {elections.map((e) => (
                <option key={e._id} value={e._id}>
                  {e.title}
                </option>
              ))}
            </select>
            <button
              onClick={handleGenerateLink}
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
            >
              Generate
            </button>
          </div>

          {voteMessage && (
            <p className="mt-4 text-blue-600 font-medium">{voteMessage}</p>
          )}

          {voteLink && (
            <div className="mt-2">
              <p className="text-green-700">Voting Link (expires in 2 min):</p>
              <a
                href={voteLink}
                className="text-blue-700 underline"
                target="_blank"
                rel="noreferrer"
              >
                {window.location.origin + voteLink}
              </a>
            </div>
          )}
        </div>

        {/* Past Votes */}
        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-xl font-semibold mb-4">Your Past Votes</h2>
          {myVotes.length === 0 ? (
            <p className="text-gray-500">No votes recorded yet.</p>
          ) : (
            <ul className="space-y-3">
              {myVotes.map((v) => (
                <li key={v._id} className="border p-3 rounded bg-gray-50">
                  <p className="font-medium">{v.election.title}</p>
                  <p className="text-sm text-gray-500">
                    Voted on: {new Date(v.timestamp).toLocaleString()}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
