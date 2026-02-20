import React, { useState, useEffect, useRef } from 'react';
import {
  motion, useScroll, useSpring, useTransform,
  AnimatePresence, useInView
} from 'framer-motion';
import {
  Instagram, Mail, MessageCircle, ExternalLink,
  Camera, Map, Film, Zap, Layout, Play, ArrowDown, X,
  Award, Brush, Monitor, Video
} from 'lucide-react';
import './index.css';

/* ── helpers ── */
const driveThumb = (url) => {
  if (!url) return '';
  const m = url.match(/\/d\/([a-zA-Z0-9_-]+)/) || url.match(/id=([a-zA-Z0-9_-]+)/);
  return m ? `https://drive.google.com/thumbnail?id=${m[1]}&sz=w1200` : url;
};
const EX = [0.16, 1, 0.3, 1]; // ease

/* ── DATA ── */
const DATA = {
  profile: "https://drive.google.com/file/d/1zJAimtJDDr-n0QnqWFvyZNqsG_pc22kb/view",
  portrait: "/portrait.jpg",
  illustration: "https://drive.google.com/file/d/1HjHyvXR5HLfARcx7bcAAcFk0u3cK-t9u/view",
  logos: ["https://drive.google.com/file/d/1a5_9wf-UTx6-hH0ooG3juhDc56xgzTQY/view", "https://drive.google.com/file/d/1r1ZE65Nq4zrhl2CALFDDXOOKkIagFMFa/view", "https://drive.google.com/file/d/1MpxVw2VlqavNwDGAP0R8U-FLPgNXnyQB/view", "https://drive.google.com/file/d/1vgjtYm-vbjBxnw0bVlXY0L318KTM4ycj/view", "https://drive.google.com/file/d/1GnPL4-Ij53qkvlAG99fDu_22yws3_E4X/view"],
  social: ["https://drive.google.com/file/d/17Yg2PskwcWex-h2tGw-aym1AzH_GDrVO/view", "https://drive.google.com/file/d/186n3w2kLRULzc6XalSBbnyOk-BaJFHRC/view", "https://drive.google.com/file/d/1PfjkVLlN3rUpyoBtEKcLNQac5VPzxt5W/view", "https://drive.google.com/file/d/1eCsDNm3wnJLQ9T9AvJdye1-xqeQyldCx/view", "https://drive.google.com/file/d/18EFNvfkuM_PA5N67Nl4oWLBNwGZ-H9i_/view", "https://drive.google.com/file/d/1aLY5KvzsHjdm4tsadbRbtWf70Lh1GyME/view", "https://drive.google.com/file/d/1apnnmNTJAdhI3EXQcbmQQE4q2rJtqo6n/view", "https://drive.google.com/file/d/1wbhf0pP0xiESqkdwsXe4lBhfjAdLSh3i/view", "https://drive.google.com/file/d/1zv1fC65_CT4zyV_6Bf8iFVbRu1xZqpiR/view", "https://drive.google.com/file/d/18mZpg7qwZNNXk_If5pxS7sNZx969RcSv/view", "https://drive.google.com/file/d/1OAsMGqm5IFZZaoDFwV64E2Sfc2AUvYIQ/view"],
  thumbnails: ["https://drive.google.com/file/d/1SsIEJa-zGLJBxoORSFCH9O94zDQaow1I/view", "https://drive.google.com/file/d/1OCAUtC4dQGOjiJB00-ljodznTlLnMX9V/view", "https://drive.google.com/file/d/1fsoEpIBmE7G1w1p8Cqiaej7LL4bOYOf0/view", "https://drive.google.com/file/d/1pzbzbvijUpTIQM0XCUXhkr91GVNrqmKF/view", "https://drive.google.com/file/d/1JekHHAuO9sT-6DZszTKeJ6KBcDnJPjOv/view", "https://drive.google.com/file/d/17LBSQn5-uz5wefCwcRfhjQ88bWmwMvGk/view", "https://drive.google.com/file/d/1rtz1s2WRAJF5lQARGmSyJrIpxTJcymrT/view", "https://drive.google.com/file/d/12xSrm7Y5BlAAGn9Y3vRQTqf9ye6fgOwf/view", "https://drive.google.com/file/d/1bYI9PPsfl6JC6Z6WNSZk_X0qUwhVpCKi/view"],
  banners: ["https://drive.google.com/file/d/1fSEo_T9gxK2vtBHzfFWwjLYy_FwkVqTm/view", "https://drive.google.com/file/d/1f_37Lo73i4iqFHZnZCWfInIC9_XXHZwa/view", "https://drive.google.com/file/d/1xwqfahxb0ukmbVgj1A29aVpd68-W3kN_/view", "https://drive.google.com/file/d/1JbnwJpm1Lj2mmPyzlaL5NYPwV9XWFMo1/view", "https://drive.google.com/file/d/1Jr5wTBcaQ8UPt8YcGDOjJrqFrHHymr-D/view", "https://drive.google.com/file/d/1cKRtpQ5nbbfrHpcZ2vC7dUD8sf7KDVF5/view", "https://drive.google.com/file/d/1I8JXEQSJGmUypR5MdnaMk0c_mADFxoHK/view"],
  cards: ["https://drive.google.com/file/d/17NLf4BLTBGuHB-0L5mq8Re_gXyMhE5y3/view", "https://drive.google.com/file/d/14_LaWVnO9abbDkmtsbjegWg6mdSbGOda/view"],
  posters: ["https://drive.google.com/file/d/1LOkwSxito0SjBl3ye9VwX1Cm5bw5CcuF/view", "https://drive.google.com/file/d/1racVRZ5S6w_350MTKcPpaEX-SUcSLBkn/view", "https://drive.google.com/file/d/1LWnPXdbqCHq9XZu4oEwKRsLvkMe1qN0L/view", "https://drive.google.com/file/d/1lkQXlULbjkxluKfvo5hBR320LbvAalFk/view", "https://drive.google.com/file/d/1iP_aRgocOkdGxnWgJwxoPy2AtJoYrZ-q/view", "https://drive.google.com/file/d/1stk9GP1ItmDcw5_9PSeJMTVUsDKxQ4xU/view", "https://drive.google.com/file/d/1SS9fogiBYYLZlgu3IeKxx0iM4RiYvTjD/view", "https://drive.google.com/file/d/15ONV932FjKJx8ISsYDdwJWJ5j7i_lQWc/view", "https://drive.google.com/file/d/1nTAHcdRz5tW2U5CwkYluNLFsP7z9twFo/view", "https://drive.google.com/file/d/1b76NWeHJQlbkD9cBSwwisrkUkFgw8p2T/view"],
  videos: ["https://drive.google.com/file/d/1uRHA1jg2VtlSdWulVZR0diPlQprznR1S/view", "https://drive.google.com/file/d/15QOCarpChgytfKdwll46GkK1BFIPQeUD/view", "https://drive.google.com/file/d/1FGFH0UNp9VAJhZ4dpo_0vYed9Q88NQK4/view", "https://drive.google.com/file/d/1JVf23oXFQHT1bgkGzZtfKidEyYmGYq9v/view", "https://drive.google.com/file/d/1qLf3jbM-yj_cwNRAU0_ccuI1ev7hpT8Q/view", "https://drive.google.com/file/d/1c5NmVzUMpZC7xsudHzLH9p9nfTsTvfsR/view", "https://drive.google.com/file/d/1udBoXnsfabyij8rIjmdWY97EJ4Fk-AYo/view", "https://drive.google.com/file/d/1dB6B5yaJ_J42wyN1t9vi9Nr8DnqG5c7g/view", "https://drive.google.com/file/d/1APrHmoD4RWgtYcd7nAH3K3jkXbq5E0UL/view", "https://drive.google.com/file/d/1vCnpioUbrYHYXADKZsxZqnbnYqe6QeVE/view", "https://drive.google.com/file/d/15TGiFlDBjJzsvXiWRdx906ITUbHWjI9X/view", "https://drive.google.com/file/d/1m4sCajzqNl_TQoiX5j65H_M1zHla0lnL/view", "https://drive.google.com/file/d/1FmUzEwm3fX_8voAhrtAvQxJ23BMUyTjx/view"],
};

/* ════════════════════════════════════
   CURSOR
   ════════════════════════════════════ */
const Cursor = () => {
  const dot = useRef(null);
  const ring = useRef(null);
  const m = useRef({ x: -200, y: -200 });
  const lag = useRef({ x: -200, y: -200 });
  const raf = useRef(null);

  useEffect(() => {
    const onMove = e => {
      m.current = { x: e.clientX, y: e.clientY };
      dot.current && (dot.current.style.opacity = '1');
      ring.current && (ring.current.style.opacity = '1');
    };
    window.addEventListener('mousemove', onMove);

    const tick = () => {
      if (dot.current) { dot.current.style.left = `${m.current.x}px`; dot.current.style.top = `${m.current.y}px`; }
      lag.current.x += (m.current.x - lag.current.x) * 0.1;
      lag.current.y += (m.current.y - lag.current.y) * 0.1;
      if (ring.current) { ring.current.style.left = `${lag.current.x}px`; ring.current.style.top = `${lag.current.y}px`; }
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);

    const setState = (state, lbl = '') => {
      if (!ring.current || !dot.current) return;
      ring.current.className = `cur-ring${state ? ` is-${state}` : ''}`;
      dot.current.className = `cur-dot${(state === 'image' || state === 'video') ? ` is-${state}` : ''}`;
      const l = ring.current.querySelector('.cur-label');
      if (l) l.textContent = lbl;
    };

    const attach = () => {
      document.querySelectorAll('[data-cursor]').forEach(el => {
        const t = el.dataset.cursor;
        const lbl = t === 'image' ? 'VIEW' : t === 'video' ? 'PLAY' : '';
        el._mein = () => setState(t, lbl); el._meout = () => setState('');
        el.addEventListener('mouseenter', el._mein);
        el.addEventListener('mouseleave', el._meout);
      });
      document.querySelectorAll('a:not([data-cursor]),button:not([data-cursor])').forEach(el => {
        el._mein2 = () => setState('link'); el._meout2 = () => setState('');
        el.addEventListener('mouseenter', el._mein2);
        el.addEventListener('mouseleave', el._meout2);
      });
    };
    attach();
    const mo = new MutationObserver(attach);
    mo.observe(document.body, { childList: true, subtree: true });

    return () => { window.removeEventListener('mousemove', onMove); cancelAnimationFrame(raf.current); mo.disconnect(); };
  }, []);

  return (
    <>
      <div ref={dot} className="cur-dot" style={{ opacity: 0 }} />
      <div ref={ring} className="cur-ring" style={{ opacity: 0 }}><span className="cur-label" /></div>
    </>
  );
};

/* ════════════════════════════════════
   PAGE LOADER (93grados style)
   ════════════════════════════════════ */
const Loader = ({ onDone }) => {
  return (
    <AnimatePresence>
      <motion.div
        className="loader"
        initial={{ opacity: 1 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0, y: '-100%' }}
        transition={{ duration: 0.9, ease: EX }}
        onAnimationComplete={() => { }}
      >
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EX }}
          className="loader-text"
        >
          TP<span>.</span>
        </motion.div>
        {/* Exit after 1.4s */}
        <motion.div
          initial={false}
          animate={{ opacity: 0, y: '-100%' }}
          transition={{ delay: 1.3, duration: 0.9, ease: EX }}
          onAnimationComplete={onDone}
          style={{ position: 'absolute', inset: 0 }}
        />
      </motion.div>
    </AnimatePresence>
  );
};

/* ════════════════════════════════════
   NAV
   ════════════════════════════════════ */
const Nav = () => {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => { const h = () => setScrolled(window.scrollY > 60); window.addEventListener('scroll', h); return () => window.removeEventListener('scroll', h); }, []);
  return (
    <motion.header
      initial={{ opacity: 0, y: -24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.6, duration: 0.8, ease: EX }}
      className={`nav${scrolled ? ' scrolled' : ''}`}
    >
      <div className="nav-logo">TP<span>.</span></div>
      <ul className="nav-links">
        {['Work', 'About', 'Contact'].map(l => (
          <li key={l}><a href={`#${l.toLowerCase()}`} data-cursor="link">{l}</a></li>
        ))}
      </ul>
    </motion.header>
  );
};

/* ════════════════════════════════════
   MARQUEE
   ════════════════════════════════════ */
const ITEMS = ['Color Grading', 'Logo Design', 'Poster Art', 'Social Media', 'Thumbnail Design', 'Video Editing', 'Brand Identity', 'UI / UX', 'Illustration', 'Web Banners', 'Business Cards', 'DaVinci Resolve'];
const Marquee = () => {
  const d = [...ITEMS, ...ITEMS];
  return (
    <div className="marquee-wrapper">
      <div className="marquee-track">
        {d.map((item, i) => <span key={i} className="marquee-item"><span className="marquee-dot" />{item}</span>)}
      </div>
    </div>
  );
};

/* ════════════════════════════════════
   WORD REVEAL (mask-shutter effect)
   ════════════════════════════════════ */
const WordReveal = ({ text, style = {}, delay = 0, once = true }) => {
  const words = text.split(' ');
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once }}
      style={{ ...style, display: 'flex', flexWrap: 'wrap', gap: '0.28em' }}
    >
      {words.map((w, i) => (
        <div key={i} style={{ overflow: 'hidden', display: 'inline-block' }}>
          <motion.span
            variants={{
              hidden: { y: '110%', opacity: 0 },
              visible: { y: 0, opacity: 1, transition: { delay: delay + i * 0.055, duration: 0.72, ease: EX } }
            }}
            style={{ display: 'inline-block' }}
          >
            {w}
          </motion.span>
        </div>
      ))}
    </motion.div>
  );
};

/* ════════════════════════════════════
   SECTION HEADER (93grados big-num style)
   ════════════════════════════════════ */
const Hd = ({ num, sub, title }) => {
  const ref = useRef(null);
  const inV = useInView(ref, { once: true, margin: '-80px' });
  return (
    <div ref={ref} className="sec-head">
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        animate={inV ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.7 }}
        className="sec-num"
      >
        {num}
      </motion.div>
      <div className="sec-info">
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          animate={inV ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1, duration: 0.6 }}
          className="sec-sub"
        >
          {sub}
        </motion.span>
        <div className="sec-title">
          <div style={{ overflow: 'hidden' }}>
            <motion.div
              initial={{ y: '100%' }}
              animate={inV ? { y: 0 } : {}}
              transition={{ delay: 0.15, duration: 0.75, ease: EX }}
            >
              {title}
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ════════════════════════════════════
   SKILL BAR
   ════════════════════════════════════ */
const Skill = ({ name, pct }) => (
  <div className="skill-row">
    <div className="skill-top">
      <span className="skill-name">{name}</span>
      <span className="skill-pct">{pct}%</span>
    </div>
    <div className="skill-track">
      <motion.div className="skill-fill"
        initial={{ width: 0 }}
        whileInView={{ width: `${pct}%` }}
        transition={{ duration: 1.8, ease: [0.25, 0.46, 0.45, 0.94] }}
        viewport={{ once: true }}
      />
    </div>
  </div>
);

/* ════════════════════════════════════
   LIGHTBOX
   ════════════════════════════════════ */
const Lightbox = ({ src, onClose }) => (
  <AnimatePresence>
    {src && (
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        onClick={onClose}
        style={{ position: 'fixed', inset: 0, zIndex: 999, background: 'rgba(0,0,0,.97)', backdropFilter: 'blur(32px)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 }}
      >
        <button onClick={onClose} data-cursor="link"
          style={{ position: 'absolute', top: 32, right: 32, background: 'none', border: 'none', color: '#444', cursor: 'none', transition: 'color .2s' }}
          onMouseEnter={e => e.currentTarget.style.color = 'var(--orange)'}
          onMouseLeave={e => e.currentTarget.style.color = '#444'}
        ><X size={26} /></button>
        <motion.img
          initial={{ scale: 0.88, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.88, opacity: 0 }}
          transition={{ duration: 0.4, ease: EX }}
          src={driveThumb(src)} onClick={e => e.stopPropagation()}
          style={{ maxWidth: '90vw', maxHeight: '88vh', objectFit: 'contain', borderRadius: 4, border: '1px solid var(--border)' }}
          alt="Preview"
        />
      </motion.div>
    )}
  </AnimatePresence>
);

/* ════════════════════════════════════
   BILLBOARD (3-D perspective flip)
   ════════════════════════════════════ */
const Billboard = ({ src, index, onClick }) => {
  const ref = useRef(null);
  const inV = useInView(ref, { once: true, margin: '-40px' });
  return (
    <div ref={ref} className="billboard-scene" style={{ marginBottom: 12 }}>
      <motion.div
        className="billboard-card"
        data-cursor="image"
        onClick={() => onClick(src)}
        initial={{ rotateX: -80, opacity: 0, y: -20 }}
        animate={inV ? { rotateX: 0, opacity: 1, y: 0 } : {}}
        transition={{ delay: index * 0.11, duration: 0.82, ease: EX }}
        style={{ transformOrigin: 'top center' }}
        whileHover={{ scale: 1.008, transition: { duration: 0.3 } }}
      >
        <img src={driveThumb(src)} alt={`Banner ${index + 1}`} />
        <div className="billboard-glow" />
        <span className="billboard-badge">{String(index + 1).padStart(2, '0')}</span>
      </motion.div>
    </div>
  );
};

/* ════════════════════════════════════
   GALLERY CARD
   ════════════════════════════════════ */
const GCard = ({ src, aspect = '1/1', onClick, num, anim = 'fadeUp', delay = 0 }) => {
  const anims = {
    fadeUp: { hidden: { opacity: 0, y: 56 }, visible: { opacity: 1, y: 0 } },
    zoomIn: { hidden: { opacity: 0, scale: .85 }, visible: { opacity: 1, scale: 1 } },
    rotateIn: { hidden: { opacity: 0, rotate: -7, scale: .9 }, visible: { opacity: 1, rotate: 0, scale: 1 } },
    flipUp: { hidden: { opacity: 0, rotateX: -45, y: 40 }, visible: { opacity: 1, rotateX: 0, y: 0 } },
    slideLeft: { hidden: { opacity: 0, x: -48 }, visible: { opacity: 1, x: 0 } },
    slideRight: { hidden: { opacity: 0, x: 48 }, visible: { opacity: 1, x: 0 } },
  };
  const v = anims[anim] || anims.fadeUp;
  return (
    <motion.div
      className="gal-item"
      style={{ aspectRatio: aspect, perspective: 800 }}
      variants={{ hidden: v.hidden, visible: { ...v.visible, transition: { delay, duration: 0.72, ease: EX } } }}
      onClick={() => onClick(src)}
      data-cursor="image"
      whileHover={{ scale: 1.02, transition: { duration: 0.3 } }}
    >
      {num && <span className="gal-num">{String(num).padStart(2, '0')}</span>}
      <img src={driveThumb(src)} alt="" loading="lazy" />
    </motion.div>
  );
};

const SWrap = ({ children, variant = 'slideLeft' }) => (
  <motion.div
    initial="hidden" whileInView="visible"
    viewport={{ once: true, margin: '-60px' }}
    variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.065 } } }}
  >
    {children}
  </motion.div>
);

/* ════════════════════════════════════
   VIDEO CARD — live autoplay
   ════════════════════════════════════ */
const driveStream = (url) => {
  const m = url.match(/\/d\/([a-zA-Z0-9_-]+)/) || url.match(/id=([a-zA-Z0-9_-]+)/);
  return m ? `https://drive.google.com/file/d/${m[1]}/preview` : url;
};

const VideoCard = ({ src, index }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: false, margin: '-10%' });
  const iRef = useRef(null);

  return (
    <motion.div
      ref={ref}
      variants={{
        hidden: { opacity: 0, y: 40, scale: 0.93 },
        visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.75, ease: EX } }
      }}
      className="vid-card"
      style={{ position: 'relative', overflow: 'hidden', background: '#000', borderRadius: 4 }}
      whileHover={{ scale: 1.012, transition: { duration: 0.3 } }}
      data-cursor="video"
    >
      {/* Cinematic iframe embed — autoplay via preview URL */}
      <div style={{ position: 'relative', paddingBottom: '56.25%', height: 0, overflow: 'hidden' }}>
        {inView && (
          <iframe
            ref={iRef}
            src={`${driveStream(src)}?autoplay=1&loop=1&controls=0&modestbranding=1&showinfo=0&rel=0&mute=1`}
            style={{
              position: 'absolute', top: 0, left: 0,
              width: '100%', height: '100%',
              border: 'none', borderRadius: 4,
              pointerEvents: 'none',
            }}
            allow="autoplay; fullscreen"
            allowFullScreen
            title={`Film ${index + 1}`}
          />
        )}
        {/* Cinematic dark overlay */}
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(to top, rgba(0,0,0,0.8) 0%, transparent 50%, rgba(0,0,0,0.2) 100%)',
          pointerEvents: 'none', borderRadius: 4, zIndex: 2
        }} />
        {/* Film label bottom */}
        <div style={{
          position: 'absolute', bottom: 16, left: 20, zIndex: 3,
          display: 'flex', flexDirection: 'column', gap: 2, pointerEvents: 'none'
        }}>
          <span style={{ fontFamily: 'var(--sans)', fontSize: '0.48rem', letterSpacing: '0.3em', textTransform: 'uppercase', color: 'var(--orange)', fontWeight: 700 }}>DaVinci Resolve</span>
          <span style={{ fontFamily: 'var(--display)', fontSize: 'clamp(1rem,2vw,1.4rem)', letterSpacing: '0.1em', color: '#fff' }}>FILM {String(index + 1).padStart(2, '0')}</span>
        </div>
        {/* Open link button */}
        <a
          href={src} target="_blank" rel="noopener noreferrer"
          data-cursor="link"
          onClick={e => e.stopPropagation()}
          style={{
            position: 'absolute', top: 16, right: 16, zIndex: 3,
            background: 'rgba(255,92,0,0.85)', backdropFilter: 'blur(8px)',
            color: '#fff', border: 'none', borderRadius: 2,
            padding: '7px 14px', fontFamily: 'var(--sans)', fontSize: '0.48rem',
            letterSpacing: '0.2em', textTransform: 'uppercase', fontWeight: 700,
            textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 6,
            transition: 'background 0.2s',
          }}
          onMouseEnter={e => e.currentTarget.style.background = 'var(--orange)'}
          onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,92,0,0.85)'}
        >
          <Play size={10} fill="white" /> View
        </a>
      </div>
    </motion.div>
  );
};

/* ════════════════════════════════════
   APP
   ════════════════════════════════════ */
export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  const [lb, setLb] = useState(null);
  const [loaded, setLoaded] = useState(false);

  const heroY = useTransform(scrollYProgress, [0, .35], [0, 90]);
  const heroOp = useTransform(scrollYProgress, [0, .3], [1, 0.6]);
  const textY = useTransform(scrollYProgress, [0, .3], [0, 40]);

  const sp = { padding: '120px 48px', maxWidth: 1400, margin: '0 auto' };

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)', overflowX: 'hidden' }}>
      <div className="noise" />
      <Cursor />
      <Lightbox src={lb} onClose={() => setLb(null)} />
      <motion.div className="scroll-line" style={{ scaleX }} />

      {/* ── LOADER ── */}
      {!loaded && <Loader onDone={() => setLoaded(true)} />}

      <Nav />

      {/* ══════════════════════════════════════
          HERO — 93° split layout: text left, portrait right
      ══════════════════════════════════════ */}
      <section className="hero">
        <div className="hero-overlay" />

        {/* Ambient glow */}
        <div style={{ position: 'absolute', bottom: '5%', left: '0', width: '50vw', height: '60vh', background: 'radial-gradient(circle at 30% 80%, rgba(255,92,0,0.08) 0%, transparent 60%)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', top: '10%', right: '5%', width: '40vw', height: '70vh', background: 'radial-gradient(circle at 70% 40%, rgba(255,92,0,0.05) 0%, transparent 60%)', pointerEvents: 'none' }} />

        {/* Open for work badge — top right */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={loaded ? { opacity: 1 } : {}}
          transition={{ delay: 2.5 }}
          style={{ position: 'absolute', top: 32, right: 48, display: 'flex', alignItems: 'center', gap: 10, zIndex: 3 }}
        >
          <motion.span
            animate={{ opacity: [0.5, 1, 0.5], scale: [1, 1.3, 1] }}
            transition={{ duration: 2.2, repeat: Infinity }}
            style={{ width: 7, height: 7, borderRadius: '50%', background: '#4ADE80', boxShadow: '0 0 10px #4ADE80', display: 'inline-block' }}
          />
          <span style={{ fontFamily: 'var(--sans)', fontSize: '0.56rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--t2)', fontWeight: 500 }}>Open for Work</span>
        </motion.div>

        {/* ── HERO INNER (split layout) ── */}
        <div className="hero-inner">

          {/* LEFT — text */}
          <motion.div className="hero-body" style={{ y: textY }}>
            {/* Eyebrow */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={loaded ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 1.8, duration: 0.7 }}
              className="hero-eyebrow"
            >
              Visual Designer &amp; Colorist
            </motion.div>

            {/* MASSIVE NAME */}
            {['TARUN', 'PANWAR'].map((word, i) => (
              <div key={i} style={{ overflow: 'hidden' }}>
                <motion.div
                  initial={{ y: '105%' }}
                  animate={loaded ? { y: 0 } : {}}
                  transition={{ delay: 1.85 + i * 0.15, duration: 0.95, ease: EX }}
                >
                  <span className={i === 0 ? 'hero-display' : 'hero-display-ghost'}>
                    {word}
                  </span>
                </motion.div>
              </div>
            ))}

            {/* Meta row */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={loaded ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 2.3, duration: 0.8 }}
              className="hero-meta-row"
            >
              <p className="hero-desc">
                Transforming brands through{' '}
                <em>cinematic color grading</em>{' '}
                and standout identity design.
              </p>
              <a href="#work" className="hero-cta" data-cursor="link">
                See the work <ArrowDown size={14} />
              </a>
            </motion.div>
          </motion.div>

        </div>{/* /hero-inner — portrait removed, full-width editorial */}

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={loaded ? { opacity: 1 } : {}}
          transition={{ delay: 2.6 }}
          className="hero-scroll-count"
        >
          <span style={{ fontFamily: 'var(--sans)', fontSize: '0.52rem', letterSpacing: '0.3em', textTransform: 'uppercase', color: 'var(--t3)', writingMode: 'vertical-rl' }}>Scroll</span>
          <motion.div
            animate={{ scaleY: [1, 0.3, 1] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            style={{ width: 1, height: 50, background: 'linear-gradient(to bottom, var(--orange), transparent)', transformOrigin: 'top' }}
          />
        </motion.div>
      </section>

      {/* ── MARQUEE ── */}
      <Marquee />

      {/* ── STATS ── */}
      <div className="stats-row">
        {[
          { val: '8+', lbl: 'Categories' },
          { val: '50+', lbl: 'Projects' },
          { val: '4', lbl: 'Core Tools' },
          { val: '∞', lbl: 'Vision' },
        ].map((s, i) => (
          <motion.div key={i} className="stat-cell"
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08, duration: 0.65, ease: EX }}
          >
            <div className="stat-val">{s.val}</div>
            <div className="stat-lbl">{s.lbl}</div>
          </motion.div>
        ))}
      </div>

      {/* ══════════════════════════════════════
          ABOUT
      ══════════════════════════════════════ */}
      <section id="about">
        <div style={sp}>

          {/* Editorial pull quote */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
            style={{ borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)', padding: '60px 0', marginBottom: 80 }}
          >
            <p className="about-quote">
              "Every brand has a visual story waiting to be told — I tell it with{' '}
              <em>clarity, color, and craft.</em>"
            </p>
          </motion.div>

          {/* Two column */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(380px,1fr))', gap: 32, alignItems: 'start' }}>

            {/* Skills */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.85 }}
              className="glass-panel"
              style={{ padding: 48 }}
            >
              <span style={{ fontFamily: 'var(--sans)', fontSize: '0.58rem', letterSpacing: '0.34em', textTransform: 'uppercase', color: 'var(--orange)', fontWeight: 700, display: 'block', marginBottom: 24 }}>Core Skills</span>
              <h3 style={{ fontFamily: 'var(--display)', fontSize: 'clamp(1.8rem,3vw,2.8rem)', letterSpacing: '0.04em', color: 'var(--t1)', marginBottom: 44, lineHeight: 1 }}>
                PRECISION IN<br />EVERY PIXEL.
              </h3>
              <Skill name="DaVinci Resolve" pct={90} />
              <Skill name="Adobe Photoshop" pct={90} />
              <Skill name="Adobe Illustrator" pct={80} />
              <Skill name="UI / UX Design" pct={75} />
              <Skill name="Brand Identity" pct={85} />
            </motion.div>

            {/* Right */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>

              {/* Service icons */}
              <motion.div
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.85 }}
                style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 12 }}
              >
                {[
                  { Icon: Brush, label: 'Design', cls: 'i-float' },
                  { Icon: Monitor, label: 'UI/UX', cls: 'i-pulse' },
                  { Icon: Video, label: 'Video', cls: 'i-spin' },
                  { Icon: Award, label: 'Brand', cls: 'i-bounce' },
                ].map(({ Icon, label, cls }, i) => (
                  <motion.div key={i}
                    initial={{ opacity: 0, scale: 0.75 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08, duration: 0.6, ease: EX }}
                    className="glass-panel"
                    style={{ padding: '20px 12px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, transition: 'border-color .3s' }}
                    whileHover={{ borderColor: 'rgba(255,92,0,.4)', y: -4 }}
                    data-cursor="link"
                  >
                    <span className={cls}><Icon size={18} color="var(--orange)" /></span>
                    <span style={{ fontFamily: 'var(--sans)', fontSize: '0.52rem', letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--t3)' }}>{label}</span>
                  </motion.div>
                ))}
              </motion.div>

              {/* Interests */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                {[
                  { Icon: Map, label: 'Trekking', cls: 'i-bounce', delay: 0 },
                  { Icon: Camera, label: 'Photography', cls: 'i-pulse', delay: 0.08 },
                  { Icon: Zap, label: 'Travel', cls: 'i-float', delay: 0.16 },
                  { Icon: Film, label: 'Cinema', cls: 'i-spin', delay: 0.24 },
                ].map(({ Icon, label, cls, delay }, i) => (
                  <motion.div key={i}
                    initial={{ opacity: 0, y: 28 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay, duration: 0.68, ease: EX }}
                    className="interest-cell"
                    data-cursor="link"
                  >
                    <span className={cls}><Icon size={18} color="var(--t3)" /></span>
                    <span style={{ fontFamily: 'var(--sans)', fontSize: '0.56rem', letterSpacing: '0.24em', textTransform: 'uppercase', color: 'var(--t3)', fontWeight: 600 }}>{label}</span>
                  </motion.div>
                ))}
              </div>

              {/* Available badge */}
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '18px 24px', border: '1px solid var(--border)', borderRadius: 4 }}
              >
                <motion.span
                  animate={{ scale: [1, 1.4, 1], opacity: [0.6, 1, 0.6] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  style={{ width: 7, height: 7, borderRadius: '50%', background: '#4ADE80', boxShadow: '0 0 10px #4ADE80', display: 'inline-block', flexShrink: 0 }}
                />
                <span style={{ fontFamily: 'var(--sans)', fontSize: '0.65rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--t2)', fontWeight: 500 }}>Available for Freelance Projects</span>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          WORK
      ══════════════════════════════════════ */}
      <section id="work">
        <div className="section-divider" />

        {/* 01 — Illustration */}
        <div style={sp}>
          <Hd num="01" sub="Key Visual" title="ILLUSTRATION" />
          <motion.div
            initial={{ opacity: 0, scale: .96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
            className="gal-item"
            style={{ aspectRatio: '16/9', marginBottom: 0, borderRadius: 4 }}
            onClick={() => setLb(DATA.illustration)}
            data-cursor="image"
          >
            <img src={driveThumb(DATA.illustration)} alt="Illustration" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </motion.div>
        </div>

        <div className="section-divider" />

        {/* 02 — Logos */}
        <div style={sp}>
          <Hd num="02" sub="Brand Identity" title="LOGO SYSTEMS" />
          <SWrap>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5,1fr)', gap: 10 }}>
              {DATA.logos.map((l, i) => (
                <motion.div key={i}
                  variants={{ hidden: { opacity: 0, rotate: -7, scale: .88 }, visible: { opacity: 1, rotate: 0, scale: 1, transition: { duration: 0.65, ease: EX } } }}
                  className="logo-cell"
                  onClick={() => setLb(l)}
                  data-cursor="image"
                  whileHover={{ y: -6, transition: { duration: .3 } }}
                >
                  <img src={driveThumb(l)} alt={`Logo ${i + 1}`} />
                </motion.div>
              ))}
            </div>
          </SWrap>
        </div>

        <div className="section-divider" />

        {/* 03 — Social */}
        <div style={sp}>
          <Hd num="03" sub="Platform Content" title="SOCIAL IDENTITY" />
          <SWrap>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(145px,1fr))', gap: 8 }}>
              {DATA.social.map((s, i) => (
                <GCard key={i} src={s} aspect="1/1" onClick={setLb} num={i + 1} anim="zoomIn" delay={i * 0.035} />
              ))}
            </div>
          </SWrap>
        </div>

        <div className="section-divider" />

        {/* 04 — Thumbnails */}
        <div style={sp}>
          <Hd num="04" sub="YouTube Content" title="THUMBNAIL DESIGN" />
          <SWrap>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px,1fr))', gap: 10 }}>
              {DATA.thumbnails.map((t, i) => (
                <GCard key={i} src={t} aspect="16/9" onClick={setLb} num={i + 1} anim={i % 2 === 0 ? 'slideLeft' : 'slideRight'} delay={i * 0.05} />
              ))}
            </div>
          </SWrap>
        </div>

        <div className="section-divider" />

        {/* 05 — Banners (BILLBOARD) */}
        <div style={sp}>
          <Hd num="05" sub="Digital Advertising" title="WEB BANNERS" />
          {DATA.banners.map((b, i) => (
            <Billboard key={i} src={b} index={i} onClick={src => setLb(src)} />
          ))}
        </div>

        <div className="section-divider" />

        {/* 06 — Business Cards */}
        <div style={sp}>
          <Hd num="06" sub="Stationery" title="BUSINESS CARDS" />
          <SWrap>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(460px,1fr))', gap: 12 }}>
              {DATA.cards.map((c, i) => (
                <GCard key={i} src={c} aspect="auto" onClick={setLb} anim="zoomIn" delay={i * 0.1} />
              ))}
            </div>
          </SWrap>
        </div>

        <div className="section-divider" />

        {/* 07 — Posters */}
        <div style={sp}>
          <Hd num="07" sub="Print & Marketing" title="POSTER ARTS" />
          <SWrap>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(265px,1fr))', gap: 10 }}>
              {DATA.posters.map((p, i) => (
                <GCard key={i} src={p} aspect="3/4" onClick={setLb} num={i + 1} anim="flipUp" delay={i * 0.06} />
              ))}
            </div>
          </SWrap>
        </div>

        <div className="section-divider" />

        {/* 08 — Videos — LIVE AUTOPLAY CINEMATIC */}
        <div style={sp}>
          <Hd num="08" sub="Motion & Color" title="CINEMATIC GRADING" />
          <motion.div
            initial="hidden" whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }}
            style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(480px,1fr))', gap: 12 }}
          >
            {DATA.videos.map((v, i) => (
              <VideoCard key={i} src={v} index={i} />
            ))}
          </motion.div>
        </div>

        <div className="section-divider" />

        {/* 09 — UI/UX */}
        <div style={sp}>
          <motion.div
            initial={{ opacity: 0, y: 48 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
            style={{ position: 'relative', overflow: 'hidden', background: 'linear-gradient(135deg, rgba(255,92,0,.05), rgba(255,200,0,.02))', border: '1px solid rgba(255,92,0,.2)', borderRadius: 4, padding: '80px 48px', textAlign: 'center' }}
          >
            <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(255,255,255,.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.04) 1px, transparent 1px)', backgroundSize: '40px 40px', pointerEvents: 'none' }} />
            <div style={{ position: 'absolute', top: '-30%', left: '20%', width: '60%', height: '100%', background: 'radial-gradient(circle, rgba(255,92,0,.06) 0%, transparent 70%)', pointerEvents: 'none' }} />
            <motion.div animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.08, 1] }} transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }} style={{ display: 'inline-block' }}>
              <Layout size={32} color="var(--orange)" style={{ marginBottom: 20, position: 'relative' }} />
            </motion.div>
            <h3 style={{ fontFamily: 'var(--display)', fontSize: 'clamp(2.5rem,5vw,5rem)', letterSpacing: '0.06em', color: 'var(--t1)', marginBottom: 14, position: 'relative' }}>DIGITAL EXPERIENCES</h3>
            <p style={{ color: 'var(--t2)', maxWidth: 380, margin: '0 auto 40px', lineHeight: 1.7, fontWeight: 300, position: 'relative' }}>
              Complete design systems, wireframes, and UI prototypes on Google Drive.
            </p>
            <motion.a
              href="https://drive.google.com/drive/folders/1DwBNb-HqZfSG1j6tvXeNtjBgZZpHBQlH?usp=drive_link"
              target="_blank" rel="noopener noreferrer"
              whileHover={{ scale: 1.04 }} whileTap={{ scale: .97 }}
              data-cursor="link"
              style={{ display: 'inline-flex', alignItems: 'center', gap: 10, position: 'relative', background: 'var(--orange)', color: 'white', textDecoration: 'none', fontFamily: 'var(--sans)', fontSize: '0.62rem', letterSpacing: '0.28em', textTransform: 'uppercase', fontWeight: 700, padding: '16px 36px', borderRadius: 2, boxShadow: '0 0 50px rgba(255,92,0,.35)', transition: 'box-shadow .3s' }}
              onMouseEnter={e => e.currentTarget.style.boxShadow = '0 0 70px rgba(255,92,0,.55)'}
              onMouseLeave={e => e.currentTarget.style.boxShadow = '0 0 50px rgba(255,92,0,.35)'}
            >
              View UI / UX Folder <ExternalLink size={13} />
            </motion.a>
          </motion.div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          CONTACT
      ══════════════════════════════════════ */}
      <div className="section-divider" />
      <section id="contact" style={{ ...sp, textAlign: 'center' }}>
        <motion.span
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ fontFamily: 'var(--sans)', fontSize: '0.58rem', letterSpacing: '0.38em', textTransform: 'uppercase', color: 'var(--orange)', fontWeight: 700, display: 'block', marginBottom: 20 }}
        >
          Available for Projects
        </motion.span>

        {/* Big contact heading */}
        <div style={{ marginBottom: 80 }}>
          <WordReveal
            text="LET'S CRAFT YOUR VISUAL STORY."
            style={{ fontFamily: 'var(--display)', fontSize: 'clamp(3rem, 7vw, 8rem)', letterSpacing: '0.06em', color: 'var(--t1)', lineHeight: 0.9, justifyContent: 'center' }}
            delay={0}
          />
        </div>

        <motion.div
          initial="hidden" whileInView="visible"
          viewport={{ once: true }}
          variants={{ hidden: {}, visible: { transition: { staggerChildren: .09 } } }}
          style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px,1fr))', gap: 12 }}
        >
          {[
            { href: 'mailto:tarunpanwar750@gmail.com', Icon: Mail, label: 'Email', val: 'tarunpanwar750@gmail.com', cls: 'i-bounce' },
            { href: 'https://wa.me/919950885865', Icon: MessageCircle, label: 'WhatsApp', val: '+91 9950885865', cls: 'i-pulse' },
            { href: 'https://www.instagram.com/theshy.lens/', Icon: Instagram, label: 'Instagram', val: '@theshy.lens', cls: 'i-float' },
          ].map(({ href, Icon, label, val, cls }, i) => (
            <motion.a key={i}
              variants={{ hidden: { opacity: 0, y: 36 }, visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EX } } }}
              href={href} target="_blank" rel="noopener noreferrer"
              className="contact-card" data-cursor="link"
            >
              <span className={cls}><Icon size={20} className="contact-icon" /></span>
              <span className="contact-lbl">{label}</span>
              <span className="contact-val">{val}</span>
            </motion.a>
          ))}
        </motion.div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="footer">
        <div className="footer-logo">TP<span>.</span></div>
        <p className="footer-copy">© {new Date().getFullYear()} Tarun Panwar Visuals</p>
        <div className="footer-socials">
          {[
            { href: 'https://www.instagram.com/theshy.lens/', Icon: Instagram },
            { href: 'mailto:tarunpanwar750@gmail.com', Icon: Mail },
            { href: 'https://wa.me/919950885865', Icon: MessageCircle },
          ].map(({ href, Icon }, i) => (
            <motion.a key={i} href={href} target="_blank" rel="noopener noreferrer" data-cursor="link"
              whileHover={{ scale: 1.2, color: 'var(--orange)' }}
              transition={{ type: 'spring', stiffness: 400, damping: 15 }}
            ><Icon size={16} /></motion.a>
          ))}
        </div>
      </footer>
    </div>
  );
}
