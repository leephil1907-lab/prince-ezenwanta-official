"use client";

import { motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

type Parts = { days: string; hours: string; minutes: string; seconds: string; done: boolean };

function diff(target: number): Parts {
  const ms = target - Date.now();
  if (ms <= 0) return { days: "00", hours: "00", minutes: "00", seconds: "00", done: true };
  const s = Math.floor(ms / 1000);
  return {
    days: String(Math.floor(s / 86400)).padStart(2, "0"),
    hours: String(Math.floor((s % 86400) / 3600)).padStart(2, "0"),
    minutes: String(Math.floor((s % 3600) / 60)).padStart(2, "0"),
    seconds: String(s % 60).padStart(2, "0"),
    done: false,
  };
}

/**
 * Countdown to the album. Renders a stable server-safe placeholder first, then
 * hydrates. The seconds cell is the only thing that repaints each tick.
 */
export function Countdown({ iso, label }: { iso: string; label?: string }) {
  const target = new Date(iso).getTime();
  const [parts, setParts] = useState<Parts | null>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    setParts(diff(target));
    const id = window.setInterval(() => setParts(diff(target)), 1000);
    return () => window.clearInterval(id);
  }, [target]);

  const cells = [
    { key: "days", label: "Days", value: parts?.days },
    { key: "hours", label: "Hours", value: parts?.hours },
    { key: "minutes", label: "Minutes", value: parts?.minutes },
    { key: "seconds", label: "Seconds", value: parts?.seconds },
  ];

  return (
    <div className="countdown" aria-label={label ?? "Countdown to release"}>
      {cells.map((cell, i) => (
        <div className="countdown-cell" key={cell.key}>
          <div className="countdown-value">
            {cell.value?.split("").map((digit, di) => (
              <motion.span
                key={`${cell.key}-${di}`}
                className="countdown-digit"
                initial={false}
                animate={reduce ? undefined : { y: 0 }}
                transition={{ duration: 0.3 }}
              >
                {cell.value === undefined ? "–" : digit}
              </motion.span>
            ))}
          </div>
          <span className="countdown-label">{cell.label}</span>
          {i < cells.length - 1 && <i className="countdown-sep" aria-hidden="true" />}
        </div>
      ))}
      {parts?.done && <span className="countdown-out">Out now</span>}
    </div>
  );
}
