import React from 'react';
import { motion } from 'framer-motion';
import { quickActions } from '@data/modules';
import { cn } from '@utils/cn';

export const QuickActionBar: React.FC = () => {
  return (
    <motion.div
      className="fixed bottom-0 left-0 right-0 glass-panel h-20 z-40"
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
    >
      <div className="h-full flex items-center justify-center px-8">
        <div className="flex items-center gap-3">
          {quickActions.map((action, index) => {
            const Icon = action.icon;
            
            return (
              <motion.button
                key={action.id}
                className={cn(
                  "flex flex-col items-center gap-1 px-4 py-2 rounded-xl transition-all",
                  "hover:bg-jarvis-primary/10 border border-transparent hover:border-jarvis-primary/20"
                )}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + index * 0.05 }}
                whileHover={{ scale: 1.1, y: -4 }}
                whileTap={{ scale: 0.95 }}
              >
                <div className="relative">
                  <Icon className="w-6 h-6 text-gray-400 hover:text-jarvis-primary transition-colors" />
                  <motion.div
                    className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-jarvis-primary"
                    initial={{ scale: 0 }}
                    whileHover={{ scale: 1 }}
                  />
                </div>
                <span className="text-xs text-gray-500 group-hover:text-jarvis-primary transition-colors">
                  {action.label}
                </span>
              </motion.button>
            );
          })}
        </div>
      </div>
      
      {/* Top Border Glow */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-jarvis-primary/50 to-transparent" />
    </motion.div>
  );
};
