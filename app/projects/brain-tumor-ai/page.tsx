"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Github } from "lucide-react";
import ProjectImage from "@/components/project-image";
import { projects } from "@/lib/portfolio-data";

const project = projects.find(({ slug }) => slug === "brain-tumor-ai")!;

export default function BrainTumorAIPage() {
  return (
    <div className="max-w-4xl w-full">

      {/* ===== BREADCRUMB ===== */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="text-sm text-slate-500 mb-6"
      >
        <Link href="/projects" className="hover:underline">
          Projects
        </Link>
        <span className="mx-2">›</span>
        <span className="text-slate-700">
          {project.title}
        </span>
      </motion.div>

      {/* ===== TITLE (Normalized) ===== */}
      <motion.h1
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
        className="text-2xl font-semibold mb-3"
      >
        {project.title}
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1, duration: 0.6 }}
        className="text-sm text-slate-500 mb-10"
      >
        {project.domain} / {project.year}
      </motion.p>

      {/* ===== OVERVIEW ===== */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        className="mb-12"
      >
        <p className="text-slate-600 leading-relaxed">
          A web platform that takes brain MRI scans through preprocessing, tumour
          segmentation with nnU-Net, anatomy segmentation with SynthSeg, 3D
          reconstruction and report generation. The backend is built with FastAPI
          and the 3D views with Plotly.
        </p>

        <p className="mt-4 text-sm font-medium text-slate-700">
          Research prototype. Not for clinical use.
        </p>
      </motion.section>

      {/* ===== SYSTEM PIPELINE ===== */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.6 }}
        className="mb-14"
      >
        <h2 className="text-lg font-semibold mb-5">
          System Pipeline
        </h2>

        <ul className="list-disc list-inside text-slate-600 space-y-2 text-sm">
          {project.pipeline.map((item, index) => (
            <motion.li
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 + index * 0.08 }}
            >
              {item}
            </motion.li>
          ))}
        </ul>
      </motion.section>

      {/* ===== PREVIEW ===== */}
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7, duration: 0.6 }}
        className="mb-14"
      >
        <div className="rounded-xl overflow-hidden shadow-sm border border-slate-200">
          <ProjectImage project={project} className="w-full object-cover" />
        </div>
        <p className="mt-3 text-xs text-slate-500">
          Illustration of the 2D-to-3D workflow, not output from the platform.
        </p>
      </motion.section>

      {/* ===== REPOSITORY ===== */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.6 }}
        className="mb-10"
      >
        <h2 className="text-lg font-semibold mb-5">
          Repository
        </h2>

        <motion.a
          href="https://github.com/BiswasApurbo/BrainTumorAI"
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ y: -2 }}
          className="inline-flex items-center gap-3 px-5 py-3 rounded-lg border border-slate-300 hover:border-black transition group"
        >
          <Github size={18} />

          <span className="text-sm font-medium">
            View on GitHub
          </span>

          <motion.span
            initial={{ x: 0 }}
            whileHover={{ x: 4 }}
            transition={{ type: "spring", stiffness: 300 }}
            className="text-slate-500 group-hover:text-black"
          >
            →
          </motion.span>
        </motion.a>
      </motion.section>

    </div>
  );
}