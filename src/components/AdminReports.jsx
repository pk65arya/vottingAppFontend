import { useState, useEffect } from "react";
import api from "../services/api";

export default function AdminReports() {
  const [votingReport, setVotingReport] = useState(null);
  const [auditLogs, setAuditLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeReport, setActiveReport] = useState("voting");

  useEffect(() => {
    fetchReports();
  }, []);

  const fetchReports = async () => {
    try {
      const [votingRes, auditRes] = await Promise.all([
        api.get("/reports/voting"),
        api.get("/reports/audit"),
      ]);
      setVotingReport(votingRes.data.data);
      setAuditLogs(auditRes.data.data);
    } catch (err) {
      console.error("Error fetching reports:", err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="text-center py-8"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600 mx-auto"></div></div>;
  }

  return (
    <div>
      <div className="flex gap-4 mb-6">
        <button
          onClick={() => setActiveReport("voting")}
          className={`px-4 py-2 rounded-lg text-sm font-medium ${
            activeReport === "voting" ? "bg-indigo-100 text-indigo-700" : "bg-gray-100 text-gray-600"
          }`}
        >
          Voting Stats
        </button>
        <button
          onClick={() => setActiveReport("audit")}
          className={`px-4 py-2 rounded-lg text-sm font-medium ${
            activeReport === "audit" ? "bg-indigo-100 text-indigo-700" : "bg-gray-100 text-gray-600"
          }`}
        >
          Audit Trail
        </button>
      </div>

      {activeReport === "voting" && (
        <div>
          <h3 className="text-lg font-semibold mb-4">Voting Statistics</h3>
          {!votingReport || votingReport.length === 0 ? (
            <p className="text-gray-500">No voting data available.</p>
          ) : (
            <div className="space-y-6">
              {votingReport.map((election) => (
                <div key={election.electionId} className="bg-white border rounded-xl p-5">
                  <h4 className="font-semibold text-lg">{election.title}</h4>
                  <p className="text-sm text-gray-500 mb-3">Total Votes: {election.totalVotes}</p>
                  <div className="space-y-2">
                    {election.candidates.map((c, idx) => (
                      <div key={idx} className="flex items-center gap-3">
                        <span className="w-32 text-sm truncate">{c.name}</span>
                        <div className="flex-1 bg-gray-200 rounded-full h-4">
                          <div
                            className="bg-indigo-600 rounded-full h-4 transition-all"
                            style={{ width: `${c.percentage}%` }}
                          ></div>
                        </div>
                        <span className="text-sm w-24 text-right">{c.votes} ({c.percentage}%)</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {activeReport === "audit" && (
        <div>
          <h3 className="text-lg font-semibold mb-4">Audit Trail</h3>
          {auditLogs.length === 0 ? (
            <p className="text-gray-500">No audit logs available.</p>
          ) : (
            <div className="bg-white border rounded-xl overflow-hidden">
              <table className="w-full text-sm">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="text-left p-3">Action</th>
                    <th className="text-left p-3">User</th>
                    <th className="text-left p-3">IP</th>
                    <th className="text-left p-3">Time</th>
                  </tr>
                </thead>
                <tbody>
                  {auditLogs.map((log) => (
                    <tr key={log._id} className="border-t">
                      <td className="p-3">{log.action}</td>
                      <td className="p-3">{log.user?.email || "N/A"}</td>
                      <td className="p-3 font-mono text-xs">{log.ipAddress || "N/A"}</td>
                      <td className="p-3 text-gray-500">
                        {new Date(log.timestamp).toLocaleString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
