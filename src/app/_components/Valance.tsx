"use client";

import { motion, type Variants } from "framer-motion";

const SWAGS = [
  { from: 0, to: 140, depth: 58 },
  { from: 130, to: 270, depth: 66 },
  { from: 260, to: 400, depth: 58 },
];

const TOP = 16;

const DROP_ORDER = [1, 0, 2];

function swagCurve(from: number, to: number, depth: number) {
  const mid = (from + to) / 2;
  return `M${from} ${TOP}Q${mid} ${depth * 2 - TOP} ${to} ${TOP}`;
}

const swagVariants: Variants = {
  raised: { scaleY: 0.04, opacity: 0 },
  lowered: (order: number) => ({
    scaleY: 1,
    opacity: 1,
    transition: {
      scaleY: { type: "spring", stiffness: 140, damping: 9, mass: 0.9, delay: order * 0.14 },
      opacity: { duration: 0.15, delay: order * 0.14 },
    },
  }),
};

const tasselVariants: Variants = {
  raised: { y: -26, opacity: 0, rotate: 0 },
  lowered: (order: number) => ({
    y: 0,
    opacity: 1,
    rotate: [0, 14, -9, 5, -2, 0],
    transition: {
      y: { type: "spring", stiffness: 160, damping: 11, delay: 0.35 + order * 0.12 },
      opacity: { duration: 0.2, delay: 0.35 + order * 0.12 },
      rotate: { duration: 1.8, ease: "easeOut", delay: 0.45 + order * 0.12 },
    },
  }),
};

const swagOrigin = { originX: 0.5, originY: 0 };

function Tassel({ x, order }: { x: number; order: number }) {
  return (
    <g transform={`translate(${x} ${TOP + 6})`}>
      <motion.g variants={tasselVariants} custom={order} style={swagOrigin}>
        <path d="M0 0V14" stroke="var(--fabric-stroke)" strokeWidth="1.2" />
        <circle cx="0" cy="17" r="4" fill="var(--fabric-mid)" />
        <path d="M-4 20L-6 40H6L4 20Z" fill="url(#valance-tassel)" />
        <path
          d="M-3 24V39M0 24V40M3 24V39"
          stroke="#fff"
          strokeOpacity="0.35"
          strokeWidth="0.7"
        />
      </motion.g>
    </g>
  );
}

export function Valance() {
  return (
    <svg
      className="valance"
      viewBox="0 0 400 90"
      preserveAspectRatio="none"
      aria-hidden
    >
      <defs>
        <linearGradient id="valance-swag" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--fabric-light)" />
          <stop offset="0.6" stopColor="var(--fabric-mid)" />
          <stop offset="1" stopColor="var(--fabric-deep)" />
        </linearGradient>
        <linearGradient id="valance-tassel" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--fabric-mid)" />
          <stop offset="1" stopColor="var(--fabric-stroke)" />
        </linearGradient>
        <pattern
          id="valance-pleats"
          width="12"
          height="20"
          patternUnits="userSpaceOnUse"
        >
          <rect width="12" height="20" fill="var(--fabric-pleat)" />
          <rect width="4" height="20" fill="var(--fabric-pleat-dark)" />
          <rect x="4" width="1" height="20" fill="var(--fabric-highlight)" />
        </pattern>
        <filter id="valance-shadow" x="-5%" y="-20%" width="110%" height="160%">
          <feDropShadow
            dx="0"
            dy="3"
            stdDeviation="3"
            floodColor="#4a2d58"
            floodOpacity="0.16"
          />
        </filter>
      </defs>

      <g filter="url(#valance-shadow)">
        <rect x="0" y="0" width="400" height={TOP + 2} fill="url(#valance-pleats)" />
        {SWAGS.map(({ from, to, depth }, index) => (
          <motion.g
            key={from}
            variants={swagVariants}
            custom={DROP_ORDER[index]}
            style={swagOrigin}
          >
            <path
              d={`${swagCurve(from, to, depth)}Z`}
              fill="url(#valance-swag)"
              stroke="var(--fabric-mid)"
              strokeWidth="0.8"
            />
            {[0.78, 0.56, 0.34].map((k) => (
              <path
                key={k}
                d={swagCurve(from + 6, to - 6, TOP + (depth - TOP) * k)}
                fill="none"
                stroke={k === 0.56 ? "var(--fabric-stroke)" : "#fff"}
                strokeOpacity={k === 0.56 ? 0.35 : 0.6}
                strokeWidth="1"
              />
            ))}
            <path
              d={swagCurve(from + 3, to - 3, depth - 4)}
              fill="none"
              stroke="#fff"
              strokeOpacity="0.85"
              strokeWidth="0.8"
              strokeDasharray="2.5 3"
            />
          </motion.g>
        ))}
        <rect x="0" y="0" width="400" height="3" fill="var(--fabric-stroke)" />
      </g>

      <Tassel x={135} order={0} />
      <Tassel x={265} order={1} />
    </svg>
  );
}
