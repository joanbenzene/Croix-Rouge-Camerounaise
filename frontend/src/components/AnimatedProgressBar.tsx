import { motion } from 'framer-motion';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

interface AnimatedProgressBarProps {
  value: number;
  max?: number;
  label?: string;
  color?: string;
  height?: string;
  showPercentage?: boolean;
}

const AnimatedProgressBar = ({
  value,
  max = 100,
  label,
  color = 'from-red-600 to-red-500',
  height = 'h-3',
  showPercentage = true
}: AnimatedProgressBarProps) => {
  const { ref, isInView } = useScrollAnimation();
  const percentage = Math.min((value / max) * 100, 100);

  return (
    <div ref={ref} className="w-full">
      {label && (
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-medium text-gray-700">{label}</span>
          {showPercentage && (
            <span className="text-sm font-bold text-gray-900">{percentage.toFixed(0)}%</span>
          )}
        </div>
      )}
      <div className={`w-full bg-gray-200 rounded-full overflow-hidden ${height}`}>
        <motion.div
          className={`${height} bg-gradient-to-r ${color} rounded-full shadow-lg`}
          initial={{ width: 0 }}
          animate={{ width: isInView ? `${percentage}%` : 0 }}
          transition={{
            duration: 1.5,
            ease: [0.25, 0.1, 0.25, 1],
            delay: 0.2
          }}
        />
      </div>
    </div>
  );
};

export default AnimatedProgressBar;
