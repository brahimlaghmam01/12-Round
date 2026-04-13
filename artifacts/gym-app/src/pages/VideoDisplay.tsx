import React, { useState, useRef } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

type Video = {
  id: string;
  title: string;
};

const videos: Video[] = [
  { id: "dQw4w9WgXcQ", title: "Workout 1 - Warm Up" },
  { id: "3JZ_D3ELwOQ", title: "Workout 2 - Strength" },
  { id: "L_jWHffIx5E", title: "Workout 3 - Cardio Blast" },
  { id: "dQw4w9WgXcQ", title: "Workout 4 - Boxing" },
  { id: "3JZ_D3ELwOQ", title: "Workout 5 - Endurance" },
  { id: "L_jWHffIx5E", title: "Workout 6 - Recovery" },
];

const CoachVideos: React.FC = () => {
  const [activeVideo, setActiveVideo] = useState<string>(videos[0].id);
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (!scrollRef.current) return;

    const amount = 320;

    scrollRef.current.scrollBy({
      left: direction === "left" ? -amount : amount,
      behavior: "smooth",
    });
  };

  return (
    <section className="bg-black text-white py-16 px-6">

      {/* TITLE */}
      <h2 className="text-center text-4xl md:text-5xl font-black uppercase mb-10">
        Coach Training <span className="text-amber-400">Videos</span>
      </h2>

      {/* MAIN VIDEO */}
      <div className="flex justify-center mb-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-5xl"
        >
          <div className="rounded-2xl overflow-hidden border border-white/10 shadow-[0_0_60px_rgba(0,0,0,0.8)]">
            <iframe
              className="w-full h-[500px] md:h-[600px]"
              src={`https://www.youtube.com/embed/${activeVideo}`}
              title="Coach Video"
              allowFullScreen
            />
          </div>
        </motion.div>
      </div>

      {/* CAROUSEL WRAPPER */}
      <div className="max-w-6xl mx-auto relative">

        {/* LEFT BUTTON */}
        <button
          onClick={() => scroll("left")}
          className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-black/70 hover:bg-black text-white p-2 rounded-full"
        >
          <ChevronLeft />
        </button>

        {/* RIGHT BUTTON */}
        <button
          onClick={() => scroll("right")}
          className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-black/70 hover:bg-black text-white p-2 rounded-full"
        >
          <ChevronRight />
        </button>

        {/* SCROLL AREA */}
        <div
          ref={scrollRef}
          className="flex gap-5 overflow-x-auto scroll-smooth px-10 py-4 no-scrollbar"
        >

          {videos.map((video, index) => {
            const isActive = activeVideo === video.id;

            return (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05 }}
                onClick={() => setActiveVideo(video.id)}
                className={`min-w-[260px] cursor-pointer rounded-2xl overflow-hidden border transition-all ${
                  isActive
                    ? "border-amber-400 shadow-[0_0_30px_rgba(251,191,36,0.35)]"
                    : "border-white/10"
                }`}
              >
                {/* IMAGE */}
                <div className="relative">
                  <img
                    src={`https://img.youtube.com/vi/${video.id}/hqdefault.jpg`}
                    alt={video.title}
                    className="w-full h-40 object-cover"
                  />

                  <div className="absolute inset-0 bg-black/30 hover:bg-black/10 transition" />

                  {isActive && (
                    <div className="absolute top-2 right-2 text-[10px] bg-amber-400 text-black px-2 py-1 rounded-full font-bold">
                      PLAYING
                    </div>
                  )}
                </div>

                {/* TITLE */}
                <div className="p-3 bg-[#111]">
                  <p className={`text-xs font-bold uppercase ${
                    isActive ? "text-amber-400" : "text-white"
                  }`}>
                    {video.title}
                  </p>
                </div>

              </motion.div>
            );
          })}

        </div>
      </div>
    </section>
  );
};

export default CoachVideos;