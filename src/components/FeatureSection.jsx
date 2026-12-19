import { motion, useReducedMotion } from "framer-motion";
import { productFeatureHighlights } from "../data/smartwatchData.js";

function FeatureIcon({ name }) {
  const paths = {
    display: <><rect x="4" y="3" width="16" height="18" rx="3" /><path d="M9 17h6M10 6h4" /></>,
    battery: <><path d="M4 8h15v9H4zM19 11h2v3h-2" /><path d="m12 9.5-3 4h3l-1 2.5 4-4h-3l1-2.5Z" /></>,
    calling: <><path d="M6.5 4.5 9 4l2 4-2 1.5a14 14 0 0 0 5.5 5.5L16 13l4 2-.5 2.5a2 2 0 0 1-2.2 1.5A16 16 0 0 1 5 6.7a2 2 0 0 1 1.5-2.2Z" /></>,
    health: <><path d="M3 12h4l2-5 4 10 2-5h6" /></>,
    water: <><path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11Z" /><path d="M9 15a3 3 0 0 0 3 3" /></>,
    sport: <><path d="m13 2-9 12h7l-1 8 10-13h-7z" /></>,
  };

  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name]}
    </svg>
  );
}

export default function FeatureSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="features" className="feature-section section-shell scroll-mt-24 px-5 py-20 sm:px-[7%] sm:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="feature-section__heading">
          <p className="section-eyebrow">Made to keep up</p>
          <h2 className="section-title mt-3 max-w-3xl">Everything you need, at a glance.</h2>
        </div>
        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {productFeatureHighlights.map((feature, index) => (
            <motion.article
              key={feature.title}
              className="feature-card"
              initial={reduceMotion ? false : { opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={reduceMotion ? { duration: 0 } : { duration: 0.55, delay: index * 0.06 }}
            >
              <span className="feature-card__icon">
                <FeatureIcon name={feature.icon} />
              </span>
              <h3 className="mt-7 font-display text-xl font-bold tracking-tight">{feature.title}</h3>
              <p className="mt-3 text-sm leading-6 text-white/60">{feature.description}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
