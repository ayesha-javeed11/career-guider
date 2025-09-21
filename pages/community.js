"use client";

import React, { useState } from "react";
import { HeartIcon as HeartOutline, ChatBubbleLeftIcon } from "@heroicons/react/24/outline";
import { HeartIcon as HeartSolid } from "@heroicons/react/24/solid";

export default function CommunityPage() {
  const [discussions, setDiscussions] = useState([
    {
      id: 1,
      name: "Sarah Martinez",
      initials: "SM",
      role: "Senior Product Manager at TechCorp",
      title: "How to negotiate salary in your first PM role?",
      content: "I'm transitioning from a developer role to product management and have an offer on the table. Tips?",
      categories: ["Career Advice", "Salary"],
      likes: 24,
      comments: [],
      time: "2 hours ago",
      liked: false,
      showCommentInput: false,
    },
    {
      id: 2,
      name: "James Davis",
      initials: "JD",
      role: "Software Engineer at StartupXYZ",
      title: "System design interview tips for mid-level engineers",
      content: "The key is to start with a high-level design and work your way through the process.",
      categories: ["Interview Prep", "Technical Skills"],
      likes: 42,
      comments: [],
      time: "4 hours ago",
      liked: false,
      showCommentInput: false,
    },
  ]);

  const [showForm, setShowForm] = useState(false);
  const [newPost, setNewPost] = useState({ name: "", role: "", title: "", content: "" });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewPost({ ...newPost, [name]: value });
  };

  const handleAddPost = () => {
    if (!newPost.name || !newPost.title || !newPost.content) return;
    const id = discussions.length + 1;
    setDiscussions([
      {
        ...newPost,
        id,
        initials: newPost.name.split(" ").map((n) => n[0]).join("").toUpperCase(),
        categories: ["General"],
        likes: 0,
        comments: [],
        time: "Just now",
        liked: false,
        showCommentInput: false,
      },
      ...discussions,
    ]);
    setNewPost({ name: "", role: "", title: "", content: "" });
    setShowForm(false);
  };

  const handleLike = (id) => {
    setDiscussions(
      discussions.map((d) =>
        d.id === id ? { ...d, likes: d.liked ? d.likes - 1 : d.likes + 1, liked: !d.liked } : d
      )
    );
  };

  const toggleCommentInput = (id) => {
    setDiscussions(
      discussions.map((d) => (d.id === id ? { ...d, showCommentInput: !d.showCommentInput } : d))
    );
  };

  const handleAddComment = (id, commentText) => {
    if (!commentText) return;
    setDiscussions(
      discussions.map((d) =>
        d.id === id
          ? {
              ...d,
              comments: [...d.comments, commentText],
              showCommentInput: false,
            }
          : d
      )
    );
  };

  return (
    <div className="bg-gray-100 min-h-screen flex justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-7xl overflow-hidden p-6 md:p-10 space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800">Community</h1>
          <p className="text-gray-600 max-w-lg mx-auto">
            Connect with fellow learners, share knowledge, and get answers to your questions.
          </p>
        </div>

        {/* Start New Discussion Button */}
        <div className="flex justify-center">
          <button
            onClick={() => setShowForm(!showForm)}
            className="bg-blue-600 text-white font-semibold px-6 py-2 rounded-full hover:bg-blue-700 transition-colors flex items-center space-x-2"
          >
            <span>{showForm ? "Close Form" : "Start New Discussion"}</span>
          </button>
        </div>

        {/* New Post Form */}
        {showForm && (
          <div className="bg-gray-50 p-6 rounded-xl shadow space-y-4">
            <h2 className="font-bold text-gray-800 text-xl">New Discussion</h2>
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={newPost.name}
              onChange={handleInputChange}
              className="w-full px-4 py-2 border rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="text"
              name="role"
              placeholder="Your Role/Designation"
              value={newPost.role}
              onChange={handleInputChange}
              className="w-full px-4 py-2 border rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="text"
              name="title"
              placeholder="Discussion Title"
              value={newPost.title}
              onChange={handleInputChange}
              className="w-full px-4 py-2 border rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <textarea
              name="content"
              placeholder="Write your post here..."
              value={newPost.content}
              onChange={handleInputChange}
              className="w-full px-4 py-2 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              onClick={handleAddPost}
              className="bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700 transition-colors font-semibold"
            >
              Post Discussion
            </button>
          </div>
        )}

        {/* Discussion Feed */}
        <div className="space-y-6">
          {discussions.map((d) => (
            <div key={d.id} className="bg-white rounded-xl shadow-lg border border-gray-200 p-6 space-y-4">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-blue-200 text-blue-800 rounded-full flex items-center justify-center font-bold text-xl uppercase">
                  {d.initials}
                </div>
                <div>
                  <p className="font-semibold text-gray-800">
                    {d.name} <span className="text-gray-500 font-normal">- {d.time}</span>
                  </p>
                  {d.role && <p className="text-sm text-gray-600">{d.role}</p>}
                </div>
              </div>
              <h3 className="text-xl font-bold text-gray-800">{d.title}</h3>
              <p className="text-gray-600">{d.content}</p>

              <div className="flex items-center flex-wrap gap-2">
                {d.categories.map((c, idx) => (
                  <span
                    key={idx}
                    className="text-xs font-semibold uppercase bg-gray-200 text-gray-800 px-3 py-1 rounded-full"
                  >
                    {c}
                  </span>
                ))}
              </div>

              <div className="flex justify-between items-center text-sm text-gray-500">
                <div className="flex items-center space-x-4">
                  {/* Like */}
                  <div
                    onClick={() => handleLike(d.id)}
                    className="flex items-center space-x-1 cursor-pointer"
                  >
                    {d.liked ? (
                      <HeartSolid className="w-5 h-5 text-red-500" />
                    ) : (
                      <HeartOutline className="w-5 h-5" />
                    )}
                    <span>{d.likes}</span>
                  </div>

                  {/* Comment */}
                  <div
                    onClick={() => toggleCommentInput(d.id)}
                    className="flex items-center space-x-1 cursor-pointer hover:text-blue-600 transition-colors"
                  >
                    <ChatBubbleLeftIcon className="w-5 h-5" />
                    <span>{d.comments.length}</span>
                  </div>
                </div>

                <button className="bg-blue-600 text-white font-semibold px-4 py-1 rounded-full hover:bg-blue-700 transition-colors">
                  Join Discussion
                </button>
              </div>

              {/* Comment Input */}
              {d.showCommentInput && (
                <div className="mt-2 flex space-x-2">
                  <input
                    type="text"
                    placeholder="Write a comment..."
                    className="w-full px-4 py-2 border rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500"
                    onKeyDown={(e) => {
                      if (e.key === "Enter") handleAddComment(d.id, e.target.value);
                    }}
                  />
                </div>
              )}

              {/* Display Comments */}
              {d.comments.length > 0 && (
                <div className="mt-2 space-y-1">
                  {d.comments.map((c, idx) => (
                    <p key={idx} className="text-gray-700 text-sm px-2 py-1 bg-gray-100 rounded-xl">
                      {c}
                    </p>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
