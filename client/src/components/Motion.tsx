import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView, useScroll, useSpring, useTransform } from "framer-motion";
import "./motion.css";
import "./scene.css";

export function ScrollBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });
  return <motion.div className="scroll-bar" style={{ scaleX }} />;
}

export function Marquee() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const left = useTransform(scrollYProgress, [0, 1], ["0%", "-35%"]);
  const right = useTransform(scrollYProgress, [0, 1], ["-35%", "0%"]);
  const line = "AI creator ✦ Web designer ✦ Songwriter ✦ Digital artist ✦ Poster designer ✦ ".repeat(3);
  return (
    <div className="marquee" ref={ref} aria-hidden="true">
      <motion.p style={{ x: left }}>{line}</motion.p>
      <motion.p className="marquee-outline" style={{ x: right }}>{line}</motion.p>
    </div>
  );
}

export function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLElement>(null);
  const seen = useInView(ref, { once: true });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!seen) return;
    const run = animate(0, parseInt(value, 10), { duration: 1.6, ease: "easeOut", onUpdate: (v) => setN(Math.round(v)) });
    return () => run.stop();
  }, [seen, value]);
  return <strong ref={ref}>{n}{value.replace(/^\d+/, "")}</strong>;
}

export function ParallaxImg({ src, alt }: { src: string; alt: string }) {
  const ref = useRef<HTMLImageElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-3%", "3%"]);
  return <motion.img ref={ref} src={src} alt={alt} style={{ y, scale: 1.08 }} />;
}

export function TimelineLine() {
  const ref = useRef<HTMLSpanElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 55%"] });
  return <span ref={ref} className="timeline-line"><motion.i style={{ scaleY: scrollYProgress }} /></span>;
}
