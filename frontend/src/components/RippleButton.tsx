import { motion } from 'framer-motion';
import { useState, type MouseEvent } from 'react';

interface RippleButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  variant?: 'primary' | 'secondary' | 'outline';
}

interface Ripple {
  x: number;
  y: number;
  size: number;
  id: number;
}

const RippleButton = ({ children, onClick, className = '', variant = 'primary' }: RippleButtonProps) => {
  const [ripples, setRipples] = useState<Ripple[]>([]);

  const variantClasses = {
    primary: 'bg-gradient-to-r from-red-600 to-red-500 text-white hover:shadow-lg',
    secondary: 'bg-gray-600 text-white hover:bg-gray-700',
    outline: 'border-2 border-red-600 text-red-600 hover:bg-red-50'
  };

  const createRipple = (e: MouseEvent<HTMLButtonElement>) => {
    const button = e.currentTarget;
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;

    const newRipple: Ripple = {
      x,
      y,
      size,
      id: Date.now()
    };

    setRipples([...ripples, newRipple]);

    setTimeout(() => {
      setRipples((prevRipples) => prevRipples.filter((r) => r.id !== newRipple.id));
    }, 600);

    onClick?.();
  };

  return (
    <motion.button
      onClick={createRipple}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`relative overflow-hidden px-6 py-3 rounded-xl font-semibold transition-all ${variantClasses[variant]} ${className}`}
    >
      <span className="relative z-10">{children}</span>
      {ripples.map((ripple) => (
        <motion.span
          key={ripple.id}
          className="absolute bg-white/30 rounded-full"
          style={{
            left: ripple.x,
            top: ripple.y,
            width: ripple.size,
            height: ripple.size,
          }}
          initial={{ scale: 0, opacity: 1 }}
          animate={{ scale: 2, opacity: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        />
      ))}
    </motion.button>
  );
};

export default RippleButton;
