import { useState } from "react";
import { Users, BookOpen, CheckCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion"; // npm install framer-motion

export default function Stats() {
  const [selected, setSelected] = useState(null);

  const stats = [
    {
      label: "Users",
      value: "50,000+",
      icon: Users,
      description:
        "Join our growing community of learners and professionals worldwide.",
    },
    {
      label: "Courses",
      value: "200+",
      icon: BookOpen,
      description:
        "Explore hundreds of career-focused courses tailored to your goals.",
    },
    {
      label: "Tests Completed",
      value: "1M+",
      icon: CheckCircle,
      description:
        "Over a million practice tests taken to boost career readiness.",
    },
  ];

  return (
    <section className="max-w-6xl mx-auto px-6 py-12">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {stats.map((s, i) => {
          const Icon = s.icon;
          return (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="bg-white shadow-md rounded-lg p-6 text-center cursor-pointer hover:shadow-xl transition"
              onClick={() => setSelected(s)}
            >
              {/* Icon inside circle */}
              <div className="flex justify-center mb-4">
                <div className="w-14 h-14 flex items-center justify-center rounded-full bg-blue-100">
                  <Icon className="w-8 h-8 text-blue-600" />
                </div>
              </div>

              {/* Value */}
              <div className="text-3xl font-extrabold text-blue-600">
                {s.value}
              </div>

              {/* Label */}
              <div className="mt-2 text-gray-600 font-medium">{s.label}</div>
            </motion.div>
          );
        })}
      </div>

      {/* Sliding Side Panel */}
      <AnimatePresence>
        {selected && (
          <>
            {/* Dim Background */}
            <motion.div
              className="fixed inset-0 bg-black bg-opacity-40 z-40"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelected(null)}
            />

            {/* Side Panel */}
            <motion.div
              className="fixed top-0 right-0 h-full w-80 bg-white shadow-lg z-50 flex flex-col p-6"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold text-blue-600">
                  {selected.label}
                </h3>
                <button
                  onClick={() => setSelected(null)}
                  className="text-gray-500 hover:text-red-500 text-xl"
                >
                  ✖
                </button>
              </div>

              {/* Icon */}
              <div className="flex justify-center mb-4">
                <div className="w-14 h-14 flex items-center justify-center rounded-full bg-blue-100">
                  <selected.icon className="w-8 h-8 text-blue-600" />
                </div>
              </div>

              {/* Value */}
              <p className="text-2xl font-extrabold text-center mb-2">
                {selected.value}
              </p>

              {/* Description */}
              <p className="text-gray-600 text-center">{selected.description}</p>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
}
