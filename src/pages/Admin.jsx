import { useState } from "react";
import Layout from "../components/Layout";
import AdminElections from "../components/AdminElections";
import AdminReports from "../components/AdminReports";
import AdminFeedback from "../components/AdminFeedback";

export default function Admin() {
  const [activeTab, setActiveTab] = useState("elections");

  const tabs = [
    { id: "elections", label: "Elections" },
    { id: "reports", label: "Reports" },
    { id: "feedback", label: "Feedback" },
  ];

  return (
    <Layout>
      <div className="max-w-6xl mx-auto p-6">
        <h1 className="text-3xl font-bold mb-6 text-indigo-700">Admin Panel</h1>

        {/* Tab Navigation */}
        <div className="flex border-b mb-6">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 font-medium text-sm transition border-b-2 -mb-px ${
                activeTab === tab.id
                  ? "border-indigo-600 text-indigo-600"
                  : "border-transparent text-gray-500 hover:text-gray-700"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        {activeTab === "elections" && <AdminElections />}
        {activeTab === "reports" && <AdminReports />}
        {activeTab === "feedback" && <AdminFeedback />}
      </div>
    </Layout>
  );
}
