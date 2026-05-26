"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import React from "react";

const GithubIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const ReactIcon = () => (
  <svg viewBox="-11.5 -10.23174 23 20.46348" className="w-8 h-8 md:w-10 md:h-10 text-[#00d8ff] fill-none stroke-current" strokeWidth="1">
    <circle r="2.05" fill="currentColor"/>
    <ellipse rx="11" ry="4.2"/>
    <ellipse rx="11" ry="4.2" transform="rotate(60)"/>
    <ellipse rx="11" ry="4.2" transform="rotate(120)"/>
  </svg>
);

const PythonIcon = () => (
  <svg viewBox="0 0 24 24" className="w-8 h-8 md:w-10 md:h-10 text-[#306998]" fill="currentColor">
    <path d="M11.93 2.01c-3.15 0-2.95 1.37-2.95 1.37v1.43h3.01v.43H7.87s-1.37-.16-1.37 3.01v2.12H5.07c-3.15 0-2.95 2.95-2.95 2.95v3.15s-.27 2.95 2.95 2.95h1.43v-2.02c0-1.89 1.54-3.43 3.43-3.43h3.43v-1.43c0-3.15-2.95-2.95-2.95-2.95H9.07v-.43h3.01s1.37 0 1.37-1.37V3.38s.16-1.37-1.52-1.37z" fill="#306998"/>
    <path d="M12.07 21.99c3.15 0 2.95-1.37 2.95-1.37v-1.43h-3.01v-.43h4.12s1.37.16 1.37-3.01v-2.12h1.43c3.15 0 2.95-2.95 2.95-2.95v-3.15s.27-2.95-2.95-2.95h-1.43v2.02c0 1.89-1.54 3.43-3.43 3.43h-3.43v1.43c0 3.15 2.95 2.95 2.95 2.95h1.43v.43h-3.01s-1.37 0-1.37 1.37v3.01s-.16 1.37 1.52 1.37z" fill="#ffd43b"/>
  </svg>
);

const FastAPIIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8 md:w-10 md:h-10 text-[#009688]">
    <path strokeLinecap="round" strokeLinejoin="round" d="m3.75 13.5 10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75Z" fill="currentColor" fillOpacity="0.2" />
  </svg>
);

const PostgresIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8 md:w-10 md:h-10 text-[#336791]">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 2a10 10 0 0 0-10 10c0 4.13 2.5 7.68 6.07 9.17.27-.6.54-1.22.8-1.85-.36-.18-.7-.41-1-.69-.9-.81-1.37-1.92-1.37-3.13 0-2.48 2.02-4.5 4.5-4.5s4.5 2.02 4.5 4.5c0 1.21-.47 2.32-1.37 3.13-.3.28-.64.51-1 .69.26.63.53 1.25.8 1.85C19.5 19.68 22 16.13 22 12A10 10 0 0 0 12 2z" fill="currentColor" fillOpacity="0.1" />
  </svg>
);

const TailwindIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8 md:w-10 md:h-10 text-[#38bdf8]">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25" />
  </svg>
);

const DatabaseIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8 md:w-10 md:h-10 text-[#3ecf8e]">
    <ellipse cx="12" cy="5" rx="9" ry="3" fill="currentColor" fillOpacity="0.1" />
    <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
    <path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3" />
  </svg>
);

const JavaIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8 md:w-10 md:h-10 text-orange-400">
    <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M5 10.5h14v2a4 4 0 01-4 4H9a4 4 0 01-4-4v-2z" fill="currentColor" fillOpacity="0.1" />
    <path d="M12 3v4" strokeLinecap="round" />
  </svg>
);

const CppIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8 md:w-10 md:h-10 text-blue-500">
    <path d="M12 2L2 7v10l10 5 10-5V7L12 2z" strokeLinecap="round" strokeLinejoin="round" fill="currentColor" fillOpacity="0.1" />
    <path d="M8 12h8M12 8v8" strokeLinecap="round" />
  </svg>
);

const TECHNOLOGIES = [
  { name: "React", icon: ReactIcon },
  { name: "Python", icon: PythonIcon },
  { name: "FastAPI", icon: FastAPIIcon },
  { name: "PostgreSQL", icon: PostgresIcon },
  { name: "Tailwind CSS", icon: TailwindIcon },
  { name: "ChromaDB / FAISS", icon: DatabaseIcon },
  { name: "Java", icon: JavaIcon },
  { name: "C++", icon: CppIcon },
];

interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  tags: string[];
  demoUrl: string;
  repoUrl: string;
}

const PROJECTS: Project[] = [
  {
    id: "01",
    title: "SeekRight",
    category: "LLM / RETRIEVAL-AUGMENTED GENERATION",
    description: "A RAG-based learning system that processes 100+ YouTube lecture links to extract audio using OpenAI Whisper, generate transcripts with 95% accuracy, and enable hallucination-free semantic search using FAISS vector indexing.",
    tags: ["Python", "FastAPI", "ReactJS", "OpenAI Whisper", "FAISS", "PostgreSQL"],
    demoUrl: "",
    repoUrl: "https://github.com/Aysha1313/SeekRight",
  },
  {
    id: "02",
    title: "Meeting-Intelligence",
    category: "TRANSCRIPT INTEL / GENERATIVE AI",
    description: "An automated transcript analyzer converting raw meeting notes (.txt/.vtt) into structured decisions and action items, featuring a contextual chatbot grounded in vector search using ChromaDB.",
    tags: ["Python", "FastAPI", "ReactJS", "ChromaDB", "PostgreSQL", "LLM"],
    demoUrl: "https://www.loom.com/share/9b2abd77b4d443fd93ce994eb92aa7ba",
    repoUrl: "https://github.com/Aysha1313/Meeting-Intelligence-hub",
  },
  {
    id: "03",
    title: "MoodMuse",
    category: "RECOMMENDATION SHADER ENGINE",
    description: "A multilingual, mood-aware recommendations tool analyzing user emotional text inputs and serving localized suggestions. Built with custom text analysis supporting English, Malayalam, Hindi, Tamil, Telugu, and Kannada.",
    tags: ["Python", "ReactJS", "MySQL", "Sentiment Analysis"],
    demoUrl: "",
    repoUrl: "https://github.com/Aysha1313/MoodMuse",
  },
];

export default function Projects() {
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty("--mouse-x", `${x}px`);
    e.currentTarget.style.setProperty("--mouse-y", `${y}px`);
  };

  return (
    <section className="relative min-h-screen w-full bg-[#030303] text-white py-32 px-6 md:px-12 lg:px-24 z-20">
      {/* Structural layout decorations */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-zinc-800 to-transparent" />
      
      <div className="max-w-7xl mx-auto space-y-20">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-6">
          <div className="space-y-4">
            <span className="text-xs font-mono tracking-[0.3em] text-zinc-500 uppercase flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-white rounded-full" />
              Selected Portfolio Work
            </span>
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight uppercase">
              FEATURED PROJECTS
            </h2>
          </div>
          <p className="text-zinc-400 max-w-sm text-sm font-light leading-relaxed">
            A small collection of digital experiences built at the intersection of creative frontend design and core web engineering.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
              onMouseMove={handleMouseMove}
              className="group relative rounded-2xl p-8 glass-card overflow-hidden cursor-default flex flex-col justify-between min-h-[380px]"
            >
              {/* Radial gradient hover light */}
              <div 
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{
                  background: `radial-gradient(500px circle at var(--mouse-x, 0px) var(--mouse-y, 0px), rgba(255, 255, 255, 0.04), transparent 80%)`,
                }}
              />
              
              {/* Card top details */}
              <div className="space-y-6">
                <div className="flex justify-between items-start">
                  <span className="text-xs font-mono text-zinc-600 tracking-wider">
                    {project.category}
                  </span>
                  <span className="text-xs font-mono text-zinc-500 border border-zinc-800 rounded-full px-3 py-1">
                    {project.id}
                  </span>
                </div>
                
                <div className="space-y-3">
                  <h3 className="text-2xl md:text-3xl font-bold tracking-wide uppercase text-white group-hover:text-zinc-200 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-zinc-400 font-light text-sm leading-relaxed">
                    {project.description}
                  </p>
                </div>
              </div>

              {/* Card bottom details */}
              <div className="space-y-6 pt-8">
                {/* Tech tags */}
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span 
                      key={tag}
                      className="text-[10px] font-mono bg-zinc-950 border border-zinc-800/60 rounded px-2.5 py-1 text-zinc-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="h-[1px] bg-zinc-900 w-full" />

                {/* Interaction links */}
                <div className="flex justify-between items-center text-sm font-mono">
                  <div className="flex gap-4">
                    <a 
                      href={project.repoUrl} 
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-zinc-500 hover:text-white transition-colors py-1 group/link"
                    >
                      <GithubIcon className="w-3.5 h-3.5" />
                      <span>Code</span>
                    </a>
                    {project.demoUrl && (
                      <a 
                        href={project.demoUrl} 
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 text-zinc-500 hover:text-white transition-colors py-1"
                      >
                        <ExternalLink size={14} />
                        <span>Live Demo</span>
                      </a>
                    )}
                  </div>

                  {project.demoUrl && (
                    <a 
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 text-white opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-2 group-hover:translate-x-0"
                    >
                      <span>Watch Demo</span>
                      <ArrowUpRight size={16} />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Visual boundary line */}
        <div className="h-[1px] bg-gradient-to-r from-transparent via-zinc-800/40 to-transparent my-24 w-full" />

        {/* Technologies Grid */}
        <div className="space-y-12 text-center pt-4">
          <div className="space-y-4">
            <span className="text-xs font-mono tracking-[0.3em] text-zinc-500 uppercase flex items-center justify-center gap-2">
              <span className="w-1.5 h-1.5 bg-white rounded-full" />
              Core Tech Toolkit
            </span>
            <h3 className="text-3xl md:text-5xl font-bold tracking-tight uppercase">
              Technologies
            </h3>
          </div>
          
          <div className="flex flex-wrap justify-center items-center gap-4 md:gap-6 pt-4 max-w-4xl mx-auto">
            {TECHNOLOGIES.map((tech, idx) => {
              const Icon = tech.icon;
              return (
                <motion.div
                  key={tech.name}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                  whileHover={{ scale: 1.08 }}
                  className="group relative w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-zinc-950/60 border border-zinc-900/60 hover:border-zinc-800/80 flex items-center justify-center transition-all duration-300 shadow-lg cursor-pointer"
                  title={tech.name}
                >
                  <Icon />
                  
                  {/* Tooltip glow */}
                  <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-10 transition-opacity duration-300 bg-white blur-md" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
