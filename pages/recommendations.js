"use client";

import React from "react";

export default function Recommendation() {
  const recommendations = [
    {
      type: "Next Step",
      title: "Learn SQL for Beginners",
      description: "Master database fundamentals and SQL queries. Essential skill for data analysis roles you're targeting.",
      progress: 0,
      duration: "4 weeks",
      level: "Beginner",
      color: "#3B82F6", // blue
      levelBg: "#DBEAFE",
      levelText: "#1E40AF",
    },
    {
      type: "High Priority",
      title: "Improve Communication Skills",
      description: "Enhance your presentation and interpersonal skills. Critical for leadership roles in your career path.",
      progress: 25,
      duration: "6 weeks",
      level: "Intermediate",
      color: "#8B5CF6", // purple
      levelBg: "#EDE9FE",
      levelText: "#6B21A8",
    },
    {
      type: "Trending",
      title: "Python Programming Basics",
      description: "Build a strong foundation in Python programming. Opens doors to data science and automation opportunities.",
      progress: 0,
      duration: "7 weeks",
      level: "Intermediate",
      color: "#10B981", // green
      levelBg: "#D1FAE5",
      levelText: "#065F46",
    },
    {
      type: "High Priority",
      title: "Advanced React Patterns",
      description: "Take your React skills to the next level by learning advanced patterns and best practices for building robust applications.",
      progress: 0,
      duration: "10 weeks",
      level: "Advanced",
      color: "#8B5CF6",
      levelBg: "#EDE9FE",
      levelText: "#6B21A8",
    },
    {
      type: "Trending",
      title: "Effective Public Speaking",
      description: "Overcome your fear of public speaking and deliver engaging presentations with confidence and clarity.",
      progress: 0,
      duration: "5 weeks",
      level: "Intermediate",
      color: "#06B6D4", // cyan
      levelBg: "#E0F2FE",
      levelText: "#0C4A6E",
    },
    {
      type: "High Priority",
      title: "Negotiation and Conflict Resolution",
      description: "Develop skills to negotiate effectively and resolve workplace conflicts. Key for management and leadership positions.",
      progress: 0,
      duration: "4 weeks",
      level: "Intermediate",
      color: "#FACC15", // yellow
      levelBg: "#FEF9C3",
      levelText: "#B45309",
    },
  ];

  return (
    <div className="bg-gray-100 min-h-screen flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-7xl overflow-hidden p-6 md:p-10 space-y-8">

        {/* Header */}
        <div className="text-center space-y-4">
          <svg className="w-16 h-16 mx-auto text-blue-600" fill="currentColor" viewBox="0 0 20 20">
            <path d="M10 2a8 8 0 100 16 8 8 0 000-16zM6 8a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm0 4a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1z"></path>
          </svg>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800">Recommended for You</h1>
          <p className="text-gray-600 max-w-lg mx-auto">
            Our AI has analyzed your profile, goals, and learning patterns to curate personalized recommendations that will accelerate your career growth.
          </p>
          <div className="flex flex-wrap justify-center space-x-4">
            <span className="inline-flex items-center space-x-2 bg-blue-100 text-blue-800 text-sm font-medium px-4 py-2 rounded-md">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM6.536 7.464a1 1 0 011.414 0L10 9.586l2.05-2.05a1 1 0 011.414 1.414l-2.75 2.75a1 1 0 01-1.414 0l-2.75-2.75a1 1 0 010-1.414z" clipRule="evenodd"></path>
              </svg>
              AI analyzed 1,247 data points to create these recommendations
            </span>
          </div>
          <div className="flex justify-center space-x-4 pt-2">
            <button className="bg-gray-200 text-gray-800 font-semibold px-6 py-2 rounded-md hover:bg-gray-300 transition-colors">Refresh Recommendations</button>
            <button className="bg-blue-600 text-white font-semibold px-6 py-2 rounded-md hover:bg-blue-700 transition-colors">View All Suggestions</button>
          </div>
        </div>

        {/* Recommendations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {recommendations.map((rec, idx) => (
            <div key={idx} className="bg-white rounded-xl shadow-lg border border-gray-200 p-6 space-y-4">
              <div className="flex items-center space-x-2" style={{ color: rec.color }}>
                <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M4 4a2 2 0 00-2 2v8a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2H4zm8 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
                </svg>
                <div className="space-y-1">
                  <span className="text-sm font-medium uppercase text-gray-500">{rec.type}</span>
                  <h3 className="text-xl font-bold text-gray-800">{rec.title}</h3>
                </div>
              </div>
              <p className="text-sm text-gray-600">{rec.description}</p>

              <div className="space-y-2 text-sm text-gray-500">
                <div className="flex justify-between items-center">
                  <span className="font-semibold">Recommended Progress</span>
                  <span>{rec.progress}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2.5">
                  <div style={{ width: `${rec.progress}%`, backgroundColor: rec.color, height: "0.625rem", borderRadius: "0.375rem" }}></div>
                </div>
              </div>

              <div className="flex justify-between items-center text-sm">
                <div className="flex items-center space-x-2">
                  <span className="text-xs font-semibold uppercase bg-gray-200 text-gray-800 px-2 py-1 rounded-md">{rec.duration}</span>
                  <span className="text-xs font-semibold uppercase px-2 py-1 rounded-md" style={{ backgroundColor: rec.levelBg, color: rec.levelText }}>{rec.level}</span>
                </div>
                <div className="flex space-x-2">
                  <button className="bg-gray-200 text-gray-800 font-semibold px-4 py-1 rounded-md hover:bg-gray-300 transition-colors">Start Course</button>
                  <button className="font-semibold px-4 py-1 rounded-md hover:opacity-90 transition-colors" style={{ backgroundColor: rec.color, color: "#fff" }}>Add to Plan</button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* AI Insights */}
        <div className="bg-blue-600 text-white rounded-xl shadow-lg p-6 space-y-4 text-center mt-8">
          <svg className="w-16 h-16 mx-auto mb-2 text-blue-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
          </svg>
          <h2 className="text-2xl font-bold">AI Insights</h2>
          <p className="text-sm max-w-lg mx-auto">
            Based on your learning patterns and career goals, completing these recommendations could increase your job market value by 35% and open up 67 new job opportunities in your field.
          </p>
          <div className="flex justify-center flex-wrap gap-4">
            <div className="text-center">
              <p className="text-4xl font-extrabold text-blue-200">4.2x</p>
              <p className="text-xs uppercase tracking-wide font-semibold text-blue-300">Faster Career Growth</p>
            </div>
            <div className="text-center">
              <p className="text-4xl font-extrabold text-blue-200">89%</p>
              <p className="text-xs uppercase tracking-wide font-semibold text-blue-300">Skill Match Rate</p>
            </div>
            <div className="text-center">
              <p className="text-4xl font-extrabold text-blue-200">24</p>
              <p className="text-xs uppercase tracking-wide font-semibold text-blue-300">Weeks to Complete</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
