import React, { useEffect } from 'react';
import { motion, animate, useMotionValue, useReducedMotion, useTransform } from 'motion/react';

/*
  "360° loop" hero mark: a broad white band looping from the top-left, down and
  round the bottom, up to an arrowhead at the top-right, around three lines:
    School ERP + LMS
    [One Platform]  →  arrows to the lines above and below
    Administration + Academics
  On load the band draws in once, then the "360°" badge travels one lap round
  the band and settles at the bottom. After that nothing moves.
*/

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

const TEAL = '#2BB3CF';
const TEAL_LIGHT = '#5FD0E6';
const TEXT = '#FFFFFF';
const NAVY = '#0A2240';

// Ellipse geometry (viewBox 900 × 238) — a wide, flat loop.
const CX = 450;
const CY = 118;
const RX = 430;
const RY = 100;
const BAND = 12;

// 270° arc from top-left (t=240°) round the bottom to top-right (t=330°).
const LOOP_ARC = 'M 235 31.4 A 430 100 0 1 0 822.4 68';
// Solid arrowhead at the arc's end, pointing along its direction of travel.
const LOOP_HEAD = 'M 802 59.8 L 828.5 52.8 L 816.2 83.3 Z';

const BADGE_REST_DEG = 90; // bottom of the ellipse
const BADGE_START_DEG = BADGE_REST_DEG + 360; // one full lap, same direction as the arrow

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: EASE_OUT },
});

const draw = (delay: number, duration = 0.6) => ({
  initial: { pathLength: 0, opacity: 0 },
  animate: { pathLength: 1, opacity: 1 },
  transition: {
    pathLength: { duration, delay, ease: EASE_OUT },
    opacity: { duration: 0.2, delay },
  },
});

export const HeroOrbit: React.FC<{ className?: string }> = ({ className = '' }) => {
  const reduceMotion = useReducedMotion();

  // Badge position on the ellipse, driven by an angle (degrees).
  const angle = useMotionValue(reduceMotion ? BADGE_REST_DEG : BADGE_START_DEG);
  const badgeX = useTransform(angle, (deg) => CX + RX * Math.cos((deg * Math.PI) / 180));
  const badgeY = useTransform(angle, (deg) => CY + RY * Math.sin((deg * Math.PI) / 180));

  useEffect(() => {
    if (reduceMotion) {
      angle.set(BADGE_REST_DEG);
      return;
    }
    const controls = animate(angle, BADGE_REST_DEG, {
      duration: 2.4,
      delay: 1.7,
      ease: [0.45, 0, 0.2, 1],
    });
    return () => controls.stop();
  }, [angle, reduceMotion]);

  return (
    <svg
      viewBox="0 0 900 238"
      className={className}
      role="img"
      aria-label="School ERP + LMS. One platform for Administration + Academics, 360°."
      style={{ fontFamily: 'inherit', overflow: 'visible' }}
    >
      <defs>
        <linearGradient id="hero-orbit-band" gradientUnits="userSpaceOnUse" x1="20" x2="880" y1="0" y2="0">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#E6F4F8" />
        </linearGradient>
        <linearGradient id="hero-orbit-underline" gradientUnits="userSpaceOnUse" x1="330" x2="720" y1="0" y2="0">
          <stop offset="0%" stopColor={TEAL} stopOpacity="0.95" />
          <stop offset="100%" stopColor={TEAL} stopOpacity="0.35" />
        </linearGradient>
      </defs>

      {/* Broad white 360° loop band */}
      <motion.path
        d={LOOP_ARC}
        fill="none"
        stroke="url(#hero-orbit-band)"
        strokeWidth={BAND}
        strokeLinecap="round"
        {...draw(0.1, 1.5)}
      />
      <motion.path
        d={LOOP_HEAD}
        fill="#FFFFFF"
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.35, delay: 1.5, ease: EASE_OUT }}
        style={{ transformOrigin: '819px 68px' }}
      />

      {/* Line 1 — School ERP + LMS */}
      <motion.text
        x={400}
        y={72}
        fontSize={30}
        fontWeight={600}
        letterSpacing="0.01em"
        fill={TEXT}
        {...fadeUp(0.35)}
      >
        School ERP<tspan fill={TEAL}> + </tspan>LMS
      </motion.text>

      {/* Line 2 — One Platform pill */}
      <motion.g {...fadeUp(0.6)}>
        <rect
          x={118}
          y={94}
          width={196}
          height={40}
          rx={20}
          fill="#FFFFFF"
          fillOpacity={0.05}
          stroke={TEAL}
          strokeWidth={1.5}
          strokeOpacity={0.8}
        />
        <text
          x={216}
          y={120}
          textAnchor="middle"
          fontSize={16}
          fontWeight={700}
          letterSpacing="0.16em"
          fill="#FFFFFF"
        >
          ONE PLATFORM
        </text>
      </motion.g>

      {/* Connector arrows from the pill */}
      <motion.path
        d="M 300 92 Q 318 62 384 62"
        fill="none"
        stroke={TEAL}
        strokeOpacity={0.85}
        strokeWidth={1.6}
        strokeLinecap="round"
        {...draw(0.85)}
      />
      <motion.path
        d="M 377 57.5 L 384 62 L 377 66.5"
        fill="none"
        stroke={TEAL}
        strokeOpacity={0.85}
        strokeWidth={1.6}
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.3, duration: 0.3 }}
      />
      <motion.path
        d="M 260 136 Q 266 158 318 156"
        fill="none"
        stroke={TEAL}
        strokeOpacity={0.85}
        strokeWidth={1.6}
        strokeLinecap="round"
        {...draw(1.0)}
      />
      <motion.path
        d="M 311 151.5 L 318 156 L 311 160.5"
        fill="none"
        stroke={TEAL}
        strokeOpacity={0.85}
        strokeWidth={1.6}
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.45, duration: 0.3 }}
      />

      {/* Line 3 — Administration + Academics */}
      <motion.text
        x={332}
        y={164}
        fontSize={27}
        fontWeight={600}
        letterSpacing="0.01em"
        fill={TEAL_LIGHT}
        {...fadeUp(0.9)}
      >
        Administration<tspan fill={TEXT}> + </tspan>Academics
      </motion.text>
      <motion.path
        d="M 330 178 L 720 178"
        stroke="url(#hero-orbit-underline)"
        strokeWidth={2.2}
        strokeLinecap="round"
        {...draw(1.2, 0.9)}
      />

      {/* "360°" badge: rides one lap round the band, then rests at the bottom */}
      <motion.g style={{ x: badgeX, y: badgeY }}>
        <motion.g
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 1.5 }}
        >
          <rect
            x={-50}
            y={-20}
            width={100}
            height={40}
            rx={20}
            fill={NAVY}
            stroke={TEAL}
            strokeWidth={2}
          />
          <text
            x={0}
            y={7.5}
            textAnchor="middle"
            fontSize={21}
            fontWeight={800}
            letterSpacing="0.06em"
            fill="#FFFFFF"
          >
            360°
          </text>
        </motion.g>
      </motion.g>
    </svg>
  );
};

export default HeroOrbit;
