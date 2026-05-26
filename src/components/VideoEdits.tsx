"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Play, X, Film, Volume2, VolumeX } from "lucide-react";
import { useState, useRef } from "react";

interface VideoEdit {
  id: string;
  title: string;
  category: string;
  src: string;
  description: string;
}

const VIDEOS: VideoEdit[] = [
  {
    id: "01",
    title: "Cinematic Pacing",
    category: "VIDEO EDITING & GRADE",
    src: "/videos/WhatsApp Video 2026-05-26 at 8.02.07 PM.mp4",
    description: "Atmospheric narrative edit focusing on color matching, visual rhythm, and sound integration.",
  },
  {
    id: "02",
    title: "Sound Choreography",
    category: "AUDIO-VISUAL SYNC",
    src: "/videos/WhatsApp Video 2026-05-26 at 8.02.39 PM.mp4",
    description: "Rhythmic compilation syncopating hard beats with visual transitions and motion dynamics.",
  },
  {
    id: "03",
    title: "Creative Sequence",
    category: "EXPERIMENTAL MOTION",
    src: "/videos/WhatsApp Video 2026-05-26 at 8.06.14 PM.mp4",
    description: "Experimental narrative exploring visual loops, transitions, and text animations.",
  },
  {
    id: "04",
    title: "Dynamic Promos",
    category: "MOTION DESIGN & TITLES",
    src: "/videos/WhatsApp Video 2026-05-26 at 8.06.31 PM.mp4",
    description: "High-energy commercial sequence utilizing fast cuts and typographic overlay systems.",
  },
  {
    id: "05",
    title: "Visual Identity Reel",
    category: "CREATIVE PRODUCTION",
    src: "/videos/WhatsApp Video 2026-05-26 at 8.15.12 PM.mp4",
    description: "Curated motion reel compiling various title designs and aesthetic sequences.",
  },
];

export default function VideoEdits() {
  const [activeVideo, setActiveVideo] = useState<VideoEdit | null>(null);
  const [isMuted, setIsMuted] = useState(false);
  const videoRefs = useRef<{ [key: string]: HTMLVideoElement | null }>({});

  const handleMouseEnter = (id: string) => {
    const video = videoRefs.current[id];
    if (video) {
      video.play().catch(() => {});
    }
  };

  const handleMouseLeave = (id: string) => {
    const video = videoRefs.current[id];
    if (video) {
      video.pause();
      // Reset to beginning to keep hover start fresh
      video.currentTime = 0;
    }
  };

  return (
    <section className="relative min-h-screen w-full bg-[#030303] text-white py-32 px-6 md:px-12 lg:px-24 z-20">
      {/* Visual boundary line */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-zinc-800 to-transparent" />
      
      <div className="max-w-7xl mx-auto space-y-20">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-6">
          <div className="space-y-4">
            <span className="text-xs font-mono tracking-[0.3em] text-zinc-500 uppercase flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
              Creative Motion Works
            </span>
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight uppercase">
              MOTION ARCHIVE
            </h2>
          </div>
          <p className="text-zinc-400 max-w-sm text-sm font-light leading-relaxed">
            A showcase of video productions and sound choreographies. Hover over cards to preview clips, and click to view full screen.
          </p>
        </div>

        {/* Video Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {VIDEOS.map((video, idx) => (
            <motion.div
              key={video.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
              onMouseEnter={() => handleMouseEnter(video.id)}
              onMouseLeave={() => handleMouseLeave(video.id)}
              onClick={() => setActiveVideo(video)}
              className="group relative rounded-2xl p-6 glass-card overflow-hidden cursor-pointer flex flex-col justify-between min-h-[420px]"
            >
              {/* Video Preview Container */}
              <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-black/60 border border-zinc-900 group-hover:border-zinc-800/80 transition-colors">
                <video
                  ref={(el) => {
                    videoRefs.current[video.id] = el;
                  }}
                  src={video.src}
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity duration-500"
                />
                
                {/* Play Button Overlay */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="w-12 h-12 rounded-full bg-black/80 border border-zinc-800 flex items-center justify-center opacity-100 group-hover:opacity-0 transition-opacity duration-300">
                    <Play size={18} className="text-white fill-white translate-x-[1px]" />
                  </div>
                </div>
              </div>

              {/* Title / Description */}
              <div className="space-y-4 pt-6 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <span className="text-[10px] font-mono text-zinc-500 tracking-wider block">
                    {video.category}
                  </span>
                  <h3 className="text-xl font-bold uppercase text-white group-hover:text-zinc-200 transition-colors">
                    {video.title}
                  </h3>
                  <p className="text-zinc-400 font-light text-xs leading-relaxed">
                    {video.description}
                  </p>
                </div>

                {/* Footer card info */}
                <div className="pt-4 border-t border-zinc-900/60 flex justify-between items-center text-xs font-mono text-zinc-500">
                  <span className="flex items-center gap-1">
                    <Film size={12} />
                    <span>0{video.id}</span>
                  </span>
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    Watch Full Video
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox / Video Modal */}
      <AnimatePresence>
        {activeVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4 md:p-10"
          >
            {/* Close trigger area */}
            <div className="absolute inset-0" onClick={() => setActiveVideo(null)} />
            
            <div className="relative z-10 w-full max-w-4xl bg-zinc-950 border border-zinc-900 rounded-2xl overflow-hidden flex flex-col shadow-2xl">
              
              {/* Modal header bar */}
              <div className="p-4 border-b border-zinc-900 flex justify-between items-center bg-zinc-950/80 backdrop-blur-md">
                <div>
                  <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">
                    {activeVideo.category}
                  </span>
                  <h4 className="text-lg font-bold uppercase tracking-wider text-white">
                    {activeVideo.title}
                  </h4>
                </div>
                <div className="flex items-center gap-3">
                  {/* Mute toggle button */}
                  <button
                    onClick={() => setIsMuted(!isMuted)}
                    className="p-2 border border-zinc-900 hover:border-zinc-800 rounded bg-zinc-900/40 text-zinc-400 hover:text-white transition-colors"
                  >
                    {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
                  </button>
                  {/* Close button */}
                  <button
                    onClick={() => setActiveVideo(null)}
                    className="p-2 border border-zinc-900 hover:border-zinc-800 rounded bg-zinc-900/40 text-zinc-400 hover:text-white transition-colors"
                  >
                    <X size={16} />
                  </button>
                </div>
              </div>

              {/* Video container */}
              <div className="relative w-full aspect-video bg-black flex items-center justify-center">
                <video
                  src={activeVideo.src}
                  autoPlay
                  controls
                  muted={isMuted}
                  className="w-full h-full object-contain"
                />
              </div>

              {/* Modal description footer */}
              <div className="p-6 bg-zinc-950/40 border-t border-zinc-900 text-sm font-light text-zinc-400">
                {activeVideo.description}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
