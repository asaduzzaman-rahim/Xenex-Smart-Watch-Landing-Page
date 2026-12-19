import { useRef, useState } from "react";
import { smartwatchMedia } from "../data/smartwatchData.js";

export default function CinematicHeroSection({ section, callingSection }) {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [videoError, setVideoError] = useState(false);

  function togglePlayback() {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      video.play().catch(() => setVideoError(true));
    } else {
      video.pause();
    }
  }

  function toggleMuted() {
    const video = videoRef.current;
    if (!video) return;

    video.muted = !video.muted;
    setIsMuted(video.muted);
  }

  return (
    <section
      id={section.id}
      aria-labelledby={`${section.id}-title`}
      className="cinematic-showcase relative isolate flex min-h-[min(100svh,900px)] items-end overflow-hidden px-5 pb-24 pt-32 sm:px-[7%] sm:pb-28"
    >
      <video
        ref={videoRef}
        className="cinematic-showcase__video absolute inset-0 -z-20 h-full w-full object-cover"
        src={section.src}
        poster={smartwatchMedia.productPoster}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onError={() => setVideoError(true)}
      />
      <div className="cinematic-showcase__shade absolute inset-0 -z-10" aria-hidden="true" />

      <div className="relative mx-auto flex w-full max-w-7xl items-end justify-between gap-10">
        <div className="cinematic-showcase__copy max-w-2xl">
          <p className="section-eyebrow">{section.eyebrow}</p>
          <h2 id={`${section.id}-title`} className="mt-5 font-display text-[clamp(3rem,8vw,7.5rem)] font-black leading-[0.91] tracking-[-0.06em]">
            {section.title}
          </h2>
          <p className="mt-6 max-w-xl text-base leading-7 text-white/75 sm:text-lg">
            {section.description}
          </p>
          <div className="cinematic-showcase__calling mt-7 max-w-xl">
            <p className="section-eyebrow">{callingSection.eyebrow}</p>
            <h3 className="mt-2 font-display text-xl font-bold tracking-tight sm:text-2xl">
              {callingSection.title}
            </h3>
            <p className="mt-2 text-sm leading-6 text-white/70 sm:text-base">
              {callingSection.description}
            </p>
            <ul className="mt-4 flex flex-wrap gap-2" aria-label="Calling and design highlights">
              {callingSection.highlights.map((highlight) => (
                <li key={highlight} className="cinematic-showcase__tag">{highlight}</li>
              ))}
            </ul>
          </div>
          <a
            href="#specifications"
            className="mt-8 inline-flex items-center gap-3 rounded-full bg-white px-6 py-3.5 text-sm font-bold text-[#101216] transition hover:bg-white/85"
          >
            Explore the specifications <span aria-hidden="true">↗</span>
          </a>
        </div>

        <div className="cinematic-showcase__controls flex items-center gap-2">
          <button
            type="button"
            onClick={togglePlayback}
            aria-label={isPlaying ? "Pause product video" : "Play product video"}
            className="showcase-control"
          >
            <span aria-hidden="true">{isPlaying ? "Ⅱ" : "▶"}</span>
          </button>
          <button
            type="button"
            onClick={toggleMuted}
            aria-label={isMuted ? "Unmute product video" : "Mute product video"}
            aria-pressed={!isMuted}
            className="showcase-control"
          >
            <span aria-hidden="true">{isMuted ? "♪̸" : "♪"}</span>
          </button>
        </div>
      </div>

      <div className="cinematic-showcase__index absolute bottom-7 left-5 flex items-center gap-3 sm:bottom-9 sm:left-[7%]">
        <span className="h-px w-9 bg-[var(--acc)]" aria-hidden="true" />
        <span className="text-xs font-semibold tracking-[0.18em] text-white/70">01 / 02</span>
      </div>
      {videoError && (
        <p role="status" className="absolute bottom-7 right-5 rounded-full bg-black/70 px-4 py-2 text-xs text-white/80 sm:bottom-9">
          Video playback is unavailable.
        </p>
      )}
    </section>
  );
}
