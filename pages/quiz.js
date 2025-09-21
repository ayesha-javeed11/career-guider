"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function Quiz() {
  const questions = [
    {
      question: "Which programming language are you most comfortable with?",
      options: [
        { title: "Python", subtitle: "Data science & AI" },
        { title: "JavaScript", subtitle: "Web development" },
        { title: "Java", subtitle: "Enterprise applications" },
        { title: "None of the above", subtitle: "I'm just starting out" },
      ],
    },
    {
      question: "What area of technology interests you the most?",
      options: [
        { title: "User Experience (UX)", subtitle: "Designing intuitive interfaces" },
        { title: "Data Analysis", subtitle: "Finding insights from data" },
        { title: "Cloud Computing", subtitle: "Building scalable systems" },
        { title: "Cybersecurity", subtitle: "Protecting systems and data" },
      ],
    },
    {
      question: "When you encounter a complex problem, what is your preferred approach?",
      options: [
        { title: "Break it down", subtitle: "Divide the problem into smaller parts" },
        { title: "Look for a solution", subtitle: "Research existing solutions and best practices" },
        { title: "Collaborate", subtitle: "Discuss it with a team or mentor" },
        { title: "Experiment", subtitle: "Try different approaches until one works" },
      ],
    },
    {
      question: "How do you prefer to learn new skills?",
      options: [
        { title: "Hands-on projects", subtitle: "Building things to learn" },
        { title: "Online courses", subtitle: "Structured lessons and tutorials" },
        { title: "Reading documentation", subtitle: "Self-studying official guides" },
        { title: "Mentorship", subtitle: "Learning from an experienced professional" },
      ],
    },
    {
      question: "Which of these best describes your career aspiration?",
      options: [
        { title: "Leader", subtitle: "Managing teams and projects" },
        { title: "Specialist", subtitle: "Becoming an expert in a niche field" },
        { title: "Innovator", subtitle: "Creating new technologies and products" },
        { title: "Problem Solver", subtitle: "Solving technical challenges for a company" },
      ],
    },
  ];

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState("");
  const [quizComplete, setQuizComplete] = useState(false);

  useEffect(() => {
    setSelectedOption("");
  }, [currentQuestionIndex]);

  const handleNext = () => {
    if (!selectedOption) {
      alert("Please select an answer to continue.");
      return;
    }

    if (currentQuestionIndex + 1 === questions.length) {
      setQuizComplete(true);
    } else {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const progress = ((currentQuestionIndex + 1) / questions.length) * 100;

  if (quizComplete) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
        <div className="bg-white rounded-2xl shadow-xl w-full max-w-3xl p-10 text-center space-y-6">
          <h2 className="text-2xl font-bold text-gray-800">Quiz Complete!</h2>
          <p className="text-gray-600">
            Thank you for completing the quiz. Your results are being analyzed to provide personalized recommendations.
          </p>

          {/* Restart + Back Buttons */}
          <div className="flex flex-col sm:flex-row justify-center gap-4 mt-6">
            <button
              onClick={() => {
                setCurrentQuestionIndex(0);
                setQuizComplete(false);
              }}
              className="bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700 transition-colors"
            >
              Restart Quiz
            </button>
            <Link
              href="/dashboard"
              className="bg-gray-200 text-gray-800 px-6 py-2 rounded-full hover:bg-gray-300 transition-colors"
            >
              ← Back to Dashboard
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const currentQuestion = questions[currentQuestionIndex];

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-3xl overflow-hidden p-6 md:p-10 space-y-8">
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
          <svg
            className="w-16 h-16 mx-auto text-blue-600"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path d="M4 4a2 2 0 00-2 2v8a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2H4zm8 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
          </svg>
          <h1 className="text-3xl font-bold text-gray-800">Skill Quiz</h1>
          <p className="text-gray-600">
            Discover your strengths and find the perfect career path with our comprehensive skill assessment.
          </p>
        </div>

        {/* Progress */}
        <div className="flex items-center space-x-4">
          <span className="text-sm text-gray-500 font-medium">Progress</span>
          <div className="w-full bg-gray-200 rounded-full h-2.5">
            <div
              className="bg-blue-600 h-2.5 rounded-full transition-all duration-500 ease-out"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          <span className="text-sm font-semibold text-gray-700 whitespace-nowrap">
            Question {currentQuestionIndex + 1} of {questions.length}
          </span>
        </div>

        {/* Question */}
        <div className="space-y-6">
          <div className="flex items-center space-x-4">
            <span className="bg-gray-200 text-gray-600 font-bold w-8 h-8 flex items-center justify-center rounded-full">
              {currentQuestionIndex + 1}
            </span>
            <h2 className="text-xl md:text-2xl font-semibold text-gray-800">
              {currentQuestion.question}
            </h2>
          </div>

          {/* Options */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {currentQuestion.options.map((option) => (
              <label
                key={option.title}
                className={`option-card bg-white rounded-xl p-4 md:p-6 border-2 ${
                  selectedOption === option.title
                    ? "border-blue-600 shadow-lg"
                    : "border-transparent"
                } transition-all duration-200 ease-in-out cursor-pointer hover:shadow-lg`}
              >
                <input
                  type="radio"
                  name="answer"
                  value={option.title}
                  className="custom-radio hidden"
                  checked={selectedOption === option.title}
                  onChange={() => setSelectedOption(option.title)}
                />
                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <span className="font-bold text-gray-800">{option.title}</span>
                    <p className="text-sm text-gray-500">{option.subtitle}</p>
                  </div>
                  <div
                    className={`w-4 h-4 rounded-full border-2 flex-shrink-0 ${
                      selectedOption === option.title
                        ? "border-blue-600 bg-blue-600"
                        : "border-gray-300"
                    }`}
                  ></div>
                </div>
              </label>
            ))}
          </div>

          {/* Next Button */}
          <div className="flex justify-end pt-4">
            <button
              onClick={handleNext}
              className="bg-blue-600 text-white font-semibold px-8 py-3 rounded-full hover:bg-blue-700 transition-colors shadow-lg"
            >
              {currentQuestionIndex + 1 === questions.length ? "Finish" : "Next"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
