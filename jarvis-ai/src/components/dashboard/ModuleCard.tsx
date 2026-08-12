import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle, XCircle, Loader2 } from 'lucide-react';
import { ModuleData } from '@data/modules';
import { cn } from '@utils/cn';

interface ModuleCardProps {
  module: ModuleData;
  index: number;
  onClick?: () => void;
}

export const ModuleCard: React.FC<ModuleCardProps> = ({ module, index, onClick }) => {
  const Icon = module.icon;
  
  const statusConfig = {
    active: { color: 'text-jarvis-accent', icon: CheckCircle, label: 'Active' },
    inactive: { color: 'text-gray-500', icon: XCircle, label: 'Inactive' },
    loading: { color: 'text-jarvis-primary', icon: Loader2, label: 'Loading' },
  };
  
  const status = statusConfig[module.status];
  const StatusIcon = status.icon;

  return (
    <motion.div
      className={cn(
        "glass-card rounded-2xl p-5 cursor-pointer card-hover group",
        "border border-jarvis-primary/10 hover:border-jarvis-primary/30"
      )}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.03, duration: 0.4 }}
      whileHover={{ 
        y: -4,
        scale: 1.02,
        boxShadow: '0 8px 30px rgba(0, 212, 255, 0.15)'
      }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <motion.div
            className="w-12 h-12 rounded-xl bg-gradient-to-br from-jarvis-primary/20 to-jarvis-secondary/20 flex items-center justify-center border border-jarvis-primary/20"
            whileHover={{ rotate: 360 }}
            transition={{ duration: 0.6 }}
          >
            <Icon className="w-6 h-6 text-jarvis-primary" />
          </motion.div>
          <div>
            <h3 className="font-semibold text-white group-hover:text-jarvis-primary transition-colors">
              {module.name}
            </h3>
            <div className="flex items-center gap-2 mt-1">
              <StatusIcon className={`w-3 h-3 ${status.color} ${module.status === 'loading' ? 'animate-spin' : ''}`} />
              <span className={`text-xs ${status.color}`}>{status.label}</span>
            </div>
          </div>
        </div>
        
        <motion.div
          className="opacity-0 group-hover:opacity-100 transition-opacity"
          initial={{ x: -10 }}
          whileHover={{ x: 0 }}
        >
          <ArrowRight className="w-5 h-5 text-jarvis-primary" />
        </motion.div>
      </div>

      {/* Description */}
      <p className="text-sm text-gray-400 mb-4 line-clamp-2">
        {module.description}
      </p>

      {/* Progress Bar */}
      <div className="space-y-2">
        <div className="flex justify-between text-xs">
          <span className="text-gray-500">Initialization</span>
          <span className="text-jarvis-primary font-mono">{module.progress}%</span>
        </div>
        <div className="h-1.5 bg-gray-800 rounded-full overflow-hidden">
          <motion.div
            className={cn(
              "h-full rounded-full",
              module.progress >= 90 ? "bg-gradient-to-r from-jarvis-accent to-jarvis-primary" :
              module.progress >= 70 ? "bg-gradient-to-r from-jarvis-primary to-jarvis-secondary" :
              "bg-gradient-to-r from-jarvis-secondary to-gray-500"
            )}
            initial={{ width: 0 }}
            animate={{ width: `${module.progress}%` }}
            transition={{ duration: 1, delay: 0.2 }}
          />
        </div>
      </div>

      {/* Glow Effect on Hover */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-jarvis-primary/0 to-jarvis-primary/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
    </motion.div>
  );
};
