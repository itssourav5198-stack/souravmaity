import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import "./scene.css";

export default function Scene({ word, img, cut }: { word: string; img: string; cut?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const p = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });
  const zoom = useTransform(p, [0.15, 0.8], [0.85, 1.35]);
  const tilt = useTransform(p, [0.15, 0.55], [35, 0]);
  const slide = useTransform(p, [0, 1], ["18%", "-18%"]);
  const near = useTransform(p, [0, 1], ["60%", "-90%"]);
  return (
    <div ref={ref} className={cut ? "scene is-cut" : "scene"} aria-hidden="true">
      <div className="scene-stage">
        <motion.img className="scene-bg" src={img} alt="" style={still ? {} : { scale: zoom }} />
        <motion.div className="scene-word" style={still ? {} : { x: slide }}>{word}</motion.div>
        <motion.img className={cut ? "scene-subject cut" : "scene-subject"} src={img} alt="" style={still ? {} : { scale: zoom, rotateX: tilt, transformPerspective: 900, originY: cut ? 1 : 0.5 }} />
        <motion.div className="scene-near" style={still ? {} : { y: near }}><span>✦</span><span>♪</span><span>&lt;/&gt;</span></motion.div>
      </div>
    </div>
  );
}
