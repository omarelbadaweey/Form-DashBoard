import React, { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";

// Neon Sky Clock – cool animated clock with light-blue theme
// - Tailwind only (no custom CSS files)
// - Framer Motion for smooth animations
// - Digital time + seconds progress ring + soft neon glow
// - 12/24h toggle and show/hide seconds
// - Responsive and looks great in a hero/header

export default function NeonSkyClock() {
  const [now, setNow] = useState(new Date());
  const [is24h, setIs24h] = useState(true);
  const [showSeconds, setShowSeconds] = useState(true);

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  // Time parts
  const { hours, minutes, seconds, meridiem, dateLabel } = useMemo(() => {
    const h = now.getHours();
    const m = now.getMinutes();
    const s = now.getSeconds();

    const mer = h >= 12 ? "PM" : "AM";
    const hh24 = String(h).padStart(2, "0");
    const hh12Raw = h % 12 || 12;
    const hh12 = String(hh12Raw).padStart(2, "0");
    const mm = String(m).padStart(2, "0");
    const ss = String(s).padStart(2, "0");

    const weekday = now.toLocaleDateString(undefined, { weekday: "long" });
    const dateStr = now.toLocaleDateString(undefined, {
      year: "numeric",
      month: "long",
      day: "numeric",
    });

    return {
      hours: { h24: hh24, h12: hh12 },
      minutes: mm,
      seconds: ss,
      meridiem: mer,
      dateLabel: `${weekday}, ${dateStr}`,
    };
  }, [now]);

  // Seconds ring progress (0..1)
  const sec = now.getSeconds();
  const progress = (sec % 60) / 60; // 0..1

  // SVG circle math
  const size = 220; // px
  const stroke = 10;
  const r = (size - stroke) / 2;
  const circ = 2 * Math.PI * r;
  const dash = circ * progress;

  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-sky-50 to-white relative overflow-hidden flex items-center justify-center p-6">
      {/* Soft floating blobs */}
      <motion.div
        aria-hidden
        className="absolute -left-32 -top-32 h-72 w-72 rounded-full blur-3xl"
        style={{ background: "radial-gradient( circle at 30% 30%, #a5e3ff, transparent 60%)" }}
        animate={{ y: [0, 25, 0], x: [0, 15, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden
        className="absolute -right-40 top-20 h-96 w-96 rounded-full blur-3xl"
        style={{ background: "radial-gradient( circle at 70% 70%, #c7edff, transparent 60%)" }}
        animate={{ y: [0, -30, 0], x: [0, -20, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Card */}
      <div className="relative z-10 max-w-xl w-full">
        <div className="relative rounded-2xl p-6 sm:p-8 bg-white/60 backdrop-blur-xl border border-sky-100 shadow-[0_10px_40px_rgba(56,189,248,0.25)]">
          {/* Rotating conic ring behind content */}
          <motion.div
            aria-hidden
            className="absolute inset-0 -z-10 rounded-2xl"
            style={{
              padding: 2,
            }}
          >
            <motion.div
              className="absolute -inset-1 rounded-2xl opacity-70 blur-md"
              style={{
                background:
                  "conic-gradient(from 0deg at 50% 50%, rgba(56,189,248,0.2), rgba(14,165,233,0.35), rgba(56,189,248,0.2))",
              }}
              animate={{ rotate: 360 }}
              transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            />
          </motion.div>

          {/* Header */}
          <div className="flex items-center justify-between gap-3">
            <div className="text-sm font-medium text-sky-700/80">Neon Sky Clock</div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setIs24h((v) => !v)}
                className="text-xs px-3 py-1 rounded-full bg-sky-100 hover:bg-sky-200 text-sky-800 transition shadow-sm"
              >
                {is24h ? "24H" : "12H"}
              </button>
              <button
                onClick={() => setShowSeconds((v) => !v)}
                className="text-xs px-3 py-1 rounded-full bg-sky-100 hover:bg-sky-200 text-sky-800 transition shadow-sm"
              >
                {showSeconds ? "Hide sec" : "Show sec"}
              </button>
            </div>
          </div>

          {/* Clock body */}
          <div className="mt-6 grid sm:grid-cols-2 gap-6 items-center">
            {/* Circular seconds progress with glow */}
            <div className="relative mx-auto">
              <motion.div
                className="absolute inset-0 rounded-full"
                animate={{ scale: [1, 1.03, 1] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                style={{
                  filter: "drop-shadow(0 0 20px rgba(56,189,248,0.45))",
                }}
              />

              <svg width={size} height={size} className="block">
                {/* background ring */}
                <circle
                  cx={size / 2}
                  cy={size / 2}
                  r={r}
                  stroke="rgba(186,230,253,0.7)"
                  strokeWidth={stroke}
                  fill="none"
                />
                {/* progress ring */}
                <motion.circle
                  cx={size / 2}
                  cy={size / 2}
                  r={r}
                  strokeLinecap="round"
                  stroke="url(#skyGrad)"
                  strokeWidth={stroke}
                  fill="none"
                  strokeDasharray={`${dash}, ${circ}`}
                  initial={false}
                  animate={{ strokeDasharray: `${dash}, ${circ}` }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                  transform={`rotate(-90 ${size / 2} ${size / 2})`}
                />
                <defs>
                  <linearGradient id="skyGrad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#38bdf8" />
                    <stop offset="100%" stopColor="#0ea5e9" />
                  </linearGradient>
                </defs>
              </svg>

              {/* floating dots around circle */}
              <motion.div
                className="absolute inset-0"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              >
                <div className="absolute left-1/2 top-0 -translate-x-1/2 h-2 w-2 rounded-full bg-sky-400 shadow-[0_0_12px_rgba(56,189,248,0.9)]" />
                <div className="absolute right-2 top-1/2 -translate-y-1/2 h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_10px_rgba(103,232,249,0.9)]" />
              </motion.div>

              {/* Center time text inside circle on small screens */}
              <div className="sm:hidden absolute inset-0 grid place-items-center">
                <TimeDisplay
                  is24h={is24h}
                  showSeconds={showSeconds}
                  hours={hours}
                  minutes={minutes}
                  seconds={seconds}
                  meridiem={meridiem}
                />
              </div>
            </div>

            {/* Time + date */}
            <div className="hidden sm:block">
              <TimeDisplay
                is24h={is24h}
                showSeconds={showSeconds}
                hours={hours}
                minutes={minutes}
                seconds={seconds}
                meridiem={meridiem}
              />
              <div className="mt-3 text-sky-900/70 text-sm font-medium select-none">
                {dateLabel}
              </div>

              {/* subtle stat chips */}
              <div className="mt-5 flex flex-wrap gap-3">
                <Chip label="Blue neon" />
                <Chip label="Smooth animations" />
                <Chip label="Responsive" />
              </div>
            </div>
          </div>
        </div>

        {/* Footer note */}
        <div className="mt-4 text-center text-xs text-sky-800/60">
          Tip: اضغط على الأزرار لتبديل 12/24 والـ Seconds
        </div>
      </div>
    </div>
  );
}

function Chip({ label }: { label: string }) {
  return (
    <div className="px-3 py-1 rounded-full text-xs bg-sky-100 text-sky-800 border border-sky-200 shadow-sm">
      {label}
    </div>
  );
}

function TimeDisplay({
  is24h,
  showSeconds,
  hours,
  minutes,
  seconds,
  meridiem,
}: {
  is24h: boolean;
  showSeconds: boolean;
  hours: { h24: string; h12: string };
  minutes: string;
  seconds: string;
  meridiem: string;
}) {
  return (
    <div className="select-none">
      <div className="flex items-end gap-2">
        <div className="font-black tracking-tight text-5xl sm:text-6xl md:text-7xl text-sky-900 drop-shadow-[0_2px_12px_rgba(56,189,248,0.25)]">
          {is24h ? hours.h24 : hours.h12}
          <span className="opacity-70">:</span>
          {minutes}
          {showSeconds && (
            <>
              <span className="opacity-70">:</span>
              <span className="tabular-nums">{seconds}</span>
            </>
          )}
        </div>
        {!is24h && (
          <div className="mb-2 text-sky-600 font-semibold">{meridiem}</div>
        )}
      </div>
      <div className="mt-2 text-sky-700/80 font-medium">
        {greeting()}
      </div>
    </div>
  );
}

function greeting() {
  const h = new Date().getHours();
  if (h < 6) return "Good night";
  if (h < 12) return "Good morning";
  if (h < 18) return "Good afternoon";
  return "Good evening";
}
