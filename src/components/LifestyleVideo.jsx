import { smartwatch, smartwatchMedia } from "../data/smartwatchData.js";

export default function LifestyleVideo() {
  return (
    <section
      id="lifestyle"
      className="lifestyle-section relative isolate flex min-h-[min(78svh,780px)] items-center overflow-hidden px-5 sm:px-[7%]"
      aria-labelledby="lifestyle-title"
    >
      <video
        className="video-media absolute inset-0 -z-20 h-full w-full object-cover"
        src={smartwatchMedia.lifestyleBackground}
        poster={smartwatchMedia.productPoster}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
      />
      <div className="lifestyle-section__overlay absolute inset-0 -z-10" aria-hidden="true" />
      <div className="mx-auto w-full max-w-7xl py-24 sm:py-32">
        <p className="section-eyebrow">03 / {smartwatch.lifestyle.eyebrow}</p>
        <h2 id="lifestyle-title" className="section-title mt-4 max-w-3xl">
          {smartwatch.lifestyle.title}
        </h2>
        <p className="mt-5 max-w-xl leading-7 text-white/75">{smartwatch.lifestyle.description}</p>
        <a
          href="#features"
          className="mt-8 inline-flex items-center gap-3 rounded-full bg-[var(--acc)] px-6 py-3.5 font-bold text-[var(--acc-ink)] transition hover:brightness-110"
        >
          {smartwatch.lifestyle.cta} <span aria-hidden="true">↗</span>
        </a>
      </div>
    </section>
  );
}
