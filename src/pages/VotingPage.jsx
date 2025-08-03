import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

export default function VotingPage() {
  const { token } = useParams();
  const [candidates, setCandidates] = useState([]);
  const [electionName, setElectionName] = useState("");
  const [selectedCandidate, setSelectedCandidate] = useState(null);
  const [message, setMessage] = useState("");
  const [hasVoted, setHasVoted] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchElection = async () => {
      try {
        const res = await axios.get(`http://localhost:3005/api/v1/votes/${token}`);
        const { election, candidates, hasVoted } = res.data.data;

        setCandidates(candidates);
        setElectionName(election.title);
        setHasVoted(hasVoted);
      } catch (err) {
        setMessage("Invalid or expired voting link.");
      }
    };

    fetchElection();
  }, [token]);

  const handleVote = async () => {
    if (!selectedCandidate) {
      setMessage("Please select a candidate.");
      return;
    }

    try {
      const res = await axios.post(`http://localhost:3005/api/v1/votes/${token}/cast`, {
        candidateId: selectedCandidate,
      });

      if (res.data.success) {
        setMessage("✅ Vote cast successfully!");
        setHasVoted(true);
        setTimeout(() => navigate("/thank-you"), 2000);
      } else {
        setMessage("Failed to submit vote.");
      }
    } catch (err) {
      setMessage(err.response?.data?.message || "An error occurred.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="bg-white shadow-md rounded p-6 max-w-xl w-full">
        <h2 className="text-2xl font-bold mb-4 text-center">{electionName || "Election"}</h2>

        {message && <p className="text-center text-red-500 mb-4">{message}</p>}

        {hasVoted ? (
          <p className="text-green-600 text-center font-semibold">You have already voted.</p>
        ) : (
          <>
            <ul className="space-y-2 mb-4">
              {candidates.map((c) => (
                <li key={c._id} className="flex items-center space-x-2">
                  <input
                    type="radio"
                    id={c._id}
                    name="candidate"
                    value={c._id}
                    checked={selectedCandidate === c._id}
                    onChange={(e) => setSelectedCandidate(e.target.value)}
                  />
                  <label htmlFor={c._id} className="text-gray-700">
                    {c.name} — {c.party}
                  </label>
                </li>
              ))}
            </ul>

            <button
              onClick={handleVote}
              className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
            >
              Cast Vote
            </button>
          </>
        )}
      </div>
    </div>
  );
}
