"use client";

import React, { useState } from "react";

const simulationsData = [
  { title: "Data Analyst Simulation", skills: "SQL, Python, Excel, Tableau", duration: "8 weeks", projects: "3" },
  { title: "UX Designer Simulation", skills: "Figma, Adobe XD, User Research", duration: "6 weeks", projects: "5" },
  { title: "Product Manager Simulation", skills: "Agile, Scrum, Market Research", duration: "12 weeks", projects: "2" },
  { title: "Software Engineer Simulation", skills: "Python, JavaScript, React.js", duration: "10 weeks", projects: "4" },
];

export default function SimulationPage() {
  const [selectedSim, setSelectedSim] = useState(null);

  const openModal = (sim) => setSelectedSim(sim);
  const closeModal = () => setSelectedSim(null);

  return (
    <div className="bg-gray-100 min-h-screen flex justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-7xl overflow-hidden p-6 md:p-10 space-y-8">

        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800">Career Simulations</h1>
          <p className="text-gray-600 max-w-lg mx-auto">Explore different career paths and track your progress.</p>
        </div>

        {/* Simulations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {simulationsData.map((sim, idx) => (
            <div
              key={idx}
              className="bg-white rounded-xl shadow-md border border-gray-200 p-6 space-y-4 transform hover:-translate-y-2 hover:shadow-xl transition-all duration-300 cursor-pointer"
            >
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center text-xl">
                  <span className="font-bold text-lg">{sim.title[0]}</span>
                </div>
                <div className="flex-grow">
                  <p className="font-semibold text-gray-800 text-lg">{sim.title.split(" Simulation")[0]}</p>
                  <p className="text-sm text-gray-500">{sim.duration} Duration</p>
                </div>
              </div>
              <p className="text-gray-600 line-clamp-2">{sim.skills.split(", ").join(", ")}</p>
              <div className="flex justify-between items-center">
                <button className="text-blue-600 font-semibold px-4 py-2 rounded-full hover:bg-blue-50 hover:scale-105 transition-transform duration-300">
                  Continue Path
                </button>
                <button
                  className="bg-blue-600 text-white font-semibold px-4 py-2 rounded-full hover:bg-blue-700 hover:scale-105 transition-transform duration-300"
                  onClick={() => openModal(sim)}
                >
                  Explore Path
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Modal */}
        {selectedSim && (
          <div
            className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm flex justify-center items-center z-50 animate-fadeIn"
            onClick={closeModal}
          >
            <div
              className="bg-white rounded-2xl p-6 w-11/12 max-w-md shadow-lg transform animate-fadeIn"
              onClick={(e) => e.stopPropagation()}
            >
              <h3 className="text-2xl font-bold text-gray-800 mb-4">{selectedSim.title}</h3>
              <p className="text-gray-600 mb-6">
                Explore the key responsibilities and tools of a {selectedSim.title.split(" Simulation")[0]} through an interactive simulation.
              </p>
              <div className="space-y-2 text-left text-gray-700">
                <p className="flex items-center"><span className="font-semibold mr-2">Skills:</span>{selectedSim.skills}</p>
                <p className="flex items-center"><span className="font-semibold mr-2">Duration:</span>{selectedSim.duration}</p>
                <p className="flex items-center"><span className="font-semibold mr-2">Projects:</span>{selectedSim.projects}</p>
              </div>
              <div className="flex justify-center space-x-4 mt-8">
                <button
                  className="bg-gray-200 text-gray-800 font-semibold px-6 py-2 rounded-full hover:bg-gray-300 hover:scale-105 transition-transform duration-300"
                  onClick={closeModal}
                >
                  Maybe Later
                </button>
                <button className="bg-blue-600 text-white font-semibold px-6 py-2 rounded-full hover:bg-blue-700 hover:scale-105 transition-transform duration-300">
                  Begin Simulation
                </button>
              </div>
            </div>
          </div>
        )}

      </div>

      {/* Tailwind animation */}
      <style jsx>{`
        @keyframes fadeIn {
          0% { opacity: 0; transform: scale(0.95); }
          100% { opacity: 1; transform: scale(1); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
      `}</style>
    </div>
  );
}
