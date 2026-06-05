import { useState } from 'react';
import { motion } from 'framer-motion';

const faqs = [
  {
    q: 'Do I need off-road experience to rent a Jeep or UTV?',
    a: 'Not at all. Every self-drive rental comes with a trail briefing, a hand-marked map, and route options matched to your comfort level — from mellow scenic drives to technical rock crawls. If you’d rather not drive the hard stuff, book a guided tour and let us take the wheel.',
  },
  {
    q: 'What kind of license do I need?',
    a: 'A valid driver’s license is all you need for our Jeeps and street-legal UTVs. Drivers must be 25 or older for self-drive rentals; younger drivers are welcome on guided tours.',
  },
  {
    q: 'Which trails can I take the rental on?',
    a: 'Our rigs are dialed for Moab’s legendary trails — Hell’s Revenge, Fins & Things, Poison Spider, and the Seven Mile Rim, to name a few. We’ll point you to routes that match the rig and your group, and some premium trails are guided-only.',
  },
  {
    q: 'Is gear and fuel included?',
    a: 'Guided tours include fuel, water, snacks, helmets, and recovery gear. Self-drive rentals come with safety gear, a recovery kit, and a full tank — you just bring it back topped off. Coolers, radios, and camp gear are available as add-on equipment rentals.',
  },
  {
    q: 'What happens if I get stuck or have trouble on the trail?',
    a: 'Every rig goes out with a recovery kit and a 24/7 support line. We monitor weather and trail conditions daily, and our team can talk you through a recovery or send help if you ever need a hand out there.',
  },
  {
    q: 'How far ahead should I book?',
    a: 'Spring and fall fill up fast in Moab, so we recommend reserving at least a week ahead during peak season. That said, we keep rigs ready for same-day pickup whenever the fleet allows — just call and ask.',
  },
];

export default function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section className="faq" id="faq">
      <div className="section-head">
        <span className="section-kicker">Before you go</span>
        <h2 className="section-title">Trailhead questions, answered</h2>
      </div>
      <div className="faq-list">
        {faqs.map((f, i) => (
          <motion.div
            key={f.q}
            className={`faq-item${open === i ? ' open' : ''}`}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: (i % 3) * 0.06 }}
          >
            <button className="faq-q" onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}>
              <span>{f.q}</span>
              <span className="faq-toggle" aria-hidden="true">{open === i ? '–' : '+'}</span>
            </button>
            {open === i && <p className="faq-a">{f.a}</p>}
          </motion.div>
        ))}
      </div>
    </section>
  );
}
