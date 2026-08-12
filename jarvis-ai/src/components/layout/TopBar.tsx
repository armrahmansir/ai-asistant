import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { format } from 'date-fns';
import { Mic, Wifi, User, Settings, X, Minus, Square } from 'lucide-react';
import { useStore } from '@store/useStore';
import { VoiceWave } from '@core/VoiceWave';

export const TopBar: React.FC = () => {
  const { systemStatus, voiceState, currentTime, updateTime } = useStore();

  useEffect(() => {
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, [updateTime]);

  return (
    <motion.header 
      className="glass-panel fixed top-0 left-0 right-0 h-16 flex items-center justify-between px-6 z-50"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      {/* Left Section - Logo */}
      <div className="flex items-center gap-4">
        <motion.div 
          className="text-2xl font-bold text-gradient tracking-wider"
          whileHover={{ scale: 1.05 }}
        >
          JARVIS AI
        </motion.div>
        
        {/* Time Display */}
        <div className="hidden md:flex flex-col ml-8">
          <span className="text-lg font-light text-jarvis-primary">
            {format(currentTime, 'HH:mm:ss')}
          </span>
          <span className="text-xs text-gray-400">
            {format(currentTime, 'EEEE, MMMM d, yyyy')}
          </span>
        </div>
      </div>

      {/* Center - Voice Status */}
      <div className="flex items-center gap-4">
        <motion.div 
          className="flex items-center gap-3 px-4 py-2 rounded-full glass-card"
          whileHover={{ scale: 1.02 }}
        >
          <Mic 
            className={`w-5 h-5 ${voiceState.isListening ? 'text-jarvis-accent' : 'text-gray-400'}`} 
          />
          <VoiceWave isActive={voiceState.isListening} />
          <span className="text-sm text-gray-300 hidden lg:block">
            {voiceState.isListening ? 'Listening...' : 'Voice Ready'}
          </span>
        </motion.div>

        {/* Network Status */}
        <motion.div 
          className="flex items-center gap-2 px-3 py-2 rounded-lg glass-card"
          whileHover={{ scale: 1.05 }}
        >
          <Wifi className="w-4 h-4 text-jarvis-primary" />
          <span className="text-xs text-gray-300">{systemStatus.internetSpeed} Mbps</span>
        </motion.div>
      </div>

      {/* Right Section - System & Profile */}
      <div className="flex items-center gap-4">
        {/* System Stats Mini */}
        <div className="hidden xl:flex items-center gap-4 text-xs">
          <div className="flex items-center gap-2">
            <span className="text-gray-400">CPU</span>
            <div className="w-20 h-1.5 bg-gray-800 rounded-full overflow-hidden">
              <motion.div 
                className="h-full bg-gradient-to-r from-jarvis-primary to-jarvis-secondary"
                initial={{ width: 0 }}
                animate={{ width: `${systemStatus.cpu}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>
            <span className="text-jarvis-primary w-8">{systemStatus.cpu}%</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-gray-400">RAM</span>
            <div className="w-20 h-1.5 bg-gray-800 rounded-full overflow-hidden">
              <motion.div 
                className="h-full bg-gradient-to-r from-jarvis-secondary to-jarvis-accent"
                initial={{ width: 0 }}
                animate={{ width: `${systemStatus.ram}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>
            <span className="text-jarvis-secondary w-8">{systemStatus.ram}%</span>
          </div>
        </div>

        {/* Profile & Settings */}
        <div className="flex items-center gap-2 pl-4 border-l border-jarvis-primary/20">
          <motion.button
            className="p-2 rounded-lg hover:bg-jarvis-primary/10 transition-colors"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <User className="w-5 h-5 text-jarvis-primary" />
          </motion.button>
          <motion.button
            className="p-2 rounded-lg hover:bg-jarvis-primary/10 transition-colors"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <Settings className="w-5 h-5 text-gray-400" />
          </motion.button>
        </div>

        {/* Window Controls */}
        <div className="flex items-center gap-2 pl-4 border-l border-jarvis-primary/20">
          <motion.button className="p-2 hover:bg-gray-800 rounded" whileHover={{ scale: 1.1 }}>
            <Minus className="w-4 h-4 text-gray-400" />
          </motion.button>
          <motion.button className="p-2 hover:bg-gray-800 rounded" whileHover={{ scale: 1.1 }}>
            <Square className="w-4 h-4 text-gray-400" />
          </motion.button>
          <motion.button className="p-2 hover:bg-red-500/20 rounded" whileHover={{ scale: 1.1 }}>
            <X className="w-4 h-4 text-gray-400 hover:text-red-400" />
          </motion.button>
        </div>
      </div>
    </motion.header>
  );
};
