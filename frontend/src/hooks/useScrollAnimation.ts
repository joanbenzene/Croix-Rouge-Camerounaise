import { useInView } from 'framer-motion';
import { useRef } from 'react';

interface ScrollAnimationOptions {
  once?: boolean;
  amount?: number | 'some' | 'all';
}

export const useScrollAnimation = (options: ScrollAnimationOptions = {}) => {
  const ref = useRef(null);
  const isInView = useInView(ref, {
    once: options.once ?? true,
    amount: options.amount ?? 0.3,
  });

  return { ref, isInView };
};
