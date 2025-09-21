"use client";
import { useState } from "react";
import { Star } from "lucide-react";
import Link from "next/link";

export default function ExploreCourses() {
  const courses = [
    {
      id: 1,
      title: "JavaScript Fundamentals",
      category: "Programming",
      level: "Beginner",
      duration: "6 weeks",
      rating: 4.8,
      reviews: 234,
      desc: "Master the basics of JavaScript programming with hands-on projects.",
      color: "text-blue-600",
      badge: "bg-green-200 text-green-800",
    },
    {
      id: 2,
      title: "UX/UI Design Principles",
      category: "Design",
      level: "Intermediate",
      duration: "8 weeks",
      rating: 4.9,
      reviews: 534,
      desc: "Learn the foundations of user experience and interface design.",
      color: "text-purple-600",
      badge: "bg-blue-200 text-blue-800",
    },
    {
      id: 3,
      title: "Data Analysis with Python",
      category: "Data Science",
      level: "Intermediate",
      duration: "10 weeks",
      rating: 4.7,
      reviews: 912,
      desc: "Dive into data analysis using Python, pandas, and visualization libraries.",
      color: "text-green-600",
      badge: "bg-yellow-200 text-yellow-800",
    },
    {
      id: 4,
      title: "React Development",
      category: "Programming",
      level: "Advanced",
      duration: "12 weeks",
      rating: 4.9,
      reviews: 443,
      desc: "Build modern web applications with React.js using best practices.",
      color: "text-cyan-600",
      badge: "bg-purple-200 text-purple-800",
    },
    {
      id: 5,
      title: "Digital Marketing Fundamentals",
      category: "Business",
      level: "Beginner",
      duration: "8 weeks",
      rating: 4.6,
      reviews: 678,
      desc: "Learn the core concepts of SEO, content, social media, and campaigns.",
      color: "text-pink-600",
      badge: "bg-green-200 text-green-800",
    },
    {
      id: 6,
      title: "AI for Everyone",
      category: "Data Science",
      level: "Intermediate",
      duration: "4 weeks",
      rating: 4.7,
      reviews: 1024,
      desc: "Understand AI basics and its business impact. No coding required.",
      color: "text-orange-600",
      badge: "bg-yellow-200 text-yellow-800",
    },
  ];

  const categories = ["All Courses", "Programming", "Design", "Data Science", "Business"];
  const [selectedCategory, setSelectedCategory] = useState("All Courses");
  const [sortBy, setSortBy] = useState("Default");

  // Filter by category
  let filteredCourses =
    selectedCategory === "All Courses"
      ? courses
      : courses.filter((c) => c.category === selectedCategory);

  // Sorting
  if (sortBy === "Rating") {
    filteredCourses = [...filteredCourses].sort((a, b) => b.rating - a.rating);
  } else if (sortBy === "Level") {
    const order = { Beginner: 1, Intermediate: 2, Advanced: 3 };
    filteredCourses = [...filteredCourses].sort((a, b) => order[a.level] - order[b.level]);
  }

  return (
    <div className="bg-gray-100 min-h-screen flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-7xl overflow-hidden p-6 md:p-10 space-y-8">
        {/* Back Button */}
        <div>
          <Link
            href="/dashboard"
            className="inline-flex items-center px-4 py-2 mb-4 rounded-full bg-gray-200 text-gray-800 font-medium hover:bg-gray-300 transition-colors shadow-sm"
          >
            ← Back to Dashboard
          </Link>
        </div>

        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800">Explore Courses</h1>
          <p className="text-gray-600 max-w-lg mx-auto">
            Discover expertly crafted courses designed to accelerate your career growth.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-between items-center gap-4">
          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-6 py-2 rounded-full font-medium transition-colors shadow-sm
                  ${
                    selectedCategory === cat
                      ? "bg-blue-600 text-white shadow-md"
                      : "bg-gray-200 text-gray-800 hover:bg-gray-300"
                  }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Sort Dropdown */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="Default">Sort By</option>
            <option value="Rating">Highest Rated</option>
            <option value="Level">Level</option>
          </select>
        </div>

        {/* Course Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCourses.map((course) => (
            <div
              key={course.id}
              className="bg-white rounded-xl shadow-lg border border-gray-200 p-6 space-y-4 hover:shadow-xl transition-transform hover:scale-[1.02]"
            >
              {/* Category + Badge */}
              <div className={`flex items-center space-x-2 ${course.color}`}>
                <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 2a8 8 0 100 16 8 8 0 000-16z"></path>
                </svg>
                <div className="space-y-1">
                  <span className="text-sm font-medium uppercase text-gray-500">
                    {course.category}
                  </span>
                  <span
                    className={`text-xs font-semibold uppercase px-2 py-1 rounded-full ${course.badge}`}
                  >
                    {course.level}
                  </span>
                </div>
              </div>

              {/* Title */}
              <h3 className="text-xl font-bold text-gray-800">{course.title}</h3>
              <p className="text-sm text-gray-600">{course.desc}</p>

              {/* Bottom Info */}
              <div className="flex items-center justify-between text-sm text-gray-500 font-medium">
                <span>{course.duration}</span>
                <div className="flex items-center space-x-1">
                  <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                  <span>
                    {course.rating} ({course.reviews})
                  </span>
                </div>
              </div>

              {/* Button */}
              <button className="w-full bg-blue-600 text-white font-semibold py-2 rounded-full hover:bg-blue-700 transition-colors">
                Start Course
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
