import React from 'react';
import { motion } from 'framer-motion';
import { sidebarItems } from '@data/modules';
import { useStore } from '@store/useStore';
import { cn } from '@utils/cn';

export const Sidebar: React.FC = () => {
  const { sidebarOpen, activeModule, setActiveModule, toggleSidebar } = useStore();

  return (
    <>
      {/* Toggle Button */}
      <motion.button
        className="fixed left-4 top-20 z-40 p-2 rounded-lg glass-card hover:bg-jarvis-primary/10 transition-colors"
        onClick={toggleSidebar}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
      >
        <svg 
          className={`w-5 h-5 text-jarvis-primary transition-transform ${!sidebarOpen ? 'rotate-180' : ''}`}
          fill="none" 
          viewBox="0 0 24 24" 
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 19l-7-7 7-7m8 14l-7-7 7-7" />
        </svg>
      </motion.button>

      {/* Sidebar */}
      <motion.aside
        className={cn(
          "fixed left-0 top-16 bottom-0 w-20 lg:w-64 glass-panel z-30 flex flex-col py-6 transition-all duration-300",
          !sidebarOpen && "-translate-x-full lg:-translate-x-0 lg:w-20"
        )}
        initial={{ x: -100 }}
        animate={{ x: sidebarOpen ? 0 : 0 }}
        transition={{ duration: 0.3 }}
      >
        {/* Navigation Items */}
        <nav className="flex-1 px-3 space-y-1 overflow-y-auto">
          {sidebarItems.map((item, index) => {
            const Icon = item.icon;
            const isActive = activeModule === item.id;
            
            return (
              <motion.button
                key={item.id}
                className={cn(
                  "w-full flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200 group",
                  isActive 
                    ? "bg-jarvis-primary/20 border border-jarvis-primary/30" 
                    : "hover:bg-jarvis-primary/10 border border-transparent"
                )}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ x: 4, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setActiveModule(item.id)}
              >
                <Icon 
                  className={cn(
                    "w-5 h-5 flex-shrink-0 transition-colors",
                    isActive ? "text-jarvis-primary" : "text-gray-400 group-hover:text-jarvis-primary"
                  )} 
                />
                <span 
                  className={cn(
                    "text-sm font-medium whitespace-nowrap transition-opacity lg:opacity-100",
                    !sidebarOpen && "lg:hidden"
                  )}
                >
                  {item.label}
                </span>
                
                {/* Active Indicator */}
                {isActive && (
                  <motion.div
                    className="ml-auto w-1.5 h-1.5 rounded-full bg-jarvis-primary glow-primary"
                    layoutId="activeIndicator"
                  />
                )}
              </motion.button>
            );
          })}
        </nav>

        {/* Bottom Section - Version */}
        <div className="px-3 pt-4 mt-auto border-t border-jarvis-primary/10">
          <motion.div 
            className="text-xs text-gray-500 text-center lg:text-left"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <p className="font-mono">JARVIS AI</p>
            <p className="text-gray-600">v1.0.0</p>
          </motion.div>
        </div>
      </motion.aside>
    </>
  );
};
