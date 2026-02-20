/**
 * Framer Motion animation variants and configurations
 */

import { Variants, Transition } from 'framer-motion';

/**
 * Spring physics for smooth, natural animations
 */
export const springConfig: Transition = {
  type: 'spring',
  stiffness: 300,
  damping: 30,
};

export const softSpringConfig: Transition = {
  type: 'spring',
  stiffness: 200,
  damping: 25,
};

export const stiffSpringConfig: Transition = {
  type: 'spring',
  stiffness: 400,
  damping: 35,
};

/**
 * Program block animations
 */
export const programBlockVariants: Variants = {
  initial: {
    opacity: 0,
    scale: 0.8,
  },
  animate: {
    opacity: 1,
    scale: 1,
    transition: springConfig,
  },
  exit: {
    opacity: 0,
    scale: 0.8,
    transition: {
      duration: 0.2,
    },
  },
  hover: {
    scale: 1.05,
    zIndex: 10,
    transition: softSpringConfig,
  },
  conflict: {
    scale: 1.02,
    boxShadow: '0 0 20px rgba(239, 68, 68, 0.5)',
    transition: {
      scale: softSpringConfig,
      boxShadow: {
        duration: 0.3,
      },
    },
  },
};

/**
 * Zone cell animations
 */
export const zoneCellVariants: Variants = {
  initial: {
    opacity: 0,
  },
  animate: {
    opacity: 1,
    transition: {
      duration: 0.3,
    },
  },
  hover: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    transition: {
      duration: 0.2,
    },
  },
  conflict: {
    backgroundColor: 'rgba(239, 68, 68, 0.2)',
    borderColor: 'rgb(239, 68, 68)',
    boxShadow: '0 0 30px rgba(239, 68, 68, 0.6)',
    transition: {
      duration: 0.3,
      boxShadow: {
        repeat: Infinity,
        repeatType: 'reverse',
        duration: 1.5,
      },
    },
  },
};

/**
 * Scrubber handle animations
 */
export const scrubberHandleVariants: Variants = {
  initial: {
    scale: 1,
  },
  hover: {
    scale: 1.2,
    transition: softSpringConfig,
  },
  drag: {
    scale: 1.3,
    cursor: 'grabbing',
    transition: softSpringConfig,
  },
};

/**
 * Stagger children animation
 */
export const staggerContainer: Variants = {
  animate: {
    transition: {
      staggerChildren: 0.05,
    },
  },
};

/**
 * Fade in animation
 */
export const fadeIn: Variants = {
  initial: {
    opacity: 0,
  },
  animate: {
    opacity: 1,
    transition: {
      duration: 0.3,
    },
  },
  exit: {
    opacity: 0,
    transition: {
      duration: 0.2,
    },
  },
};

/**
 * Slide in from bottom
 */
export const slideInFromBottom: Variants = {
  initial: {
    y: 20,
    opacity: 0,
  },
  animate: {
    y: 0,
    opacity: 1,
    transition: springConfig,
  },
  exit: {
    y: 20,
    opacity: 0,
    transition: {
      duration: 0.2,
    },
  },
};

/**
 * Slide in from right
 */
export const slideInFromRight: Variants = {
  initial: {
    x: 20,
    opacity: 0,
  },
  animate: {
    x: 0,
    opacity: 1,
    transition: springConfig,
  },
  exit: {
    x: 20,
    opacity: 0,
    transition: {
      duration: 0.2,
    },
  },
};

/**
 * Pulse animation for conflicts
 */
export const pulseVariants: Variants = {
  initial: {
    scale: 1,
  },
  animate: {
    scale: [1, 1.05, 1],
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
};

/**
 * Modal overlay animation
 */
export const modalOverlayVariants: Variants = {
  initial: {
    opacity: 0,
  },
  animate: {
    opacity: 1,
    transition: {
      duration: 0.2,
    },
  },
  exit: {
    opacity: 0,
    transition: {
      duration: 0.2,
    },
  },
};

/**
 * Modal content animation
 */
export const modalContentVariants: Variants = {
  initial: {
    scale: 0.9,
    opacity: 0,
  },
  animate: {
    scale: 1,
    opacity: 1,
    transition: springConfig,
  },
  exit: {
    scale: 0.9,
    opacity: 0,
    transition: {
      duration: 0.2,
    },
  },
};
