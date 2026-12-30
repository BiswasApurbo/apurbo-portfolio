"use client";

import { motion } from "framer-motion";
import { Download, ExternalLink, FileText } from "lucide-react";

export default function ResumePage() {
  return (
    <div className="max-w-5xl w-full">
      <motion.div
        initial={{ opacity: 0, x: -40 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="mb-10"
      >
        <h2 className="text-2xl font-semibold">Resume</h2>
        <p className="text-slate-600 leading-relaxed mt-4 max-w-3xl">
          A compact view of my academic background, research output, reviewer
          service, technical strengths, and applied AI project experience.
        </p>
      </motion.div>

      <motion.section
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="mb-10"
      >
        <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm max-w-2xl">
          <div className="mb-5 inline-flex rounded-lg bg-slate-950 p-2 text-white">
            <FileText size={18} />
          </div>

          <h3 className="text-lg font-semibold">Europass CV</h3>
          <p className="text-sm text-slate-600 leading-relaxed mt-3">
            One-page Europass CV covering education, work experience,
            publications, projects, awards and skills.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <motion.a
              href="/Resume.pdf"
              download="Apurbo_Biswas_Europass_CV.pdf"
              whileHover={{ y: -2 }}
              className="inline-flex items-center gap-2 rounded-lg bg-slate-950 px-5 py-3 text-sm font-medium text-white hover:bg-slate-800 transition"
            >
              <Download size={16} />
              Download PDF
            </motion.a>

            <motion.a
              href="/Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -2 }}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-5 py-3 text-sm font-medium text-slate-700 hover:border-slate-950 transition"
            >
              <ExternalLink size={16} />
              Open in new tab
            </motion.a>
          </div>
        </div>
      </motion.section>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15, duration: 0.6 }}
        viewport={{ once: true }}
        className="w-full h-[950px] border border-slate-200 rounded-lg overflow-hidden shadow-sm bg-white"
      >
        <iframe
          src="/Resume.pdf"
          className="w-full h-full"
          title="Resume"
        />
      </motion.div>
    </div>
  );
}
