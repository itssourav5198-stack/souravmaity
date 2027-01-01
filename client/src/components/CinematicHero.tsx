import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import "./cinematic-hero.css";

const S = "M78 24C70 12 24 10 24 32C24 52 78 46 78 68C78 92 30 90 18 76";
const M = "M108 88V14L144 58L180 14V88";

export default function CinematicHero() {
  const ref = useRef<HTMLElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const p = useSpring(scrollYProgress, { stiffness: 90, damping: 24, restDelta: 0.001 });
  const zoom = useTransform(p, [0, 0.75], [1, 1.85]);
  const lift = useTransform(p, [0, 0.75], ["0%", "6%"]);
  const back = useTransform(p, [0, 0.75], [1, 1.2]);
  const front = useTransform(p, [0, 0.75], [1, 3.2]);
  const out = useTransform(p, [0.05, 0.32], [1, 0]);
  const inn = useTransform(p, [0.38, 0.62], [0, 1]);
  const rise = useTransform(p, [0.38, 0.62], [40, 0]);

  return (
    <section id="top" ref={ref} className={still ? "cine cine-still" : "cine"}>
      <div className="cine-stage">
        <motion.div className="cine-room" style={still ? {} : { scale: back }} />
        <div className="cine-table" />
        <motion.h1 className="cine-name" style={still ? {} : { opacity: out, scale: back }}>
          Sourav<br />Maity
        </motion.h1>
        <motion.div className="cine-subject" style={still ? {} : { scale: zoom, y: lift }}>
          <svg viewBox="0 0 200 102" role="img" aria-label="SM monogram">
            <defs>
              <linearGradient id="copper" gradientUnits="userSpaceOnUse" x1="20" y1="0" x2="170" y2="110">
                <stop offset="0" stopColor="#ffe0b0" /><stop offset=".35" stopColor="#d9823f" />
                <stop offset=".7" stopColor="#7c3515" /><stop offset="1" stopColor="#e39a52" />
              </linearGradient>
            </defs>
            <g fill="none" strokeWidth="20" strokeLinejoin="miter">
              {[7, 6, 5, 4, 3, 2, 1].map((d) => (
                <g key={d} stroke="#4a1f0c" transform={`translate(${d * 0.35} ${d * 0.7})`}><path d={S} /><path d={M} /></g>
              ))}
              <g stroke="url(#copper)"><path d={S} /><path d={M} /></g>
            </g>
          </svg>
        </motion.div>
        <motion.div className="cine-front" aria-hidden="true" style={still ? {} : { scale: front, opacity: out }}>
          <span>♪</span><span>&lt;/&gt;</span><span>♫</span><span>✦</span>
        </motion.div>
        <motion.div className="cine-foot" style={still ? {} : { opacity: out }}>
          <p><strong>₹7,000</strong>Websites start here</p>
          <a href="#work">Browse my work</a>
        </motion.div>
        {!still && (
          <motion.p className="cine-line" style={{ opacity: inn, y: rise }}>
            Code, design and music in one place
          </motion.p>
        )}
      </div>
    </section>
  );
}
