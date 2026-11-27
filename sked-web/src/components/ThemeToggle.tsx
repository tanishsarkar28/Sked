import React from 'react';
import Switch from '@/components/ui/sky-toggle';

export const ThemeToggle: React.FC<{ className?: string; size?: number | string }> = ({
  className = '',
  size = 14,
}) => {
  return (
    <div className={`flex items-center justify-center transition-transform hover:scale-105 active:scale-95 ${className}`}>
      <Switch size={size} />
    </div>
  );
};

export default ThemeToggle;

