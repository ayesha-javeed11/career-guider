import { Brain, Map, Users } from "lucide-react"; // npm install lucide-react
import { motion } from "framer-motion"; // npm install framer-motion

export default function Features() {
  const items = [
    {
      title: "AI Recommendations",
      desc: "Personalized guidance tailored to your goals.",
      extra: "Our AI learns from your progress and adapts.",
      icon: Brain,
    },
    {
      title: "Career Simulations",
      desc: "Explore growth paths in a realistic way.",
      extra: "Test different scenarios before making decisions.",
      icon: Map,
    },
    {
      title: "Community",
      desc: "Peer discussion & support for your journey.",
      extra: "Join like-minded learners and professionals.",
      icon: Users,
    },
  ];

  return (
    <section
      id="features"
      className="max-w-6xl mx-auto px-6 py-16 relative"
    >
      <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900">
        Powerful Features
      </h2>
      <p className="text-center text-gray-600 mt-2 max-w-2xl mx-auto">
        Everything you need to navigate your career journey with confidence
      </p>

      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        {items.map((i, idx) => (
          <motion.div
            key={i.title}
            whileHover={{ scale: 1.05, y: -6 }}
            transition={{ type: "spring", stiffness: 300 }}
            className="group relative p-8 rounded-2xl bg-white shadow-md hover:shadow-2xl transition-all"
          >
            {/* Animated Glow Background */}
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-blue-50 to-purple-50 opacity-0 group-hover:opacity-100 transition duration-500"></div>

            {/* Icon */}
            <div className="relative flex items-center justify-center w-14 h-14 rounded-full bg-blue-100 text-blue-600 mx-auto">
              <i.icon className="w-7 h-7" />
            </div>

            {/* Title */}
            <h3 className="relative mt-6 text-lg font-semibold text-gray-900">
              {i.title}
            </h3>

            {/* Description */}
            <p className="relative mt-2 text-gray-600">{i.desc}</p>

            {/* Extra text */}
            <p className="relative mt-3 text-sm text-gray-500">{i.extra}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
