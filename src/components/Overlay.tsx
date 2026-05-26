"use client";

import { motion, useTransform, MotionValue } from "framer-motion";

interface OverlayProps {
  scrollYProgress: MotionValue<number>;
}

export default function Overlay({ scrollYProgress }: OverlayProps) {

  // Section 1: 0% to 20% scroll - Center
  const s1Opacity = useTransform(scrollYProgress, [0, 0.15, 0.22], [1, 1, 0]);
  const s1Scale = useTransform(scrollYProgress, [0, 0.22], [1, 0.9]);
  const s1Y = useTransform(scrollYProgress, [0, 0.22], [0, -60]);

  // Section 2: 52% scroll (Fades in at 45%, peak at 52%, fades out at 68%)
  const s2Opacity = useTransform(scrollYProgress, [0.45, 0.52, 0.62, 0.68], [0, 1, 1, 0]);
  const s2Y = useTransform(scrollYProgress, [0.45, 0.52, 0.62, 0.68], [40, 0, 0, -40]);

  // Section 3: 85% scroll (Fades in at 70%, peak at 85%, remains fully visible at 100%)
  const s3Opacity = useTransform(scrollYProgress, [0.7, 0.85, 1.0], [0, 1, 1]);
  const s3Y = useTransform(scrollYProgress, [0.7, 0.85, 1.0], [40, 0, 0]);

  return (
    <div className="absolute inset-0 z-10 pointer-events-none">
      {/* Sticky viewport content */}
      <div className="sticky top-0 left-0 w-full h-screen overflow-hidden">
        
        {/* Section 1: Centered */}
        <motion.div
          style={{ opacity: s1Opacity, scale: s1Scale, y: s1Y }}
          className="absolute inset-0 flex flex-col items-center justify-center text-center px-6"
        >
          <div className="max-w-4xl space-y-4">
            <h1 className="text-5xl md:text-8xl font-bold tracking-tight text-white uppercase select-none">
              AYSHA FIDHA
            </h1>
            <p className="text-lg md:text-2xl font-light tracking-wide text-zinc-300 max-w-2xl mx-auto">
              Full-Stack Developer & AI Specialist engineering performant, interactive, and visually striking web solutions.
            </p>
          </div>
        </motion.div>

        {/* Section 2: Left Aligned */}
        <motion.div
          style={{ opacity: s2Opacity, y: s2Y }}
          className="absolute inset-y-0 left-0 w-full md:w-1/2 flex flex-col justify-center px-8 md:px-24"
        >
          <div className="max-w-lg space-y-6">
            <div className="w-8 h-[1px] bg-zinc-400" />
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-white uppercase select-none leading-none">
              I CRAFT FLUID <br />
              FRONTENDS.
            </h2>
            <p className="text-base md:text-lg font-light leading-relaxed text-zinc-400">
              Building interactive user experiences using React, Vite, Tailwind CSS, and Framer Motion. Displaying dynamic data-rich panels with Recharts dashboards and micro-animations.
            </p>
          </div>
        </motion.div>

        {/* Section 3: Right Aligned */}
        <motion.div
          style={{ opacity: s3Opacity, y: s3Y }}
          className="absolute inset-y-0 right-0 w-full md:w-1/2 flex flex-col justify-center items-end px-8 md:px-24 text-right"
        >
          <div className="max-w-lg space-y-6 flex flex-col items-end">
            <div className="w-8 h-[1px] bg-zinc-400" />
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-white uppercase select-none leading-none">
              API DESIGN & <br />
              INTELLIGENT AI.
            </h2>
            <p className="text-base md:text-lg font-light leading-relaxed text-zinc-400 max-w-md">
              Constructing robust FastAPI architectures, SQLAlchemy ORM databases, and AI configurations incorporating vector storage in ChromaDB/FAISS and semantic search models.
            </p>
          </div>
        </motion.div>

      </div>
    </div>
  );
}
