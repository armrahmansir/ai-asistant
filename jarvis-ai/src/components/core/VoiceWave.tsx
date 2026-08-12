import React from 'react';
import { motion } from 'framer-motion';

interface VoiceWaveProps {
  isActive?: boolean;
  bars?: number;
}

export const VoiceWave: React.FC<VoiceWaveProps> = ({ isActive = false, bars = 5 }) => {
  return (
    <div className="voice-wave h-8 items-center justify-center">
      {Array.from({ length: bars }).map((_, i) => (
        <motion.div
          key={i}
          className="voice-wave-bar"
          animate={isActive ? {
            height: [4, 16 + Math.random() * 8, 4],
          } : { height: 4 }}
          transition={{
            duration: 0.5,
            repeat: Infinity,
            delay: i * 0.1,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
};
