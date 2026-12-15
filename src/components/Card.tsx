import { motion, HTMLMotionProps } from 'framer-motion';
import { ReactNode } from 'react';

interface CardProps extends Omit<HTMLMotionProps<"div">, "children"> {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  glass?: boolean;
}

export default function Card({ 
  children, 
  variant = 'primary',
  glass = false,
  className = '',
  ...props 
}: CardProps) {
  const baseClasses = 'rounded-lg transition-all';
  
  const variantClasses = {
    primary: 'bg-white shadow-lg border border-gray-100',
    secondary: 'bg-off-white shadow-md border border-gray-50',
    ghost: 'bg-transparent border border-gray-200',
  };

  const glassClasses = glass 
    ? 'backdrop-blur-sm bg-white/80' 
    : '';

  return (
    <motion.div
      className={`${baseClasses} ${variantClasses[variant]} ${glassClasses} ${className}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
      {...props}
    >
      {children}
    </motion.div>
  );
}
