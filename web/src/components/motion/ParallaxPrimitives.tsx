import React, { useRef, useState, useEffect } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  type HTMLMotionProps,
} from 'framer-motion';

function useCanHoverPointer() {
  const [canHover, setCanHover] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const rm = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setCanHover(mq.matches && !rm.matches);
    update();
    mq.addEventListener('change', update);
    rm.addEventListener('change', update);
    return () => {
      mq.removeEventListener('change', update);
      rm.removeEventListener('change', update);
    };
  }, []);
  return canHover;
}

interface ParallaxCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  maxTilt?: number;
  sheen?: boolean;
  className?: string;
}

export function ParallaxCard({
  children,
  maxTilt = 7,
  sheen = true,
  className = '',
  ...rest
}: ParallaxCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const canHover = useCanHoverPointer();

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const smoothX = useSpring(x, { stiffness: 240, damping: 24, mass: 0.6 });
  const smoothY = useSpring(y, { stiffness: 240, damping: 24, mass: 0.6 });

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [maxTilt, -maxTilt]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-maxTilt, maxTilt]);
  const sheenBg = useTransform(
    [smoothX, smoothY],
    ([lx, ly]: number[]) =>
      `radial-gradient(360px circle at ${(lx + 0.5) * 100}% ${(ly + 0.5) * 100}%, rgba(229, 255, 0, 0.16), transparent 65%)`
  );

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!canHover || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    x.set(Math.max(-0.5, Math.min(0.5, nx)));
    y.set(Math.max(-0.5, Math.min(0.5, ny)));
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <div style={{ perspective: 1000 }} className="h-full">
      <motion.div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={
          canHover
            ? {
                rotateX,
                rotateY,
                transformStyle: 'preserve-3d',
              }
            : undefined
        }
        whileTap={{ scale: 0.99 }}
        transition={{ duration: 0.2 }}
        className={`relative h-full transition-shadow duration-300 ${className}`}
        {...(rest as HTMLMotionProps<'div'>)}
      >
        {sheen && canHover && (
          <motion.div
            aria-hidden="true"
            style={{ background: sheenBg }}
            className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          />
        )}
        {children}
      </motion.div>
    </div>
  );
}

interface ScrollRevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  yOffset?: number;
}

export function ScrollReveal({
  children,
  delay = 0,
  className = '',
  yOffset = 20,
}: ScrollRevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function DottedSpacer({ label }: { label?: string }) {
  return (
    <div className="dotted-spacer relative flex h-10 w-full items-center justify-between border-y border-[var(--border-wireframe)] px-4 sm:h-12 sm:px-6">
      <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-lime)] ring-1 ring-slate-900/20" />
      {label && (
        <span className="font-mono-tech rounded-full border border-[var(--border-wireframe)] bg-[var(--bg-primary)] px-3 py-0.5 text-[11px] font-medium uppercase tracking-wider text-[var(--text-muted-heading)]">
          {label}
        </span>
      )}
      <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-lime)] ring-1 ring-slate-900/20" />
    </div>
  );
}
