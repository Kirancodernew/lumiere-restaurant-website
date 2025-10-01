import React from 'react';
import { motion } from 'framer-motion';

interface LoadingSkeletonProps {
  variant?: 'text' | 'card' | 'image' | 'button' | 'avatar';
  width?: string;
  height?: string;
  className?: string;
  count?: number;
}

export const LoadingSkeleton: React.FC<LoadingSkeletonProps> = ({
  variant = 'text',
  width = 'w-full',
  height = 'h-4',
  className = '',
  count = 1
}) => {
  const getSkeletonClasses = () => {
    const baseClasses = 'bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 dark:from-gray-700 dark:via-gray-600 dark:to-gray-700 rounded animate-pulse';
    
    switch (variant) {
      case 'card':
        return `${baseClasses} w-full h-64 rounded-2xl`;
      case 'image':
        return `${baseClasses} w-full h-48 rounded-xl`;
      case 'button':
        return `${baseClasses} w-32 h-10 rounded-full`;
      case 'avatar':
        return `${baseClasses} w-12 h-12 rounded-full`;
      default:
        return `${baseClasses} ${width} ${height}`;
    }
  };

  return (
    <div className={className}>
      {Array.from({ length: count }).map((_, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: index * 0.1 }}
          className={`${getSkeletonClasses()} ${index > 0 ? 'mt-3' : ''}`}
        >
          <motion.div
            animate={{ x: [-100, 100] }}
            transition={{
              repeat: Infinity,
              duration: 1.5,
              ease: "easeInOut"
            }}
            className="h-full w-1/3 bg-gradient-to-r from-transparent via-white/20 to-transparent"
          />
        </motion.div>
      ))}
    </div>
  );
};

// Specific skeleton components
export const MenuCardSkeleton: React.FC = () => (
  <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden">
    <LoadingSkeleton variant="image" />
    <div className="p-6 space-y-3">
      <LoadingSkeleton width="w-3/4" height="h-6" />
      <LoadingSkeleton count={2} height="h-4" />
      <div className="flex justify-between items-center pt-4">
        <LoadingSkeleton width="w-20" height="h-6" />
        <LoadingSkeleton variant="button" />
      </div>
    </div>
  </div>
);

export const ReviewCardSkeleton: React.FC = () => (
  <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6">
    <div className="flex items-center space-x-4 mb-4">
      <LoadingSkeleton variant="avatar" />
      <div className="flex-1 space-y-2">
        <LoadingSkeleton width="w-32" height="h-5" />
        <LoadingSkeleton width="w-24" height="h-4" />
      </div>
    </div>
    <LoadingSkeleton count={3} height="h-4" className="space-y-2" />
  </div>
);