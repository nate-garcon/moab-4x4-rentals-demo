import { motion } from 'framer-motion';

const cells = [
  { label: 'Moab canyon at golden hour', g: 'linear-gradient(135deg, #4a2c14 0%, #c9a227 120%)' },
  { label: 'Guided tour group on the rim', g: 'linear-gradient(160deg, #1a2a3a 0%, #6b4a2a 130%)' },
  { label: 'Rocky trail POV from the driver seat', g: 'linear-gradient(200deg, #2a1810 0%, #8a5a2a 120%)' },
  { label: 'UTV kicking up red dust', g: 'linear-gradient(135deg, #3a1c10 0%, #c97a27 130%)' },
  { label: 'Jeep crawling Hell’s Revenge', g: 'linear-gradient(150deg, #20160c 0%, #c9a227 140%)' },
  { label: 'Desert night sky over camp', g: 'linear-gradient(180deg, #0c1426 0%, #2a3a5a 120%)' },
];

export default function Gallery() {
  return (
    <section className="gallery" id="gallery">
      <div className="section-head">
        <span className="section-kicker">On the trail</span>
        <h2 className="section-title">Where the day takes you</h2>
      </div>
      <div className="gallery-grid">
        {cells.map((c, i) => (
          <motion.div
            key={c.label}
            className="gallery-cell"
            style={{ background: c.g }}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
          >
            <span className="gallery-label">{c.label}</span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
