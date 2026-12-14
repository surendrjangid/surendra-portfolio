import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, useScroll, useSpring } from 'motion/react';

export const CINEMATIC_EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Hairline scroll-progress bar pinned to the top of the viewport.
 */
export const ScrollProgressBar: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[2px] z-50 origin-left bg-gradient-to-r from-sky-400 via-teal-300 to-indigo-400 shadow-[0_0_10px_rgba(56,189,248,0.65)] pointer-events-none"
    />
  );
};

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}

/**
 * Smooth blur-to-crisp viewport reveal for sections, headings, and cards.
 */
export const Reveal: React.FC<RevealProps> = ({
  children,
  delay = 0,
  y = 32,
  className = '',
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y, scale: 0.97, filter: 'blur(6px)' }}
      whileInView={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.7, delay, ease: CINEMATIC_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

/**
 * Counts up numeric KPI values (e.g. "6+", "45+", "99.99%", "₹1Cr+") when scrolled into view.
 */
export const AnimatedCounter: React.FC<{ value: string }> = ({ value }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (!isInView) return;
    const match = value.match(/^([^\d.]*)([\d.]+)(.*)$/);
    if (!match) return;

    const [, prefix, numStr, suffix] = match;
    const target = parseFloat(numStr);
    const decimals = numStr.includes('.') ? numStr.split('.')[1].length : 0;
    const durationMs = 1100;
    const start = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / durationMs, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = target * eased;
      setDisplay(`${prefix}${current.toFixed(decimals)}${suffix}`);
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        setDisplay(value);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, value]);

  return <span ref={ref}>{display}</span>;
};

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  spotlightColor?: string;
}

/**
 * Interactive mouse-tracking spotlight surface inspired by modern Linear/Vercel UIs.
 */
export const SpotlightCard: React.FC<SpotlightCardProps> = ({
  children,
  className = '',
  spotlightColor = 'rgba(56, 189, 248, 0.12)',
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState({ x: -500, y: -500, opacity: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      opacity: 1,
    });
  };

  const handleMouseLeave = () => {
    setCoords((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative overflow-hidden ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px transition-opacity duration-300 z-0"
        style={{
          opacity: coords.opacity,
          background: `radial-gradient(520px circle at ${coords.x}px ${coords.y}px, ${spotlightColor}, transparent 45%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
};

const MARQUEE_ITEMS = [
  'Next.js 15',
  'React 19',
  'TypeScript',
  'Go (Golang)',
  'PostgreSQL',
  'Node.js',
  'Tailwind CSS',
  'Docker & Cloud Run',
  'Vercel Edge',
  'Razorpay & Stripe',
  'Redis',
  'Cloudflare',
];

/**
 * Infinite smooth tech-stack marquee with edge fade masks.
 */
export const TechMarquee: React.FC = () => {
  return (
    <div className="relative border-b border-slate-800/80 bg-[#060b1a] py-4 overflow-hidden select-none">
      <div className="pointer-events-none absolute inset-y-0 left-0 w-20 sm:w-32 bg-gradient-to-r from-[#060b1a] to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-20 sm:w-32 bg-gradient-to-l from-[#060b1a] to-transparent z-10" />

      <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
        {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
          <div
            key={idx}
            className="mx-2.5 px-4 py-1.5 rounded-full bg-slate-900/70 border border-slate-800/90 text-xs font-mono text-slate-300 flex items-center gap-2 whitespace-nowrap shadow-sm"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-sky-400/80" />
            <span>{item}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
