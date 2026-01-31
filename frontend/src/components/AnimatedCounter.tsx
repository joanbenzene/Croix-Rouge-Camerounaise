import { useCountUp } from '../hooks/useCountUp';

interface AnimatedCounterProps {
  end: number;
  duration?: number;
  decimals?: number;
  suffix?: string;
  prefix?: string;
  className?: string;
}

const AnimatedCounter = ({ 
  end, 
  duration = 2, 
  decimals = 0, 
  suffix = '', 
  prefix = '',
  className = ''
}: AnimatedCounterProps) => {
  const { count, ref } = useCountUp({ end, duration, decimals });

  return (
    <span ref={ref} className={className}>
      {prefix}{count.toLocaleString()}{suffix}
    </span>
  );
};

export default AnimatedCounter;
