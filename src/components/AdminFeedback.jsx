import { useState, useEffect } from "react";
import api from "../services/api";

export default function AdminFeedback() {
  const [feedbacks, setFeedbacks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFeedback();
  }, []);

  const fetchFeedback = async () => {
    try {
      const res = await api.get("/feedback");
      setFeedbacks(res.data.data);
    } catch (err) {
      console.error("Error fetching feedback:", err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="text-center py-8"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600 mx-auto"></div></div>;
  }

  return (
    <div>
      <h3 className="text-lg font-semibold mb-4">User Feedback</h3>

      {feedbacks.length === 0 ? (
        <p className="text-gray-500">No feedback received yet.</p>
      ) : (
        <div className="space-y-3">
          {feedbacks.map((fb) => (
            <div key={fb._id} className="bg-white border rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span className="text-yellow-400">
                    {"★".repeat(fb.rating || 0)}{"☆".repeat(5 - (fb.rating || 0))}
                  </span>
                  <span className="text-sm text-gray-500">
                    {fb.user?.email || "Anonymous"}
                  </span>
                </div>
                <span className="text-xs text-gray-400">
                  {new Date(fb.createdAt).toLocaleDateString()}
                </span>
              </div>
              <p className="text-gray-700">{fb.message}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
