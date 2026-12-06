"use client";

import {
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { useEffect, useRef, type ReactNode } from "react";

/* -------------------------------------------------------------------------- */
/*  Kinetic lines — headings that rise line by line out of a mask.            */
/* -------------------------------------------------------------------------- */

export function KineticLines({
  lines,
  className,
  lineClassName,
  delay = 0,
  as: Tag = "h1",
}: {
  lines: string[];
  className?: string;
  lineClassName?: string;
  delay?: number;
  as?: "h1" | "h2" | "h3" | "p" | "span";
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);

  return (
    <Tag ref={ref as never} className={className}>
      {lines.map((line, i) => (
        <span key={line + i} className={lineClassName} style={{ display: "block", overflow: "hidden" }}>
          <motion.span
            style={{ display: "block", transformOrigin: "bottom", willChange: "transform" }}
            initial={reduce ? false : { y: "118%", rotate: 1.5 }}
            animate={{ y: "0%", rotate: 0 }}
            transition={{ duration: 1.15, ease: [0.19, 1, 0.22, 1], delay: delay + i * 0.1 }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

/* -------------------------------------------------------------------------- */
/*  Cinema wipe — image panels uncovered with a travelling edge + light sweep. */
/* -------------------------------------------------------------------------- */

export function CinemaWipe({
  children,
  className,
  direction = "up",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  direction?: "up" | "left";
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px -10% 0px" });
  const reduce = useReducedMotion();
  const from =
    direction === "up"
      ? { clipPath: "inset(100% 0% 0% 0%)", scale: 1.06 }
      : { clipPath: "inset(0% 100% 0% 0%)", scale: 1.04 };

  return (
    <div ref={ref} className={className} style={{ position: "relative", overflow: "hidden" }}>
      <motion.div
        initial={reduce ? false : from}
        animate={inView || reduce ? { clipPath: "inset(0% 0% 0% 0%)", scale: 1 } : undefined}
        transition={{ duration: 1.35, ease: [0.19, 1, 0.22, 1], delay }}
        style={{ height: "100%" }}
      >
        {children}
      </motion.div>

      {!reduce && (
        <motion.span
          className="cinema-edge"
          aria-hidden="true"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: [0, 1, 0] } : undefined}
          transition={{ duration: 1.5, ease: "easeInOut", delay }}
        />
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Ambient light — a slow gold wash that follows the pointer and the scroll. */
/* -------------------------------------------------------------------------- */

export function AmbientLight({ className }: { className?: string }) {
  const reduce = useReducedMotion();
  const x = useMotionValue(50);
  const y = useMotionValue(40);
  const sx = useSpring(x, { stiffness: 40, damping: 24, mass: 0.8 });
  const sy = useSpring(y, { stiffness: 40, damping: 24, mass: 0.8 });
  const background = useMotionTemplate`radial-gradient(46% 42% at ${sx}% ${sy}%, rgba(217,176,97,0.16), rgba(217,176,97,0.05) 42%, transparent 72%)`;

  useEffect(() => {
    if (reduce) return;
    const onMove = (event: PointerEvent) => {
      x.set((event.clientX / window.innerWidth) * 100);
      y.set((event.clientY / window.innerHeight) * 100);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [reduce, x, y]);

  return <motion.div className={className} aria-hidden="true" style={{ background }} />;
}

/* -------------------------------------------------------------------------- */
/*  Scene — a light beam that sweeps a section as it enters.                  */
/* -------------------------------------------------------------------------- */

export function Beam({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-20% 0px" });
  const reduce = useReducedMotion();

  return (
    <div ref={ref} className={`beam ${className ?? ""}`} aria-hidden="true">
      {!reduce && (
        <motion.span
          initial={{ x: "-40%", opacity: 0 }}
          animate={inView ? { x: "140%", opacity: [0, 0.55, 0] } : undefined}
          transition={{ duration: 2.6, ease: [0.4, 0, 0.2, 1], delay: 0.25 }}
        />
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Drift — very slow vertical float for crests, rings and symbols.           */
/* -------------------------------------------------------------------------- */

export function Drift({
  children,
  distance = 16,
  duration = 9,
  className,
}: {
  children: ReactNode;
  distance?: number;
  duration?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;

  return (
    <motion.div
      className={className}
      animate={{ y: [-distance, distance, -distance] }}
      transition={{ duration, repeat: Infinity, ease: "easeInOut" }}
    >
      {children}
    </motion.div>
  );
}

/* -------------------------------------------------------------------------- */
/*  ScrollDrift — deeper parallax for full-width imagery.                     */
/* -------------------------------------------------------------------------- */

export function ScrollDrift({
  children,
  distance = 70,
  className,
}: {
  children: ReactNode;
  distance?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [distance, -distance]);
  const smooth = useSpring(y, { stiffness: 80, damping: 24, mass: 0.5 });

  return (
    <div ref={ref} className={className} style={{ overflow: "hidden" }}>
      <motion.div style={reduce ? undefined : { y: smooth, willChange: "transform" }}>
        {children}
      </motion.div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  NumberRoll — a stat that counts itself up once it is on screen.           */
/* -------------------------------------------------------------------------- */

export function NumberRoll({
  value,
  className,
  duration = 1.1,
}: {
  value: string;
  className?: string;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15% 0px" });
  const reduce = useReducedMotion();
  const numeric = /^\d+$/.test(value);

  if (!numeric || reduce) return <span className={className}>{value}</span>;

  const target = Number(value);

  return (
    <span ref={ref} className={className} aria-label={value}>
      <motion.span
        initial={{ opacity: 0, y: 12 }}
        animate={inView ? { opacity: 1, y: 0 } : undefined}
        transition={{ duration: 0.7, ease: [0.19, 1, 0.22, 1] }}
      >
        <Counter target={target} duration={duration} active={inView} />
      </motion.span>
    </span>
  );
}

function Counter({ target, duration, active }: { target: number; duration: number; active: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!active || !ref.current) return;
    const node = ref.current;
    const start = performance.now();
    const pad = String(target).length;
    let frame = 0;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / (duration * 1000));
      const eased = 1 - Math.pow(1 - t, 3);
      node.textContent = String(Math.round(target * eased)).padStart(pad, "0");
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active, target, duration]);

  return <span ref={ref}>{String(target).padStart(String(target).length, "0")}</span>;
}

/* -------------------------------------------------------------------------- */
/*  Letterbox — thin cinematic bars that retract once the page is ready.      */
/* -------------------------------------------------------------------------- */

export function Letterbox() {
  const reduce = useReducedMotion();
  if (reduce) return null;

  return (
    <div className="letterbox" aria-hidden="true">
      <motion.span
        initial={{ scaleX: 1 }}
        animate={{ scaleX: 0 }}
        transition={{ duration: 1.2, ease: [0.19, 1, 0.22, 1], delay: 0.15 }}
        style={{ transformOrigin: "left" }}
      />
      <motion.span
        initial={{ scaleX: 1 }}
        animate={{ scaleX: 0 }}
        transition={{ duration: 1.2, ease: [0.19, 1, 0.22, 1], delay: 0.15 }}
        style={{ transformOrigin: "right" }}
      />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Rule — a hairline that draws itself across the page.                      */
/* -------------------------------------------------------------------------- */

export function Rule({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const reduce = useReducedMotion();

  return (
    <div ref={ref} className={`rule ${className ?? ""}`} aria-hidden="true">
      <motion.span
        initial={reduce ? false : { scaleX: 0 }}
        animate={inView || reduce ? { scaleX: 1 } : undefined}
        transition={{ duration: 1.5, ease: [0.19, 1, 0.22, 1] }}
        style={{ originX: 0 }}
      />
    </div>
  );
}
