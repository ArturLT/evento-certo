"use client";

import {
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "framer-motion";
import { useEffect, useRef } from "react";

const FOLDS = 28;
const OUTER_RADIUS = 1150;
const HOLE_START = 400;
const RADIAL_STEPS = 24;
const EDGE_STEPS = 8;
const STRETCH_X = 1.3;
const CLOSE_AT = 0.88;
const KNOT_SIZE = 1.5;

type Geometry = {
  foldsA: string;
  foldsB: string;
  sheen: string;
  edge: string;
  hole: number;
};

function clamp01(value: number) {
  return Math.min(1, Math.max(0, value));
}

function buildGeometry(progress: number): Geometry {
  const t = clamp01(progress / CLOSE_AT);
  const hole = HOLE_START * Math.pow(1 - t, 1.5);
  const twist = 0.2 + 1.1 * t;
  const step = (Math.PI * 2) / FOLDS;

  const edgeRadius = (theta: number) =>
    hole * (1 + 0.07 * Math.cos(FOLDS * theta));

  const point = (theta: number, r: number, twistFrom: number) => {
    const angle = theta + twist * Math.exp(-(r - twistFrom) / 300);
    return `${(Math.cos(angle) * r).toFixed(1)} ${(Math.sin(angle) * r).toFixed(1)}`;
  };

  const spokes: string[][] = [];
  for (let i = 0; i < FOLDS; i++) {
    const theta = i * step;
    const r0 = edgeRadius(theta);
    const points: string[] = [];
    for (let k = 0; k <= RADIAL_STEPS; k++) {
      const f = k / RADIAL_STEPS;
      points.push(point(theta, r0 + (OUTER_RADIUS - r0) * Math.pow(f, 1.7), r0));
    }
    spokes.push(points);
  }

  // Every edge point gets the same twist so the scallops stay symmetric.
  const innerArc = (thetaStart: number) => {
    const points: string[] = [];
    for (let e = 1; e < EDGE_STEPS; e++) {
      const theta = thetaStart + (step * e) / EDGE_STEPS;
      const r = edgeRadius(theta);
      points.push(point(theta, r, r));
    }
    return points;
  };

  let foldsA = "";
  let foldsB = "";
  let sheen = "";
  const edgePoints: string[] = [];

  for (let i = 0; i < FOLDS; i++) {
    const start = spokes[i];
    const end = spokes[(i + 1) % FOLDS];
    const arc = innerArc(i * step);
    const wedge = `M${[...start].reverse().join("L")}L${arc.join("L")}L${end.join("L")}Z`;

    if (i % 2 === 0) foldsA += wedge;
    else foldsB += wedge;

    sheen += `M${start.join("L")}`;
    edgePoints.push(start[0], ...arc);
  }

  return {
    foldsA,
    foldsB,
    sheen,
    edge: `M${edgePoints.join("L")}Z`,
    hole,
  };
}

const INITIAL = buildGeometry(0);

function knotScale(progress: number) {
  const t = clamp01((progress - 0.78) / 0.17);
  const c = 1.7;
  const eased = 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2);
  return t === 0 ? 0 : eased * KNOT_SIZE;
}

type FabricHeroProps = {
  title: string;
};

export function FabricHero({ title }: FabricHeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const foldsARef = useRef<SVGPathElement>(null);
  const foldsBRef = useRef<SVGPathElement>(null);
  const sheenRef = useRef<SVGPathElement>(null);
  const edgeRef = useRef<SVGPathElement>(null);
  const stitchRef = useRef<SVGPathElement>(null);
  const shadowRef = useRef<SVGEllipseElement>(null);
  const knotRef = useRef<SVGGElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const titleScale = useTransform(scrollYProgress, [0, 0.9], [1, 0.84]);
  const titleY = useTransform(scrollYProgress, [0, 0.9], [0, -6]);
  const cueOpacity = useTransform(scrollYProgress, [0, 0.12], [1, 0]);
  const hemOpacity = useTransform(scrollYProgress, [0.72, 0.94], [0, 1]);

  const apply = (progress: number) => {
    const g = buildGeometry(progress);
    foldsARef.current?.setAttribute("d", g.foldsA);
    foldsBRef.current?.setAttribute("d", g.foldsB);
    sheenRef.current?.setAttribute("d", g.sheen);
    edgeRef.current?.setAttribute("d", g.edge);
    stitchRef.current?.setAttribute("d", g.edge);
    shadowRef.current?.setAttribute("rx", (g.hole * 1.1).toFixed(1));
    shadowRef.current?.setAttribute("ry", (g.hole * 1.1).toFixed(1));
    knotRef.current?.setAttribute(
      "transform",
      `scale(${knotScale(progress).toFixed(3)})`,
    );
  };

  useMotionValueEvent(scrollYProgress, "change", apply);

  useEffect(() => {
    apply(scrollYProgress.get());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <section ref={sectionRef} className="fabric-hero">
      <div className="fabric-stage">
        <motion.h1
          className="fabric-title"
          style={{ scale: titleScale, y: titleY }}
        >
          {title}
        </motion.h1>

        <svg
          className="fabric-svg"
          viewBox="-200 -400 400 800"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden
        >
          <defs>
            <radialGradient
              id="fabric-fold-a"
              gradientUnits="userSpaceOnUse"
              cx="0"
              cy="0"
              r="720"
            >
              <stop offset="0" stopColor="#a888bb" />
              <stop offset="0.14" stopColor="#c6a7d5" />
              <stop offset="0.48" stopColor="#e2cbeb" />
              <stop offset="1" stopColor="#f2e6f6" />
            </radialGradient>
            <radialGradient
              id="fabric-fold-b"
              gradientUnits="userSpaceOnUse"
              cx="0"
              cy="0"
              r="720"
            >
              <stop offset="0" stopColor="#8d6ca1" />
              <stop offset="0.14" stopColor="#b291c4" />
              <stop offset="0.48" stopColor="#d3b8e0" />
              <stop offset="1" stopColor="#e7d5ef" />
            </radialGradient>
            <radialGradient id="fabric-hole-shadow">
              <stop offset="0.72" stopColor="#4a2d58" stopOpacity="0" />
              <stop offset="1" stopColor="#4a2d58" stopOpacity="0.28" />
            </radialGradient>
            <linearGradient id="fabric-satin" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#eadaf1" />
              <stop offset="0.45" stopColor="#a987bc" />
              <stop offset="1" stopColor="#765a8c" />
            </linearGradient>
            <filter id="fabric-knot-shadow" x="-50%" y="-50%" width="200%" height="200%">
              <feDropShadow
                dx="0"
                dy="4"
                stdDeviation="5"
                floodColor="#4a2d58"
                floodOpacity="0.3"
              />
            </filter>
          </defs>

          <g transform={`scale(${STRETCH_X} 1)`}>
            <ellipse
              ref={shadowRef}
              cx="0"
              cy="0"
              rx={INITIAL.hole * 1.1}
              ry={INITIAL.hole * 1.1}
              fill="url(#fabric-hole-shadow)"
            />
            <path ref={foldsARef} d={INITIAL.foldsA} fill="url(#fabric-fold-a)" />
            <path ref={foldsBRef} d={INITIAL.foldsB} fill="url(#fabric-fold-b)" />
            <path
              ref={sheenRef}
              d={INITIAL.sheen}
              fill="none"
              stroke="#fff"
              strokeOpacity="0.38"
              strokeWidth="1.1"
              vectorEffect="non-scaling-stroke"
            />
            <path
              ref={edgeRef}
              d={INITIAL.edge}
              fill="none"
              stroke="#9474a8"
              strokeWidth="2.2"
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
            />
            <path
              ref={stitchRef}
              d={INITIAL.edge}
              transform="scale(1.07)"
              fill="none"
              stroke="#fff"
              strokeOpacity="0.8"
              strokeWidth="1"
              strokeDasharray="3 4"
              vectorEffect="non-scaling-stroke"
            />
          </g>

          <g ref={knotRef} transform="scale(0)" filter="url(#fabric-knot-shadow)">
            <path
              d="M-3 4C-10 22-22 40-30 64L-18 57L-11 68C-5 45 0 25 3 5Z"
              fill="#8d6ca1"
            />
            <path
              d="M3 4C10 22 22 40 30 64L18 57L11 68C5 45 0 25-3 5Z"
              fill="#7a5d90"
            />
            <path
              d="M0 0C-14-22-50-30-58-10C-64 6-34 14 0 0Z"
              fill="url(#fabric-satin)"
            />
            <path
              d="M0 0C14-22 50-30 58-10C64 6 34 14 0 0Z"
              fill="url(#fabric-satin)"
            />
            <path
              d="M-6-3C-20-17-42-20-49-9M6-3C20-17 42-20 49-9"
              fill="none"
              stroke="#fff"
              strokeOpacity="0.55"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
            <ellipse cx="0" cy="1" rx="9" ry="10.5" fill="#8d6ca1" />
            <ellipse cx="-2" cy="-2" rx="3.5" ry="4" fill="#fff" fillOpacity="0.35" />
          </g>
        </svg>

        <motion.div
          className="fabric-cue"
          style={{ opacity: cueOpacity }}
          aria-hidden
        >
          <span className="fabric-cue-label">role</span>
          <span className="fabric-cue-line" />
        </motion.div>

        <motion.div
          className="fabric-hem"
          style={{ opacity: hemOpacity }}
          aria-hidden
        />
      </div>
    </section>
  );
}
