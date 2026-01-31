import { motion } from 'framer-motion';

interface AnimatedTextProps {
  text: string;
  className?: string;
  delay?: number;
  type?: 'word' | 'letter';
}

const AnimatedText = ({ text, className = '', delay = 0, type = 'word' }: AnimatedTextProps) => {
  const items = type === 'word' ? text.split(' ') : text.split('');
  const separator = type === 'word' ? ' ' : '';

  const container = {
    hidden: { opacity: 0 },
    visible: () => ({
      opacity: 1,
      transition: { staggerChildren: 0.03, delayChildren: delay },
    }),
  };

  const child = {
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring" as const,
        damping: 12,
        stiffness: 100,
      },
    },
    hidden: {
      opacity: 0,
      y: 20,
    },
  };

  return (
    <motion.span
      className={className}
      variants={container}
      initial="hidden"
      animate="visible"
    >
      {items.map((item, index) => (
        <motion.span key={index} variants={child}>
          {item}
          {index < items.length - 1 && separator}
        </motion.span>
      ))}
    </motion.span>
  );
};

export default AnimatedText;
