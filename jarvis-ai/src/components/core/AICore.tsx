import React from 'react';
import { motion } from 'framer-motion';

export const AICore: React.FC = () => {
  return (
    <div className="relative w-full h-full flex items-center justify-center">
      {/* Outer Ring */}
      <motion.div
        className="absolute w-64 h-64 rounded-full border-2 border-jarvis-primary/30"
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      />
      
      {/* Middle Ring */}
      <motion.div
        className="absolute w-48 h-48 rounded-full border-4 border-jarvis-secondary/50"
        animate={{ rotate: -360 }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
      />
      
      {/* Inner Ring */}
      <motion.div
        className="absolute w-32 h-32 rounded-full border-2 border-jarvis-accent/40"
        animate={{ rotate: 360 }}
        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
      />
      
      {/* Core Glow */}
      <motion.div
        className="absolute w-20 h-20 rounded-full bg-gradient-radial from-jarvis-primary/30 to-transparent glow-primary"
        animate={{ 
          scale: [1, 1.2, 1],
          opacity: [0.5, 0.8, 0.5],
        }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      />
      
      {/* Center Core */}
      <motion.div
        className="relative w-16 h-16 rounded-full bg-gradient-to-br from-jarvis-primary via-jarvis-secondary to-jarvis-accent glow-primary flex items-center justify-center"
        animate={{ 
          boxShadow: [
            '0 0 20px rgba(0, 212, 255, 0.5)',
            '0 0 40px rgba(0, 212, 255, 0.8)',
            '0 0 20px rgba(0, 212, 255, 0.5)',
          ],
        }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <motion.div
          className="w-8 h-8 rounded-full bg-white/90"
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        />
      </motion.div>
      
      {/* Orbiting Particles */}
      {[0, 1, 2, 3].map((i) => (
        <motion.div
          key={i}
          className="absolute w-3 h-3 rounded-full bg-jarvis-accent glow-accent"
          style={{ 
            top: '50%',
            left: '50%',
          }}
          animate={{ 
            rotate: 360,
            x: [Math.cos((i * Math.PI) / 2) * 100, Math.cos((i * Math.PI) / 2 + Math.PI * 2) * 100],
            y: [Math.sin((i * Math.PI) / 2) * 100, Math.sin((i * Math.PI) / 2 + Math.PI * 2) * 100],
          }}
          transition={{ 
            rotate: { duration: 8, repeat: Infinity, ease: "linear" },
            x: { duration: 8, repeat: Infinity, ease: "linear" },
            y: { duration: 8, repeat: Infinity, ease: "linear" },
          }}
        />
      ))}
    </div>
  );
};
