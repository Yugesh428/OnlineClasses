/* eslint-disable react/no-unescaped-entities */
"use client";

import { useState } from "react";
import { Play, X } from "lucide-react";

interface Testimonial {
  title: string;
  author: string;
  role: string;
  video: string;
  label: string;
}

export default function Testimonials() {
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null);

  const testimonials: Testimonial[] = [
    {
      title: "How EduPro helped me land a senior role",
      author: "Sarah J.",
      role: "Software Engineer",
      label: "CAREER SUCCESS",
      video:
        "https://player.vimeo.com/external/539991807.hd.mp4?s=41bf4404962855f435c694165b371ebcb6afdcbc&profile_id=175",
    },
    {
      title: "Transitioning careers made simple",
      author: "Michael T.",
      role: "Data Analyst",
      label: "CAREER TRANSITION",
      video:
        "https://player.vimeo.com/external/539992210.hd.mp4?s=96a403ae9728f24f804bfb11ea90adc03bcf4207&profile_id=175",
    },
  ];

  return (
    <>
      <section className="bg-blue-light/30 py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Heading */}
          <div className="mb-8 text-center md:mb-10">
            <h2 className="text-2xl font-bold tracking-tight text-primary-blue sm:text-3xl md:text-4xl">
              Hear From Our Students
            </h2>
            <p className="mx-auto mt-2 max-w-2xl text-sm text-gray-500 sm:text-base">
              Real stories from individuals who transformed their careers
              through our platform.
            </p>
          </div>

          {/* Cards */}
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2 lg:gap-6">
            {testimonials.map((item, index) => (
              <div
                key={index}
                className="group overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                {/* Video */}
                <div className="relative aspect-[16/8.7] overflow-hidden bg-gray-200">
                  <video
                    className="h-full w-full object-cover"
                    src={item.video}
                    muted
                    loop
                    playsInline
                    preload="metadata"
                  />
                  {/* Dark overlay */}
                  <div className="absolute inset-0 bg-black/10 transition-all duration-300 group-hover:bg-black/20" />

                  {/* Play Button */}
                  <button
                    type="button"
                    onClick={() => setSelectedVideo(item.video)}
                    aria-label={`Play ${item.title}`}
                    className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-xl transition-all duration-300 hover:scale-110 active:scale-95"
                  >
                    <Play
                      size={18}
                      className="ml-0.5 fill-primary-blue text-primary-blue"
                    />
                  </button>

                  {/* Label */}
                  <div className="absolute bottom-2 right-2 rounded bg-black/60 px-2 py-1 text-[9px] font-medium tracking-wide text-white backdrop-blur-sm">
                    {item.label}
                  </div>
                </div>

                {/* Content */}
                <div className="px-4 py-3">
                  <h3 className="text-[13px] font-medium leading-5 text-gray-800 sm:text-sm">
                    "{item.title}"
                  </h3>
                  <p className="mt-0.5 text-[10px] text-gray-500">
                    {item.author}, {item.role}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Video Modal */}
      {selectedVideo && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setSelectedVideo(null)}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-xl bg-black shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setSelectedVideo(null)}
              className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black/70 text-white transition hover:bg-black"
              aria-label="Close video"
            >
              <X size={20} />
            </button>

            {/* Video */}
            <video
              src={selectedVideo}
              controls
              autoPlay
              playsInline
              className="aspect-video w-full"
            />
          </div>
        </div>
      )}
    </>
  );
}
