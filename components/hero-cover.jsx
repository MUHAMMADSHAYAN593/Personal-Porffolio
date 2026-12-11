"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Box,
  Laptop,
  Play,
  Zap,
} from "lucide-react";
import { SiNextdotjs, SiPython, SiReact, SiTensorflow } from "react-icons/si";
import { usePortfolioUX } from "@/components/portfolio-ux-provider";

/* A small, deliberate graph mark for LangGraph (the icon set has no LangGraph glyph). */
function LangGraphMark(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M7.1 7.1 16.9 9.1M16.2 11.2 9.4 16.6M7.9 9.3l1.1 5.6"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <circle cx="6" cy="6" r="2.3" fill="currentColor" />
      <circle cx="18" cy="9.5" r="2.3" fill="currentColor" />
      <circle cx="9" cy="18" r="2.3" fill="currentColor" />
    </svg>
  );
}

const STACK = [
  {
    name: "Python",
    Icon: SiPython,
    color: "#FFD43B",
    bg: "rgba(55, 118, 171, 0.38)",
  },
  {
    name: "TensorFlow",
    Icon: SiTensorflow,
    color: "#FF8A00",
    bg: "rgba(255, 138, 0, 0.18)",
  },
  {
    name: "LangGraph",
    Icon: LangGraphMark,
    color: "#7EE787",
    bg: "rgba(126, 231, 135, 0.15)",
  },
  {
    name: "React",
    Icon: SiReact,
    color: "#61DAFB",
    bg: "rgba(97, 218, 251, 0.15)",
  },
  {
    name: "Next.js",
    Icon: SiNextdotjs,
    color: "#FFFFFF",
    bg: "rgba(0, 0, 0, 0.62)",
  },
];

const BRAIN_NODES = [
  [70, 78],
  [88, 64],
  [106, 74],
  [124, 62],
  [138, 82],
  [62, 98],
  [84, 94],
  [102, 90],
  [122, 96],
  [142, 104],
  [72, 118],
  [92, 114],
  [112, 118],
  [130, 120],
  [86, 136],
  [108, 134],
];

const BRAIN_LINKS = [
  [0, 1],
  [1, 2],
  [2, 3],
  [3, 4],
  [0, 5],
  [1, 6],
  [2, 7],
  [3, 8],
  [4, 9],
  [5, 6],
  [6, 7],
  [7, 8],
  [8, 9],
  [5, 10],
  [6, 11],
  [7, 12],
  [8, 13],
  [10, 11],
  [11, 12],
  [12, 13],
  [10, 14],
  [11, 14],
  [12, 15],
  [13, 15],
  [14, 15],
];

function StackIcon({ item, withLabel = false }) {
  return (
    <span
      className="hero-stack-icon"
      style={{ "--icon-bg": item.bg, "--icon-color": item.color }}
      title={item.name}
    >
      <item.Icon aria-hidden="true" />
      {withLabel && <span className="sr-only">{item.name}</span>}
    </span>
  );
}

function NeuralBrain() {
  return (
    <svg viewBox="0 0 200 200" className="hero-brain-svg" aria-hidden="true">
      <defs>
        <radialGradient id="hero-brain-core" cx="50%" cy="48%" r="50%">
          <stop offset="0%" stopColor="#FFD9B8" stopOpacity="0.55" />
          <stop offset="55%" stopColor="#FF8A4C" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#FF5A1F" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="hero-brain-stroke" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFE7D6" />
          <stop offset="55%" stopColor="#FFB27A" />
          <stop offset="100%" stopColor="#FF7A3D" />
        </linearGradient>
        <linearGradient id="hero-brain-fill" x1="0" y1="0" x2="0.8" y2="1">
          <stop offset="0%" stopColor="#FFE3C9" stopOpacity="0.5" />
          <stop offset="55%" stopColor="#FF9A5C" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#FF5A1F" stopOpacity="0.12" />
        </linearGradient>
        <filter id="hero-brain-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="3.2" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <ellipse cx="100" cy="102" rx="86" ry="78" fill="url(#hero-brain-core)" />

      <g
        transform="translate(16 16) scale(0.328)"
        fill="url(#hero-brain-fill)"
        stroke="url(#hero-brain-stroke)"
        strokeWidth="2"
        strokeLinejoin="round"
        filter="url(#hero-brain-glow)"
      >
        <path d="M184 0c30.9 0 56 25.1 56 56l0 400c0 30.9-25.1 56-56 56c-28.9 0-52.7-21.9-55.7-50.1c-5.2 1.4-10.7 2.1-16.3 2.1c-35.3 0-64-28.7-64-64c0-7.4 1.3-14.6 3.6-21.2C21.4 367.4 0 338.2 0 304c0-31.9 18.7-59.5 45.8-72.3C37.1 220.8 32 207 32 192c0-30.7 21.6-56.3 50.4-62.6C80.8 123.9 80 118 80 112c0-29.9 20.6-55.1 48.3-62.1C131.3 21.9 155.1 0 184 0z" />
        <path d="M328 0c28.9 0 52.6 21.9 55.7 49.9c27.8 7 48.3 32.1 48.3 62.1c0 6-.8 11.9-2.4 17.4c28.8 6.2 50.4 31.9 50.4 62.6c0 15-5.1 28.8-13.8 39.7C493.3 244.5 512 272.1 512 304c0 34.2-21.4 63.4-51.6 74.8c2.3 6.6 3.6 13.8 3.6 21.2c0 35.3-28.7 64-64 64c-5.6 0-11.1-.7-16.3-2.1c-3 28.2-26.8 50.1-55.7 50.1c-30.9 0-56-25.1-56-56l0-400c0-30.9 25.1-56 56-56z" />
      </g>

      <g
        transform="translate(100 100) scale(1.35) translate(-100 -100)"
        filter="url(#hero-brain-glow)"
      >
        <g fill="none" stroke="rgba(255, 220, 195, 0.42)" strokeWidth="0.9">
          {BRAIN_LINKS.map(([a, b], i) => (
            <line
              key={i}
              x1={BRAIN_NODES[a][0]}
              y1={BRAIN_NODES[a][1]}
              x2={BRAIN_NODES[b][0]}
              y2={BRAIN_NODES[b][1]}
            />
          ))}
        </g>
        <g>
          {BRAIN_NODES.map(([x, y], i) => (
            <circle
              key={i}
              className="hero-brain-node"
              cx={x}
              cy={y}
              r={i % 4 === 0 ? 3 : 2}
              fill={i % 3 === 0 ? "#FFE4C9" : "#FFB27A"}
              style={{ animationDelay: `${(i % 6) * 0.45}s` }}
            />
          ))}
        </g>
      </g>

      <g stroke="rgba(255, 210, 180, 0.55)" strokeWidth="1.2" strokeLinecap="round">
        <path d="M52 62h-9M150 132h9M58 148l-7 6M146 52l8-7" />
      </g>
      <g fill="#FFE8D6">
        <circle cx="43" cy="62" r="1.6" />
        <circle cx="159" cy="132" r="1.6" />
        <circle cx="51" cy="154" r="1.4" />
        <circle cx="154" cy="45" r="1.4" />
      </g>
    </svg>
  );
}

export default function HeroCover() {
  const sectionRef = useRef(null);
  const { playTick, playPop } = usePortfolioUX();

  const handlePointerMove = (event) => {
    const el = sectionRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    el.style.setProperty("--mx", x.toFixed(3));
    el.style.setProperty("--my", y.toFixed(3));
  };

  const resetPointer = () => {
    const el = sectionRef.current;
    if (!el) return;
    el.style.setProperty("--mx", "0");
    el.style.setProperty("--my", "0");
  };

  return (
    <section
      id="hero-cover"
      ref={sectionRef}
      onMouseMove={handlePointerMove}
      onMouseLeave={resetPointer}
      className="hero-cover"
      aria-label="Introduction"
    >
      {/* Layered stage light */}
      <div className="hero-bg" aria-hidden="true">
        <div className="hero-bg__base" />
        <div className="hero-bg__glow" />
        <div className="hero-bg__glow hero-bg__glow--left" />
        <div className="hero-bg__glow hero-bg__glow--right" />
        <div className="hero-bg__arc hero-bg__arc--a" />
        <div className="hero-bg__arc hero-bg__arc--b" />
        <div className="hero-bg__beam hero-bg__beam--a" />
        <div className="hero-bg__beam hero-bg__beam--b" />
        <div className="hero-bg__vignette" />
        <div className="hero-bg__grain" />
      </div>

      <div className="hero-orbit hero-orbit--left" aria-hidden="true" />
      <div className="hero-orbit hero-orbit--right" aria-hidden="true" />

      <div className="hero-shell">
        <div className="hero-main">
          {/* Authored floating panels: a code window, a neural tile and the AI core */}
          <div className="hero-floats" aria-hidden="true">
            <div className="hero-float hero-float--code hero-parallax hero-parallax--deep">
              <div className="hero-float__inner hero-float__inner--a">
                <div className="hero-code">
                  <div className="hero-code__bar">
                    <span className="hero-code__dots">
                      <i />
                      <i />
                      <i />
                    </span>
                    <span className="hero-code__file">build_better_ai.py</span>
                    <span className="hero-code__lang">Python</span>
                  </div>
                  <div className="hero-code__body">
                    <div className="hero-code__line">
                      <span className="hero-code__num">1</span>
                      <span className="hero-code__code">
                        <span className="tok-kw">def</span>{" "}
                        <span className="tok-fn">build_better_ai</span>
                        <span className="tok-punc">():</span>
                      </span>
                    </div>
                    <div className="hero-code__line" data-indent="1">
                      <span className="hero-code__num">2</span>
                      <span className="hero-code__code">
                        <span className="tok-call">learn</span>
                        <span className="tok-punc">()</span>
                      </span>
                    </div>
                    <div className="hero-code__line" data-indent="1">
                      <span className="hero-code__num">3</span>
                      <span className="hero-code__code">
                        <span className="tok-call">create</span>
                        <span className="tok-punc">()</span>
                      </span>
                    </div>
                    <div className="hero-code__line" data-indent="1">
                      <span className="hero-code__num">4</span>
                      <span className="hero-code__code">
                        <span className="tok-call">innovate</span>
                        <span className="tok-punc">()</span>
                      </span>
                    </div>
                    <div className="hero-code__line hero-code__line--active" data-indent="1">
                      <span className="hero-code__num">5</span>
                      <span className="hero-code__code">
                        <span className="tok-kw">return</span>{" "}
                        <span className="tok-call">impact</span>
                        <span className="tok-punc">()</span>
                      </span>
                      <span className="hero-code__caret" />
                    </div>
                  </div>
                  <div className="hero-code__foot">
                    <span className="hero-code__status" />
                    <span>agent online</span>
                    <span className="hero-code__sep">·</span>
                    <span>7 tools</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="hero-float hero-float--brackets hero-parallax">
              <div className="hero-float__inner hero-float__inner--b">
                <div className="hero-glass-tile hero-glass-tile--brackets">
                  <span>&lt;/&gt;</span>
                </div>
              </div>
            </div>

            <div className="hero-float hero-float--bars hero-parallax">
              <div className="hero-float__inner hero-float__inner--c">
                <div className="hero-glass-tile hero-glass-tile--bars">
                  <svg viewBox="0 0 64 44" aria-hidden="true">
                    <rect x="4" y="26" width="10" height="14" rx="2" fill="rgba(255,235,220,.45)" />
                    <rect x="20" y="18" width="10" height="22" rx="2" fill="rgba(255,235,220,.62)" />
                    <rect x="36" y="10" width="10" height="30" rx="2" fill="#FFD18A" />
                    <path
                      d="M46 8h9v9"
                      fill="none"
                      stroke="#FFD18A"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M55 8 44 19"
                      fill="none"
                      stroke="#FFD18A"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
              </div>
            </div>

            <div className="hero-float hero-float--studio hero-parallax hero-parallax--soft">
              <div className="hero-float__inner hero-float__inner--d">
                <div className="hero-studio">
                  <div className="hero-studio__media">
                    <Image
                      src="/images/workspace-portrait-card.webp"
                      alt=""
                      fill
                      unoptimized
                      className="object-cover"
                    />
                    <span className="hero-studio__live">
                      <i />
                      In the studio
                    </span>
                  </div>
                  <div className="hero-studio__foot">
                    <span>Build · Ship · Iterate</span>
                    <span>Karachi, PK</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="hero-float hero-float--brain hero-parallax hero-parallax--soft">
              <div className="hero-float__inner hero-float__inner--e">
                <div className="hero-brain">
                  <div className="hero-cube">
                    <div className="hero-cube__face hero-cube__face--back" />
                    <div className="hero-cube__face hero-cube__face--left" />
                    <div className="hero-cube__face hero-cube__face--right" />
                    <div className="hero-cube__face hero-cube__face--bottom" />
                    <div className="hero-cube__core">
                      <NeuralBrain />
                    </div>
                    <div className="hero-cube__face hero-cube__face--top" />
                    <div className="hero-cube__face hero-cube__face--front" />
                  </div>
                  <div className="hero-platform" />
                </div>
              </div>
            </div>

            <div className="hero-float hero-float--chart hero-parallax hero-parallax--deep">
              <div className="hero-float__inner hero-float__inner--f">
                <div className="hero-chart-card">
                  <div className="hero-chart-card__head">
                    <span>Inference workflow · UI concept</span>
                    <span className="hero-chart-card__delta">Illustrative</span>
                  </div>
                  <div className="hero-chart-card__value">
                    Prompt → Model → Output
                  </div>
                  <div className="hero-chart-card__spark-label">Prompt → Model → Output · no benchmark data</div>
                  {/* Decorative sparkline removed: no measured throughput benchmark is claimed. */}
                  {false && <svg viewBox="0 0 208 64" className="hero-chart-card__spark" aria-hidden="true">
                    <defs>
                      <linearGradient id="hero-chart-fill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#FFD18A" stopOpacity="0.34" />
                        <stop offset="100%" stopColor="#FFD18A" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M2 56 C 20 54, 28 46, 44 48 S 72 38, 88 41 S 116 28, 132 31 S 160 16, 178 19 S 196 8, 206 10 L 206 64 L 2 64 Z"
                      fill="url(#hero-chart-fill)"
                    />
                    <path
                      d="M2 56 C 20 54, 28 46, 44 48 S 72 38, 88 41 S 116 28, 132 31 S 160 16, 178 19 S 196 8, 206 10"
                      fill="none"
                      stroke="#FFD9A3"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    <circle cx="206" cy="10" r="3.2" fill="#FFE8C4" />
                    <circle cx="206" cy="10" r="7" fill="none" stroke="rgba(255,232,196,.35)" />
                  </svg>}
                </div>
              </div>
            </div>

            <div className="hero-float hero-float--servers hero-parallax">
              <div className="hero-float__inner hero-float__inner--g">
                <svg viewBox="0 0 200 160" className="hero-servers" aria-hidden="true">
                  <defs>
                    <linearGradient id="hero-server-fill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#2B0D06" />
                      <stop offset="100%" stopColor="#120302" />
                    </linearGradient>
                  </defs>
                  <ellipse cx="100" cy="140" rx="76" ry="12" fill="rgba(255,90,40,.12)" />
                  {[0, 1, 2].map((i) => (
                    <g key={i} transform={`translate(${20 + i * 12} ${18 + i * 32})`}>
                      <rect
                        x="0"
                        y="0"
                        width="126"
                        height="27"
                        rx="6"
                        fill="url(#hero-server-fill)"
                        stroke="rgba(255, 164, 122, 0.34)"
                      />
                      <rect x="9" y="8" width="52" height="11" rx="3" fill="rgba(255,255,255,.07)" />
                      <path d="M9 22h52" stroke="rgba(255,255,255,.08)" strokeLinecap="round" />
                      <circle cx="103" cy="13.5" r="2.4" fill="#34D399" />
                      <circle cx="112" cy="13.5" r="2.4" fill="#FF7A3D" />
                      <circle cx="121" cy="13.5" r="2.4" fill="rgba(255,255,255,.2)" />
                    </g>
                  ))}
                </svg>
              </div>
            </div>

            <span className="hero-cubelet hero-cubelet--a" />
            <span className="hero-cubelet hero-cubelet--b" />
            <span className="hero-cubelet hero-cubelet--c" />
          </div>

          <div className="hero-copy">
            <div className="hero-enter hero-enter-1">
              <div className="hero-intro-row">
                <span className="hero-avatar">
                  <Image
                    src="/images/campus-portrait-avatar.webp"
                    alt="Muhammad Shayan at DHA Suffa University"
                    fill
                    unoptimized
                    className="object-cover"
                    priority
                  />
                </span>
                <span className="hero-badge">
                  <span className="hero-badge__dot" />
                  Junior AI/ML Engineer
                </span>
              </div>
            </div>

            <h1 className="hero-title hero-enter hero-enter-2">
              <span className="hero-title__first">Muhammad</span>{" "}
              <span className="hero-title__last">Shayan</span>
            </h1>

            <p className="hero-subtitle hero-enter hero-enter-3">
              AI Engineer <span>| Agentic AI &amp; ML Systems</span>
            </p>

            <p className="hero-lede hero-enter hero-enter-3">
              Building intelligent systems — from LLM agents to scalable ML
              pipelines, and modern web experiences.
            </p>

            <ul className="hero-stack hero-enter hero-enter-4" aria-label="Core stack">
              {STACK.map((item) => (
                <li key={item.name}>
                  <span className="hero-stack-pill">
                    <StackIcon item={item} />
                    <span>{item.name}</span>
                  </span>
                </li>
              ))}
            </ul>

            <div className="hero-ctas hero-enter hero-enter-4">
              <Link
                href="#work"
                onClick={() => playPop()}
                onMouseEnter={() => playTick()}
                className="hero-cta-primary"
              >
                <span>Explore My Work</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="#motion"
                onClick={() => playPop()}
                onMouseEnter={() => playTick()}
                className="hero-cta-watch"
              >
                <span className="hero-play">
                  <Play className="w-4 h-4 fill-current" />
                </span>
                <span>Watch Intro</span>
              </Link>
            </div>
          </div>
        </div>

        <div className="hero-bottom">
          <div className="hero-info hero-enter hero-enter-4">
            <div className="hero-info__cell">
              <div className="hero-info__label">
                <Zap />
                My Focus
              </div>
              <p className="hero-info__focus">
                Generative AI · Agentic AI
                <br />
                Machine Learning · Inference Optimization
              </p>
            </div>

            <div className="hero-info__cell">
              <div className="hero-info__label">
                <Laptop />
                Currently Working On
              </div>
              <Link
                href="/projects/prepai"
                onClick={() => playPop()}
                onMouseEnter={() => playTick()}
                className="hero-info__working"
              >
                <span className="hero-info__play">
                  <Play className="w-3.5 h-3.5 fill-current" />
                </span>
                <span>
                  <span className="hero-info__working-title">PrepAI v2.4</span>
                  <span className="hero-info__working-sub">
                    Zod-gated interview dossiers
                  </span>
                </span>
              </Link>
            </div>

            <div className="hero-info__cell">
              <div className="hero-info__label">
                <Box />
                My Stack
              </div>
              <ul className="hero-info__stack" aria-label="Stack icons">
                {STACK.map((item) => (
                  <li key={item.name}>
                    <StackIcon item={item} withLabel />
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <Link
            href="#hero"
            onClick={() => playPop()}
            className="hero-signature hero-enter hero-enter-4"
          >
            <span className="hero-signature__pill">
              SHAYAN&apos;S LAB <span>·</span> BUILD <span>·</span> LEARN{" "}
              <span>·</span> INNOVATE
            </span>
            <ArrowDown className="hero-signature__arrow" />
          </Link>
        </div>
      </div>
    </section>
  );
}
