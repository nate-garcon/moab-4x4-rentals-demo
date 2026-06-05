import { motion } from 'framer-motion';

const tiers = [
  {
    name: 'Trail Starter',
    price: '$189',
    unit: '/ day',
    blurb: 'A self-drive rig for first-timers ready to taste the slickrock.',
    features: ['4-door Jeep or 2-seat UTV', '150 trail miles included', 'Marked map + GPS route', 'Helmet & safety gear', 'In-town pickup'],
    cta: 'Select Starter',
    featured: false,
  },
  {
    name: 'Backcountry',
    price: '$129',
    unit: '/ person',
    blurb: 'Our most popular half-day guided tour through Moab’s iconic trails.',
    features: ['Expert local guide', 'Half-day on Hell’s Revenge', 'Built 4-seat rig, fuel included', 'Water, snacks & recovery gear', 'Trailhead photos'],
    cta: 'Select Backcountry',
    featured: true,
  },
  {
    name: 'Expedition',
    price: '$259',
    unit: '/ person',
    blurb: 'A full-day adventure to the overlooks most visitors never reach.',
    features: ['Sunup-to-sundown guided tour', 'Lunch on the canyon rim', 'Premium UTV or Rubicon', 'All gear & recovery support', 'Custom route for your crew'],
    cta: 'Select Expedition',
    featured: false,
  },
];

export default function Pricing() {
  return (
    <section className="pricing" id="pricing">
      <div className="section-head">
        <span className="section-kicker">Pick your ride</span>
        <h2 className="section-title">Rates that get you on the rock</h2>
        <p className="section-sub">
          Transparent pricing for rentals and guided tours — no fuel surprises, no hidden fees.
        </p>
      </div>
      <div className="pricing-grid">
        {tiers.map((t, i) => (
          <motion.div
            key={t.name}
            className={`tier${t.featured ? ' tier-featured' : ''}`}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
          >
            {t.featured && <span className="tier-badge">Most booked</span>}
            <h3 className="tier-name">{t.name}</h3>
            <div className="tier-price">
              <span className="tier-amount">{t.price}</span>
              <span className="tier-unit">{t.unit}</span>
            </div>
            <p className="tier-blurb">{t.blurb}</p>
            <ul className="tier-features">
              {t.features.map((f) => (
                <li key={f}><span className="tier-check">✓</span>{f}</li>
              ))}
            </ul>
            <a href="#contact" className={`btn ${t.featured ? 'btn-primary' : 'btn-outline'} tier-cta`}>
              {t.cta}
            </a>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
