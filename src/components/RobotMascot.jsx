import { motion } from 'framer-motion';

/**
 * Cute 3D-toy robot mascot for Sim Lab.
 * Supports moods: 'idle' | 'happy' | 'thinking'
 */
export default function RobotMascot({ mood = 'idle', size = 64, className = '' }) {
  const isHappy = mood === 'happy';
  const isThinking = mood === 'thinking';

  return (
    <motion.div
      className={`inline-flex items-center justify-center select-none ${className}`}
      animate={
        isHappy
          ? { y: [0, -8, 0], rotate: [0, -4, 4, 0] }
          : { y: [0, -4, 0] }
      }
      transition={{
        duration: isHappy ? 0.9 : 2.6,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 120 120" className="h-full w-full drop-shadow-md">
        {/* Antenna */}
        <line x1="60" y1="14" x2="60" y2="28" stroke="#7C6BA8" strokeWidth="5" strokeLinecap="round" />
        <circle cx="60" cy="12" r="7" fill="#FF8E6B" stroke="#fff" strokeWidth="2.5" />

        {/* Ears */}
        <rect x="14" y="48" width="12" height="24" rx="6" fill="#BFAEFF" stroke="#fff" strokeWidth="2.5" />
        <rect x="94" y="48" width="12" height="24" rx="6" fill="#BFAEFF" stroke="#fff" strokeWidth="2.5" />

        {/* Head */}
        <rect x="24" y="28" width="72" height="62" rx="22" fill="#EDE8FF" stroke="#fff" strokeWidth="3.5" />

        {/* Visor */}
        <rect x="33" y="41" width="54" height="32" rx="13" fill="#2E294E" />

        {/* Eyes */}
        {isHappy ? (
          <>
            <path d="M42 56 Q47 50 52 56" stroke="#82DFBC" strokeWidth="3.5" fill="none" strokeLinecap="round" />
            <path d="M68 56 Q73 50 78 56" stroke="#82DFBC" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          </>
        ) : (
          <>
            <circle cx="47" cy="56" r="5" fill="#8AC9FF" />
            <circle cx="73" cy="56" r="5" fill={isThinking ? '#FFD166' : '#8AC9FF'} />
            <circle cx="48.5" cy="54.5" r="1.8" fill="#ffffff" />
            <circle cx="74.5" cy="54.5" r="1.8" fill="#ffffff" />
          </>
        )}

        {/* Cheeks */}
        <circle cx="38" cy="76" r="4.5" fill="#FFB399" opacity="0.85" />
        <circle cx="82" cy="76" r="4.5" fill="#FFB399" opacity="0.85" />

        {/* Mouth */}
        {isHappy ? (
          <path d="M52 76 Q60 84 68 76" stroke="#FF8E6B" strokeWidth="3.5" fill="none" strokeLinecap="round" />
        ) : isThinking ? (
          <circle cx="62" cy="78" r="3" fill="#FF8E6B" />
        ) : (
          <path d="M53 77 Q60 81 67 77" stroke="#7C6BA8" strokeWidth="3" fill="none" strokeLinecap="round" />
        )}

        {/* Mini body collar */}
        <rect x="40" y="92" width="40" height="16" rx="8" fill="#BAE0FF" stroke="#fff" strokeWidth="2.5" />
        <circle cx="60" cy="100" r="3.5" fill="#FF8E6B" />
      </svg>
    </motion.div>
  );
}
