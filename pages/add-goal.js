"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

export default function Dashboard() {
  const [exploratoryGoals, setExploratoryGoals] = useState([]);

  useEffect(() => {
    // 1️⃣ Load goals from localStorage
    const stored = JSON.parse(localStorage.getItem("goals") || "[]");
    setExploratoryGoals(stored);
  }, []);

  return (
    <div className="bg-gray-50 min-h-screen font-sans p-6 md:p-10 space-y-10">
      {/* Exploratory Goals */}
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-bold text-gray-700">Exploratory Career Goals</h2>
          <Link href="/dashboard/add-goal">
            <button className="bg-gradient-to-r from-blue-500 to-purple-500 text-white font-semibold px-4 py-2 rounded-full shadow-lg hover:scale-105 transition-transform">
              + Add New Goal
            </button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {exploratoryGoals.length === 0 && (
            <p className="text-gray-500 col-span-2 text-center">No goals yet. Add a goal to get started!</p>
          )}
          {exploratoryGoals.map((goal) => (
            <div
              key={goal.title + goal.startDate}
              className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl transition-shadow border-l-8"
              style={{ borderColor: "#3B82F6" }}
            >
              <div className="flex justify-between items-center mb-2">
                <h3 className="text-lg font-semibold text-gray-800">{goal.title}</h3>
                <span className="text-sm text-gray-500">Progress: {goal.progress}%</span>
              </div>
              <p className="text-gray-600">{goal.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
