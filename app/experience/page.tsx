"use client";

import { motion } from "framer-motion";

const experience = [
  {
    role: "ML Engineer",
    organisation: "Robo Tech Valley, Bangladesh",
    dates: "October 2026 – Present",
  },
  {
    role: "AI/ML Intern",
    organisation: "Robo Tech Valley, Bangladesh",
    dates: "May 2026 – August 2026",
  },
  {
    role: "ML Intern",
    organisation: "DataKothon Research Lab",
    dates: "June 2025 – August 2025",
  },
];

export default function ExperiencePage() {
  return (
    <div className="max-w-4xl">

      {/* ===== PAGE TITLE ===== */}
      <motion.h2
        initial={{ opacity: 0, x: -40 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-2xl font-semibold mb-12"
      >
        Experience
      </motion.h2>

      <div className="space-y-12">
        {experience.map((item, index) => (
          <motion.div
            key={item.role}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            viewport={{ once: true }}
            className={`group pl-6 py-3 transition-all duration-300 hover:bg-slate-50 hover:shadow-sm ${
              index === 0
                ? "border-l-4 border-black"
                : "border-l-2 border-slate-300 hover:border-black"
            }`}
          >
            <h3 className="text-lg font-semibold group-hover:text-black transition">
              {item.role}
            </h3>

            <p className="text-sm text-slate-500">{item.organisation}</p>

            <p
              className={`text-sm font-medium mt-1 ${
                index === 0 ? "text-black" : "text-slate-700"
              }`}
            >
              {item.dates}
            </p>
          </motion.div>
        ))}
      </div>

    </div>
  );
}
