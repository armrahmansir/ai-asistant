import React from 'react';
import { motion } from 'framer-motion';
import { modules } from '@data/modules';
import { AICore } from '@core/AICore';
import { SystemStatusPanel } from '@dashboard/SystemStatusPanel';
import { ModuleCard } from '@dashboard/ModuleCard';

export const Dashboard: React.FC = () => {
  return (
    <div className="min-h-screen pt-16 pb-24 px-4 lg:px-8">
      {/* Main Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 max-w-[1920px] mx-auto">
        
        {/* Left Column - AI Core Visualization */}
        <motion.div 
          className="lg:col-span-3 glass-panel rounded-2xl p-6 min-h-[400px] flex items-center justify-center"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="relative w-full h-full min-h-[300px]">
            <AICore />
          </div>
        </motion.div>

        {/* Center Column - Module Grid */}
        <motion.div 
          className="lg:col-span-6 space-y-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          {/* Header */}
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-2xl font-bold text-white">Core Modules</h1>
              <p className="text-gray-400 text-sm">25 AI-powered systems operational</p>
            </div>
            <motion.div
              className="px-4 py-2 rounded-full bg-jarvis-primary/10 border border-jarvis-primary/20"
              animate={{ boxShadow: '0 0 20px rgba(0, 212, 255, 0.2)' }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <span className="text-jarvis-primary text-sm font-mono">ALL SYSTEMS ONLINE</span>
            </motion.div>
          </div>

          {/* Module Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
            {modules.map((module, index) => (
              <ModuleCard 
                key={module.id} 
                module={module} 
                index={index}
              />
            ))}
          </div>
        </motion.div>

        {/* Right Column - System Status */}
        <motion.div 
          className="lg:col-span-3 space-y-6"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <SystemStatusPanel />
          
          {/* Quick Stats */}
          <motion.div
            className="glass-panel rounded-2xl p-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <h3 className="text-lg font-semibold text-white mb-4">AI Performance</h3>
            
            <div className="space-y-4">
              {[
                { label: 'Response Time', value: '12ms', color: 'text-jarvis-accent' },
                { label: 'Accuracy', value: '99.7%', color: 'text-jarvis-primary' },
                { label: 'Uptime', value: '99.99%', color: 'text-jarvis-secondary' },
                { label: 'Tasks Completed', value: '1,247', color: 'text-jarvis-accent' },
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  className="flex items-center justify-between p-3 rounded-xl bg-jarvis-navy/30"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 + index * 0.1 }}
                  whileHover={{ scale: 1.02, backgroundColor: 'rgba(10, 17, 40, 0.5)' }}
                >
                  <span className="text-gray-400 text-sm">{stat.label}</span>
                  <span className={`font-bold ${stat.color}`}>{stat.value}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};
