import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import "./cinematic-hero.css";

export default function CinematicHero() {
  const ref = useRef<HTMLElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const p = useSpring(scrollYProgress, { stiffness: 90, damping: 24, restDelta: 0.001 });
  const zoom = useTransform(p, [0, 0.75], [1, 1.7]);
  const lift = useTransform(p, [0, 0.75], ["0%", "4%"]);
  const back = useTransform(p, [0, 0.75], [1, 1.2]);
  const front = useTransform(p, [0, 0.75], [1, 3.2]);
  const out = useTransform(p, [0.05, 0.32], [1, 0]);
  const inn = useTransform(p, [0.38, 0.62], [0, 1]);
  const rise = useTransform(p, [0.38, 0.62], [40, 0]);

  return (
    <section id="top" ref={ref} className={still ? "cine cine-still" : "cine"}>
      <div className="cine-stage">
        <motion.div className="cine-room" style={still ? {} : { scale: back }} />
        <motion.h1 className="cine-name" style={still ? {} : { opacity: out, scale: back }}>
          Sourav<br />Maity
        </motion.h1>
        <motion.div className="cine-subject" style={still ? {} : { scale: zoom, y: lift }}>
          <img src="/images/me-cutout.webp" alt="Sourav Maity" width="1160" height="1117" />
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
