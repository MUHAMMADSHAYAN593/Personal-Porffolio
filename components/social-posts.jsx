"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { SiLinkedin } from "react-icons/si";
import { usePortfolioUX } from "@/components/portfolio-ux-provider";

const PROFILE_URL =
  "https://www.linkedin.com/in/muhammad-shayan-akhlaq-b98872283/";
const EMBED_WIDTH = 504;

const POSTS = [
  {
    id: "7505197639425212416",
    height: 1718,
    tag: "Agentic AI",
    title: "Multi-agent research system",
  },
  {
    id: "7493599314234109953",
    height: 1065,
    tag: "NLP",
    title: "CineMatch movie recommendations",
  },
  {
    id: "7487769659627225091",
    height: 773,
    tag: "Machine Learning",
    title: "Student mental health prediction",
  },
  {
    id: "7482720248908021760",
    height: 963,
    tag: "Data Science",
    title: "Heart disease prediction",
  },
  {
    id: "7453082490400985088",
    height: 1597,
    tag: "React Native",
    title: "Restate real estate app",
  },
  {
    id: "7451276761398456320",
    height: 1891,
    tag: "Mobile",
    title: "Movie app with Expo",
  },
  {
    id: "7446124907886788608",
    height: 1109,
    tag: "Web / 3D",
    title: "Roomify architecture builder",
  },
];

function LinkedInPost({ post, index }) {
  const frameRef = useRef(null);
  const [scale, setScale] = useState(1);
  const [loaded, setLoaded] = useState(false);
  const { playPop, playTick } = usePortfolioUX();

  useEffect(() => {
    const el = frameRef.current;
    if (!el) return;

    const update = () => {
      const width = el.clientWidth;
      if (width > 0) {
        setScale(Math.min(1, width / EMBED_WIDTH));
      }
    };

    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <article className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--card)] p-2 shadow-[0_24px_60px_-48px_rgba(10,10,11,0.55)]">
      <div className="flex items-center justify-between gap-3 px-2 pb-2.5 pt-1">
        <div className="flex min-w-0 items-center gap-2">
          <span className="font-mono text-[10px] tabular-nums text-[var(--muted-foreground)]">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="h-3 w-px bg-[var(--border-strong)]" />
          <span className="truncate font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--muted-foreground)]">
            {post.tag}
          </span>
        </div>
        <a
          href={`https://www.linkedin.com/feed/update/urn:li:ugcPost:${post.id}/`}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => playPop()}
          onMouseEnter={() => playTick()}
          aria-label={`Open the ${post.title} post on LinkedIn`}
          className="inline-flex flex-shrink-0 items-center gap-1.5 rounded-full border border-[var(--border)] px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.1em] text-[var(--muted-foreground)] transition-colors hover:border-[#0A66C2]/40 hover:text-[#0A66C2]"
        >
          <SiLinkedin className="h-3 w-3" />
          <ArrowUpRight className="h-3 w-3" />
        </a>
      </div>

      <div
        ref={frameRef}
        className="relative mx-auto w-full max-w-[504px] overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)]"
        style={{ aspectRatio: `${EMBED_WIDTH} / ${post.height}` }}
      >
        {!loaded && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-[var(--muted-foreground)]">
            <SiLinkedin className="h-5 w-5 text-[#0A66C2]/60" />
            <span className="font-mono text-[9px] uppercase tracking-[0.16em]">
              Loading post
            </span>
          </div>
        )}
        <iframe
          src={`https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:${post.id}`}
          width={EMBED_WIDTH}
          height={post.height}
          title={`LinkedIn post: ${post.title} — Muhammad Shayan`}
          loading="lazy"
          allowFullScreen
          onLoad={() => setLoaded(true)}
          className="absolute left-1/2 top-0 z-10 max-w-none border-0"
          style={{
            transform: `translateX(-50%) scale(${scale})`,
            transformOrigin: "top center",
          }}
        />
      </div>
    </article>
  );
}

export default function SocialPosts() {
  const { playPop, playTick } = usePortfolioUX();

  return (
    <section
      id="social"
      className="border-y border-[var(--border)] bg-[var(--surface-subtle)]/45 py-16 md:py-24"
    >
      <div className="editorial-container">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="mb-2 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--muted-foreground)]">
              <span className="font-bold text-[#0A66C2]">07.1</span>
              <span>●</span>
              <span>From the feed</span>
            </div>
            <h2 className="text-2xl font-bold tracking-tight text-[var(--foreground)] md:text-3xl">
              Social Posts<span className="text-[#0A66C2]">.</span>
            </h2>
            <p className="mt-1 max-w-xl text-sm text-[var(--muted-foreground)]">
              Build logs and shipped experiments, posted as they happen — agents,
              ML models, mobile apps, and 3D tools.
            </p>
          </div>

          <a
            href={PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => playPop()}
            onMouseEnter={() => playTick()}
            className="inline-flex items-center gap-1.5 self-start text-xs font-mono text-[var(--muted-foreground)] transition-colors hover:text-[#0A66C2] sm:self-auto"
          >
            <SiLinkedin className="h-3.5 w-3.5" />
            Follow on LinkedIn
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:items-start">
          {[POSTS.slice(0, 4), POSTS.slice(4)].map((column, columnIndex) => (
            <div key={columnIndex} className="flex flex-col gap-6">
              {column.map((post, index) => (
                <LinkedInPost
                  key={post.id}
                  post={post}
                  index={columnIndex * 4 + index}
                />
              ))}
            </div>
          ))}
        </div>

        <p className="mt-2 text-center font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--muted-foreground)]">
          Seven posts · embedded from LinkedIn
        </p>
      </div>
    </section>
  );
}
