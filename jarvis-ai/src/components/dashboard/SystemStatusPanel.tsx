import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, HardDrive, Thermometer, Wifi, Zap, Database } from 'lucide-react';
import { useStore } from '@store/useStore';

export const SystemStatusPanel: React.FC = () => {
  const { systemStatus } = useStore();

  const stats = [
    { label: 'CPU Usage', value: systemStatus.cpu, icon: Cpu, color: 'from-jarvis-primary to-jarvis-secondary' },
    { label: 'GPU Usage', value: systemStatus.gpu, icon: Zap, color: 'from-jarvis-secondary to-jarvis-accent' },
    { label: 'RAM Usage', value: systemStatus.ram, icon: Database, color: 'from-jarvis-accent to-jarvis-primary' },
    { label: 'Disk Usage', value: systemStatus.disk, icon: HardDrive, color: 'from-jarvis-primary to-jarvis-blue' },
    { label: 'Temperature', value: `${systemStatus.temperature}°C`, icon: Thermometer, color: 'from-jarvis-blue to-jarvis-secondary' },
    { label: 'Network', value: `${systemStatus.network}%`, icon: Wifi, color: 'from-jarvis-accent to-jarvis-primary' },
  ];

  return (
    <motion.div
      className="glass-panel rounded-2xl p-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
    >
      <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
        <Cpu className="w-5 h-5 text-jarvis-primary" />
        System Status
      </h3>
      
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          const numericValue = typeof stat.value === 'number' ? stat.value : 0;
          
          return (
            <motion.div
              key={stat.label}
              className="bg-jarvis-navy/50 rounded-xl p-4 border border-jarvis-primary/10"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 + index * 0.05 }}
              whileHover={{ scale: 1.05, borderColor: 'rgba(0, 212, 255, 0.3)' }}
            >
              <div className="flex items-center gap-2 mb-2">
                <Icon className="w-4 h-4 text-gray-400" />
                <span className="text-xs text-gray-400">{stat.label}</span>
              </div>
              
              <div className="flex items-end justify-between">
                <span className="text-xl font-bold text-white">
                  {typeof stat.value === 'number' ? `${stat.value}%` : stat.value}
                </span>
                
                {typeof stat.value === 'number' && (
                  <div className="w-12 h-1 bg-gray-800 rounded-full overflow-hidden">
                    <motion.div
                      className={`h-full bg-gradient-to-r ${stat.color}`}
                      initial={{ width: 0 }}
                      animate={{ width: `${Math.min(numericValue, 100)}%` }}
                      transition={{ duration: 0.8, delay: 0.5 }}
                    />
                  </div>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
};
