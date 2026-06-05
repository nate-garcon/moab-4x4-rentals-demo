import { useState, useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const script = [
  { from: 'agent', text: 'Howdy! 👋 Thanks for stopping by Moab 4x4 Rentals & Tours.' },
  { from: 'agent', text: 'Looking to rent a rig or join a guided tour while you’re in town?' },
  { from: 'agent', text: 'Send us a message and we will get right back to you!' },
];

export default function LiveChat() {
  const [open, setOpen] = useState(false);
  const [shown, setShown] = useState(0);
  const [typing, setTyping] = useState(false);
  const [draft, setDraft] = useState('');
  const bodyRef = useRef(null);

  useEffect(() => {
    if (!open || shown >= script.length) return;
    setTyping(true);
    const t = setTimeout(() => {
      setTyping(false);
      setShown((n) => n + 1);
    }, 1300);
    return () => clearTimeout(t);
  }, [open, shown]);

  useEffect(() => {
    if (bodyRef.current) bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
  }, [shown, typing]);

  return (
    <div className="chat">
      <AnimatePresence>
        {open && (
          <motion.div
            className="chat-panel"
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ duration: 0.2 }}
          >
            <div className="chat-header">
              <div className="chat-header-info">
                <span className="chat-avatar">🧭</span>
                <div>
                  <strong>Trail Desk</strong>
                  <span className="chat-status"><i className="chat-dot" /> Online now</span>
                </div>
              </div>
              <button className="chat-close" onClick={() => setOpen(false)} aria-label="Close chat">×</button>
            </div>
            <div className="chat-body" ref={bodyRef}>
              {script.slice(0, shown).map((m, i) => (
                <div key={i} className="chat-msg agent">{m.text}</div>
              ))}
              {typing && (
                <div className="chat-msg agent chat-typing">
                  <span /><span /><span />
                </div>
              )}
            </div>
            <form className="chat-input" onSubmit={(e) => { e.preventDefault(); setDraft(''); }}>
              <input
                type="text"
                placeholder="Type your message…"
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
              />
              <button type="submit" aria-label="Send">➤</button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
      <button
        className="chat-bubble"
        onClick={() => setOpen((o) => !o)}
        aria-label="Open live chat"
      >
        {open ? '×' : '💬'}
      </button>
    </div>
  );
}
