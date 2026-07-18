'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  hoverable?: boolean;
  padded?: boolean;
}

export const Card: React.FC<CardProps> = ({
  children,
  hoverable = false,
  padded = true,
  className = '',
  ...props
}) => {
  const cardStyles = `
    bg-white 
    border border-brand-border 
    rounded-md 
    transition-colors
    duration-300
    ${padded ? 'p-6' : ''}
    ${hoverable ? 'cursor-pointer hover:border-slate-300/80 shadow-premium' : ''}
    ${className}
  `;

  if (hoverable) {
    return (
      <motion.div
        whileHover={{ 
          y: -4, 
          scale: 1.005,
          boxShadow: "0 12px 30px rgba(0, 0, 0, 0.05), 0 4px 10px rgba(0, 0, 0, 0.02)"
        }}
        transition={{ type: "spring", stiffness: 350, damping: 25 }}
        className={cardStyles}
        {...(props as any)}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <div className={cardStyles} {...props}>
      {children}
    </div>
  );
};

export default Card;
