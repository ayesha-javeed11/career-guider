import { useState } from "react";

export default function Profile() {
  const [showSettings, setShowSettings] = useState(false);
  const [activeTab, setActiveTab] = useState("profile");

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      {/* Profile View */}
      {!showSettings && (
        <div className="space-y-10">
          {/* Profile Card */}
          <div className="bg-white p-6 rounded-3xl shadow-lg flex flex-col sm:flex-row items-center sm:items-start gap-6">
            <div className="w-16 h-16 rounded-full bg-gray-200 flex items-center justify-center text-xl font-bold text-gray-600">
              AS
            </div>
            <div className="text-center sm:text-left">
              <h1 className="text-3xl font-bold text-gray-800">Alex Smith</h1>
              <p className="text-gray-500">Studying: B.S. in Computer Science</p>
              <div className="flex gap-2 mt-3">
                <button
                  onClick={() => setShowSettings(true)}
                  className="px-4 py-2 bg-blue-600 text-white text-sm rounded-lg font-semibold"
                >
                  Edit Profile
                </button>
                <button className="px-4 py-2 border border-blue-600 text-blue-600 text-sm rounded-lg font-semibold">
                  Share Profile
                </button>
              </div>
            </div>
          </div>

          {/* Career Goal Section */}
          <div className="bg-white p-6 rounded-3xl shadow-lg">
            <h2 className="text-2xl font-bold mb-4">My Current Career Goal</h2>
            <div className="flex items-center gap-4">
              <div className="w-full h-3 bg-gray-200 rounded-full">
                <div className="h-3 bg-blue-600 rounded-full" style={{ width: "72%" }}></div>
              </div>
              <span className="text-gray-500 text-sm font-medium">72% Completed</span>
            </div>
          </div>

          {/* Suggested Actions */}
          <div className="bg-white p-6 rounded-3xl shadow-lg">
            <h2 className="text-2xl font-bold mb-4">Suggested Actions</h2>
            <div className="grid sm:grid-cols-3 gap-4">
              <div className="p-6 rounded-3xl bg-blue-50 text-center">📘 Take a Quiz</div>
              <div className="p-6 rounded-3xl bg-green-50 text-center">🎓 Explore Courses</div>
              <div className="p-6 rounded-3xl bg-purple-50 text-center">💼 View Jobs</div>
            </div>
          </div>

          {/* AI Recommendations */}
          <div className="bg-white p-6 rounded-3xl shadow-lg">
            <h2 className="text-2xl font-bold mb-4">AI Recommendations</h2>
            <ul className="space-y-2">
              <li>📘 SQL for Beginners</li>
              <li>📝 DSA Quizzes</li>
              <li>💼 Junior Data Analyst</li>
            </ul>
          </div>

          {/* Community Section */}
          <div className="bg-white p-6 rounded-3xl shadow-lg">
            <h2 className="text-2xl font-bold mb-4">Community & Connections</h2>
            <div className="flex -space-x-2">
              <img src="https://placehold.co/48x48/59b0f4/ffffff?text=P1" className="w-12 h-12 rounded-full border-2 border-white" />
              <img src="https://placehold.co/48x48/ff9f43/ffffff?text=P2" className="w-12 h-12 rounded-full border-2 border-white" />
              <div className="w-12 h-12 rounded-full bg-gray-700 flex items-center justify-center text-white text-sm font-bold border-2 border-white">
                +5
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Settings View */}
      {showSettings && (
        <div>
          {/* Back button */}
          <div className="flex items-center gap-4 mb-6">
            <button
              onClick={() => setShowSettings(false)}
              className="p-2 rounded-full bg-gray-200"
            >
              ←
            </button>
            <h1 className="text-2xl font-bold">Profile Settings</h1>
          </div>

          <div className="bg-white p-6 rounded-3xl shadow-lg flex flex-col md:flex-row gap-8">
            {/* Sidebar Tabs */}
            <div className="md:w-1/4 space-y-2">
              {["profile", "experience", "education"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`w-full text-left px-4 py-2 rounded-lg font-semibold ${
                    activeTab === tab ? "bg-gray-100 text-blue-600" : "text-gray-500 hover:bg-gray-100"
                  }`}
                >
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            <div className="md:w-3/4">
              {/* Profile Tab */}
              {activeTab === "profile" && (
                <div className="space-y-4">
                  <div>
                    <label className="block font-medium text-gray-700 mb-1">Full Name</label>
                    <input className="w-full p-3 border rounded-lg" defaultValue="Alex Smith" />
                  </div>
                  <div>
                    <label className="block font-medium text-gray-700 mb-1">Email</label>
                    <input className="w-full p-3 border rounded-lg" defaultValue="alexsmith@careerpath.com" />
                  </div>
                  <div>
                    <label className="block font-medium text-gray-700 mb-1">Bio</label>
                    <textarea className="w-full p-3 border rounded-lg" defaultValue="A passionate computer science student..." rows={4}></textarea>
                  </div>
                  <div className="flex justify-end gap-2">
                    <button className="px-4 py-2 bg-gray-200 rounded-lg">Cancel</button>
                    <button className="px-4 py-2 bg-blue-600 text-white rounded-lg">Save</button>
                  </div>
                </div>
              )}

              {/* Experience Tab */}
              {activeTab === "experience" && (
                <div className="space-y-4">
                  <h3 className="text-xl font-bold mb-2">Work Experience</h3>
                  <div className="p-4 border rounded-lg bg-gray-50">
                    <div>
                      <label className="block font-medium text-gray-700 mb-1">Role</label>
                      <input className="w-full p-2 border rounded-lg" defaultValue="Software Engineering Intern" />
                    </div>
                    <div>
                      <label className="block font-medium text-gray-700 mb-1 mt-2">Company</label>
                      <input className="w-full p-2 border rounded-lg" defaultValue="Google" />
                    </div>
                    <div>
                      <label className="block font-medium text-gray-700 mb-1 mt-2">Duration</label>
                      <input className="w-full p-2 border rounded-lg" defaultValue="June 2024 - August 2024" />
                    </div>
                  </div>
                  <div className="flex justify-end gap-2">
                    <button className="px-4 py-2 bg-gray-200 rounded-lg">Cancel</button>
                    <button className="px-4 py-2 bg-blue-600 text-white rounded-lg">Save</button>
                  </div>
                </div>
              )}

              {/* Education Tab */}
              {activeTab === "education" && (
                <div className="space-y-4">
                  <h3 className="text-xl font-bold mb-2">Education</h3>
                  <div className="p-4 border rounded-lg bg-gray-50 space-y-2">
                    <div>
                      <label className="block font-medium text-gray-700 mb-1">Degree</label>
                      <input className="w-full p-2 border rounded-lg" defaultValue="B.S. in Computer Science" />
                    </div>
                    <div>
                      <label className="block font-medium text-gray-700 mb-1">University</label>
                      <input className="w-full p-2 border rounded-lg" defaultValue="Stanford University" />
                    </div>
                    <div>
                      <label className="block font-medium text-gray-700 mb-1">Field of Study</label>
                      <input className="w-full p-2 border rounded-lg" defaultValue="Data Science" />
                    </div>
                    <div>
                      <label className="block font-medium text-gray-700 mb-1">Year</label>
                      <input className="w-full p-2 border rounded-lg" defaultValue="2024" />
                    </div>
                  </div>
                  <div className="flex justify-end gap-2">
                    <button className="px-4 py-2 bg-gray-200 rounded-lg">Cancel</button>
                    <button className="px-4 py-2 bg-blue-600 text-white rounded-lg">Save</button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
