"use client";
import Link from "next/link";
import { useState } from "react";

export default function Jobs() {
  const [filter, setFilter] = useState("All Jobs");

  const jobs = [
    {
      title: "Data Science Intern",
      company: "DataTech Analytics",
      desc: "Gain hands-on experience in data analysis, machine learning, and visualization. Perfect for students pursuing a data science or statistics degree.",
      location: "New York, NY",
      salary: "$25/hour",
      type: "Internship",
      color: "bg-orange-100 text-orange-600",
    },
    {
      title: "UX/UI Designer",
      company: "DesignHub Studio",
      desc: "Create beautiful, user-centered designs for web and mobile applications. Experience with Figma, Adobe Creative Suite, and user research required.",
      location: "Remote Worldwide",
      salary: "$80K - $110K",
      type: "Full-Time",
      color: "bg-green-100 text-green-600",
    },
    {
      title: "Software Engineer",
      company: "Innovate Inc.",
      desc: "Develop and maintain scalable web applications. Strong knowledge of Node.js, React, and cloud services (AWS, GCP).",
      location: "San Francisco, CA",
      salary: "$120K - $150K",
      type: "Full-Time",
      color: "bg-blue-100 text-blue-600",
    },
    {
      title: "Product Manager",
      company: "Future Corp",
      desc: "Lead the product development lifecycle from ideation to launch. Strong communication and strategic thinking skills are essential.",
      location: "Remote (US)",
      salary: "$100K - $130K",
      type: "Contract",
      color: "bg-yellow-100 text-yellow-600",
    },
  ];

  const filters = ["All Jobs", "Full-Time", "Internship", "Remote", "Contract"];

  const filteredJobs =
    filter === "All Jobs"
      ? jobs
      : jobs.filter((job) => job.type === filter);

  return (
    <div className="bg-gray-100 min-h-screen flex p-4 relative">
      {/* Back to Dashboard Button (Top-Left) */}
      <div className="absolute top-4 left-4">
        <Link
          href="/dashboard"
          className="inline-flex items-center px-4 py-2 rounded-full bg-gray-200 text-gray-800 font-medium hover:bg-gray-300 transition-colors shadow-sm"
        >
          ← Dashboard
        </Link>
      </div>

      {/* Main Content */}
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-5xl mx-auto overflow-hidden p-6 md:p-10 space-y-8">
        {/* Header */}
        <div className="text-center space-y-2">
          <svg
            className="w-16 h-16 mx-auto text-blue-600"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path d="M10 2a8 8 0 100 16 8 8 0 000-16zM6 8a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm0 4a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1z" />
          </svg>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800">
            View Jobs
          </h1>
          <p className="text-gray-600 max-w-lg mx-auto">
            Discover exciting career opportunities from top companies. Find your
            perfect match and take the next step in your professional journey.
          </p>
        </div>

        {/* Filters & Search */}
        <div className="space-y-4">
          <div className="flex flex-wrap justify-center gap-3">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-6 py-2 rounded-full font-medium shadow-sm transition-colors ${
                  filter === f
                    ? "bg-blue-600 text-white font-semibold"
                    : "bg-gray-200 text-gray-800 hover:bg-gray-300"
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          <div className="relative max-w-2xl mx-auto">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <svg
                className="w-5 h-5 text-gray-500"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
            <input
              type="text"
              placeholder="Search jobs by title, company, or keywords..."
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-full focus:ring-blue-500 focus:border-blue-500 shadow-sm"
            />
          </div>
        </div>

        {/* Job Listings */}
        <div className="space-y-6">
          {filteredJobs.map((job, i) => (
            <div
              key={i}
              className="bg-white rounded-xl shadow-lg border border-gray-200 p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
            >
              <div className="flex items-start md:items-center gap-4">
                <div
                  className={`${job.color.split(" ")[0]} p-4 rounded-xl flex-shrink-0`}
                >
                  <svg
                    className={`w-10 h-10 ${job.color.split(" ")[1]}`}
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M10 2a8 8 0 100 16 8 8 0 000-16z" />
                  </svg>
                </div>
                <div className="space-y-1">
                  <h3 className="text-xl font-bold text-gray-800">
                    {job.title}
                  </h3>
                  <p className="text-gray-600 font-medium">{job.company}</p>
                  <p className="text-sm text-gray-500">{job.desc}</p>
                  <div className="flex flex-wrap items-center text-sm text-gray-500 mt-2 gap-4">
                    <span className="flex items-center">📍 {job.location}</span>
                    <span className="flex items-center">💰 {job.salary}</span>
                  </div>
                </div>
              </div>
              <button className="w-full md:w-auto bg-blue-600 text-white font-semibold py-2 px-6 rounded-full hover:bg-blue-700 transition-colors">
                Apply Now
              </button>
            </div>
          ))}

          <div className="text-center pt-4">
            <button className="bg-gray-200 text-gray-800 font-semibold px-8 py-3 rounded-full hover:bg-gray-300 transition-colors shadow-lg">
              Load More Jobs
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
