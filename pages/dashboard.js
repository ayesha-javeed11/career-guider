"use client";

import Link from "next/link";
import { Edit2, BookOpen, Briefcase, Target, BarChart2, Monitor } from "lucide-react";

export default function Dashboard() {
  const careerTags = ["Python", "JavaScript", "React", "Machine Learning"];

  const exploratoryGoals = [
    { title: "Data Analyst", progress: 25, courses: "1/4", iconColor: "bg-blue-400" },
    { title: "UX Designer", progress: 60, courses: "3/5", iconColor: "bg-green-400" },
  ];

  const suggestedActions = [
    { title: "Take Quiz", desc: "Discover your strengths", icon: <Edit2 size={32} className="text-blue-500" />, link: "/quiz" },
    { title: "Explore Courses", desc: "Find personalized courses", icon: <BookOpen size={32} className="text-green-500" />, link: "/courses" },
    { title: "View Jobs", desc: "Browse relevant jobs", icon: <Briefcase size={32} className="text-purple-500" />, link: "/jobs" },
  ];

  const aiRecommendations = [
    { title: "Recommended Course", desc: "SQL for Beginners", status: "High Priority", icon: <Target size={28} className="text-blue-500" />, color: "bg-blue-100" },
    { title: "Job Match", desc: "Frontend Developer", status: "92% Match", icon: <Monitor size={28} className="text-red-500" />, color: "bg-red-100" },
    { title: "Suggested Skill", desc: "Data Visualization", status: "Trending", icon: <BarChart2 size={28} className="text-green-500" />, color: "bg-green-100" },
  ];

  return (
    <div className="bg-gray-50 min-h-screen font-sans p-6 md:p-10 space-y-10">
      {/* Career Tags */}
      <div className="bg-white rounded-xl shadow-md p-6 flex flex-col md:flex-row md:justify-between md:items-center space-y-4 md:space-y-0">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800">Welcome back!</h1>
        <div className="flex flex-wrap gap-2">
          {careerTags.map((tag) => (
            <span key={tag} className="bg-gradient-to-r from-blue-300 to-purple-400 text-white text-xs font-semibold px-3 py-1 rounded-full shadow-md">{tag}</span>
          ))}
        </div>
      </div>

      {/* Exploratory Goals */}
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-bold text-gray-700">Exploratory Career Goals</h2>
          <Link href="/dashboard/add-goal">
            <button className="bg-gradient-to-r from-blue-500 to-purple-500 text-white font-semibold px-4 py-2 rounded-full shadow-lg hover:scale-105 transition-transform">+ Add New Goal</button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {exploratoryGoals.map((goal) => (
            <div key={goal.title} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl transition-shadow border-l-8" style={{ borderColor: goal.iconColor }}>
              <div className="flex justify-between items-center mb-2">
                <h3 className="text-lg font-semibold text-gray-800">{goal.title}</h3>
                <span className="text-sm text-gray-500">{goal.courses} Courses</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3 mt-3">
                <div
                  className={`h-3 rounded-full ${goal.iconColor} transition-all duration-500`}
                  style={{ width: `${goal.progress}%` }}
                ></div>
              </div>
              <button className="mt-4 w-full py-2 font-semibold text-white bg-gradient-to-r from-green-400 to-blue-500 rounded-xl hover:scale-105 transition-transform">Continue Path</button>
            </div>
          ))}
        </div>
      </div>

      {/* Suggested Actions */}
<div className="space-y-6">
  <h2 className="text-xl font-bold text-gray-700">Suggested Actions</h2>
  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
    {suggestedActions.map((action) => (
      <Link key={action.title} href={action.link}>
        <div className="bg-gradient-to-r from-white to-gray-100 rounded-xl p-6 text-center shadow-lg hover:shadow-2xl hover:scale-105 transition-transform cursor-pointer space-y-3">
          {action.icon}
          <h3 className="font-bold text-gray-800">{action.title}</h3>
          <p className="text-sm text-gray-600">{action.desc}</p>
          
          {/* Single small line */}
          <p className="text-xs text-gray-500 mt-1">Get started quickly and boost your career</p>
        </div>
      </Link>
    ))}
  </div>
</div>


      {/* AI Recommendations */}
      <div className="space-y-6">
        <h2 className="text-xl font-bold text-gray-700">AI Recommendations</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {aiRecommendations.map((rec) => (
            <div key={rec.title} className={`${rec.color} rounded-xl p-6 shadow-lg hover:shadow-2xl hover:scale-105 transition-transform space-y-3`}>
              <div className="flex items-center justify-center space-x-3">
                {rec.icon}
                <h3 className="font-bold text-gray-800">{rec.title}</h3>
              </div>
              <p className="text-gray-700 font-semibold">{rec.desc}</p>
              <span className="text-sm text-gray-600">{rec.status}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
