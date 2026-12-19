import { smartwatch, smartwatchMedia } from "../data/smartwatchData.js";

export default function Hero({ activePanel, onPanelChange }) {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="hero-stage relative flex min-h-[720px] flex-col justify-center gap-10 overflow-hidden px-[7%] pb-12 pt-28 lg:min-h-[90svh] lg:flex-row lg:items-center lg:justify-between lg:pt-20"
    >
      <video
        className="hero-background-video absolute inset-0 z-0 h-full w-full object-cover"
        src={smartwatchMedia.heroBackground}
        poster={smartwatchMedia.productPoster}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
      />
      <div className="hero-video-overlay pointer-events-none absolute inset-0 z-[1]" aria-hidden="true" />
      <div className="hero-grid pointer-events-none absolute inset-0 z-[2]" aria-hidden="true" />
      <div className="relative z-10 flex max-w-lg flex-col gap-5 lg:w-[30%]">
        <p className="section-eyebrow">{smartwatch.name} / {smartwatch.productName}</p>
        <h1
          id="hero-title"
          className="font-display text-[clamp(2.8rem,6.4vw,6.2rem)] font-black italic leading-[0.92] tracking-[-0.045em]"
        >
          <span className="block text-white/55">{smartwatch.hero.headline[0]}</span>
          <span className="block">{smartwatch.hero.headline.slice(1).join(" ")}</span>
        </h1>
        <p className="max-w-[42ch] leading-7 text-white/70">{smartwatch.hero.description}</p>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => onPanelChange("features")}
            className="rounded-full bg-[var(--acc)] px-6 py-3 font-bold text-[var(--acc-ink)] transition hover:brightness-110"
          >
            {smartwatch.hero.primaryCta}
          </button>
          <button
            type="button"
            onClick={() => onPanelChange("specs")}
            className="rounded-full border border-white/25 px-6 py-3 text-sm font-semibold transition hover:border-[var(--acc)] hover:text-[var(--acc)]"
          >
            {smartwatch.hero.secondaryCta}
          </button>
        </div>
      </div>

      <div className="relative z-10 grid grid-cols-2 gap-3 self-end lg:w-[26%] lg:grid-cols-1 lg:self-center">
        {smartwatch.highlights.map((highlight, index) => (
          <button
            key={highlight.label}
            type="button"
            onClick={() => onPanelChange(index === 1 ? "features" : "specs")}
            aria-pressed={activePanel === (index === 1 ? "features" : "specs")}
            className="hero-panel-card rounded-xl border border-[var(--line)] bg-[var(--glass)] p-4 text-left backdrop-blur transition hover:-translate-y-1 hover:border-[var(--acc)]"
          >
            <span className="block font-display text-3xl font-black italic text-[var(--acc)]">
              {highlight.value}
            </span>
            <span className="mt-1 block text-sm text-white/75">{highlight.label}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
