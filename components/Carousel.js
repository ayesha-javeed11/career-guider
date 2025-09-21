"use client";
import { useState, useEffect } from "react";
import Image from "next/image";

export default function Carousel() {
  const slides = [
    { title: "Students Learning Online", img: "/images/online_learning.jpg" },
    { title: "Career Simulation Dashboards", img: "/images/dashboard.png" },
    { title: "AI-guided Recommendations", img: "/images/ai-generated.jpg" },
    { title: "Community & Teamwork", img: "/images/community_teamwork.jpg" },
  ];

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const goToSlide = (index) => setCurrent(index);
  const nextSlide = () => setCurrent((prev) => (prev + 1) % slides.length);
  const prevSlide = () =>
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);

  return (
    <section className="max-w-6xl mx-auto px-6 py-10">
      <div className="relative overflow-hidden rounded-xl shadow-lg">
        {/* Slides */}
        <div
          className="flex transition-transform duration-700"
          style={{ transform: `translateX(-${current * 100}%)` }}
        >
          {slides.map((s, index) => (
            <div
              key={index}
              className="min-w-full h-72 relative flex items-center justify-center bg-gray-100"
            >
              <Image
                src={s.img}
                alt={s.title}
                fill
                sizes="(max-width: 768px) 100vw, 600px"
                priority={index === 0}
                className="object-cover"
              />
              <div className="absolute bottom-4 left-4 bg-black/50 text-white px-3 py-1 rounded-md text-sm">
                {s.title}
              </div>
            </div>
          ))}
        </div>

        {/* Prev/Next buttons */}
        <button
          onClick={prevSlide}
          className="absolute top-1/2 left-3 -translate-y-1/2 bg-black/40 text-white px-3 py-2 rounded-full hover:bg-black/70"
        >
          ‹
        </button>
        <button
          onClick={nextSlide}
          className="absolute top-1/2 right-3 -translate-y-1/2 bg-black/40 text-white px-3 py-2 rounded-full hover:bg-black/70"
        >
          ›
        </button>

        {/* Dots */}
        <div className="absolute bottom-3 w-full flex justify-center space-x-2">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-3 h-3 rounded-full ${
                current === index ? "bg-white" : "bg-gray-400"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
