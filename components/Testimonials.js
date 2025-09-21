// components/Testimonials.js
export default function Testimonials() {
  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Software Engineer",
      feedback:
        "The AI recommendations helped me transition from marketing to tech. The career simulations were incredibly insightful!",
      initials: "S",
      color: "bg-blue-500",
      rating: 5,
    },
    {
      name: "Michael Chen",
      role: "Product Manager",
      feedback:
        "The community support is amazing. I found my mentor here and landed my dream job within 6 months!",
      initials: "M",
      color: "bg-green-500",
      rating: 5,
    },
    {
      name: "Emily Rodriguez",
      role: "UX Designer",
      feedback:
        "Career simulations showed me paths I never considered. Now I'm leading design at a Fortune 500 company!",
      initials: "E",
      color: "bg-purple-500",
      rating: 5,
    },
    {
      name: "Raj Patel",
      role: "Data Scientist",
      feedback:
        "The platform gave me clarity in upskilling and finding the right opportunities in AI & ML. Highly recommend!",
      initials: "R",
      color: "bg-red-500",
      rating: 5,
    },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold text-gray-900">
          What Our Users Say
        </h2>
        <p className="mt-2 text-gray-600">
          Join thousands of professionals who've transformed their careers
        </p>

        {/* Force 2x2 grid layout */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="p-6 bg-gray-50 rounded-2xl shadow-md transition transform hover:scale-105 hover:bg-blue-50 hover:shadow-xl"
            >
              {/* Profile */}
              <div className="flex items-center gap-4">
                <div
                  className={`w-12 h-12 flex items-center justify-center rounded-full text-white font-bold ${testimonial.color}`}
                >
                  {testimonial.initials}
                </div>
                <div className="text-left">
                  <h3 className="font-semibold text-gray-900">
                    {testimonial.name}
                  </h3>
                  <p className="text-sm text-gray-500">{testimonial.role}</p>
                </div>
              </div>

              {/* Feedback */}
              <p className="mt-4 text-gray-700 text-left italic">
                "{testimonial.feedback}"
              </p>

              {/* Rating */}
              <div className="mt-4 flex text-yellow-400">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <span key={i}>★</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
