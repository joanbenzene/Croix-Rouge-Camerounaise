import { motion } from 'framer-motion';
import { classNames } from '../utils/helpers';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  padding?: boolean;
  onClick?: () => void;
}

const Card = ({ 
  children, 
  className, 
  hover = false,
  padding = true,
  onClick 
}: CardProps) => {
  const Component = onClick ? motion.div : 'div';
  
  return (
    <Component
      className={classNames(
        'bg-white dark:bg-gray-800 rounded-xl shadow-md dark:shadow-gray-950/50 transition-colors duration-200',
        padding && 'p-6',
        hover && 'transition-all hover:shadow-lg dark:hover:shadow-gray-950/70 cursor-pointer',
        className
      )}
      onClick={onClick}
      {...(onClick && {
        whileHover: { y: -4 },
        whileTap: { scale: 0.98 }
      })}
    >
      {children}
    </Component>
  );
};

export default Card;
