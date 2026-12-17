import type { Variants } from "framer-motion";

export const DOOR_TIMING = {
  duration: 1.8,
  ease: [0.22, 1, 0.36, 1] as const,
  autoOpenDelayMs: 600,
};

export const leftDoorVariants: Variants = {
  closed: {
    rotateY: 0,
    transition: {
      duration: DOOR_TIMING.duration,
      ease: DOOR_TIMING.ease,
    },
  },
  open: {
    rotateY: -108,
    transition: {
      duration: DOOR_TIMING.duration,
      ease: DOOR_TIMING.ease,
    },
  },
};

export const rightDoorVariants: Variants = {
  closed: {
    rotateY: 0,
    transition: {
      duration: DOOR_TIMING.duration,
      ease: DOOR_TIMING.ease,
    },
  },
  open: {
    rotateY: 108,
    transition: {
      duration: DOOR_TIMING.duration,
      ease: DOOR_TIMING.ease,
    },
  },
};

export const cardRevealVariants: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.96,
  },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 1.1,
      delay: 0.45,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export const logoRevealVariants: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.88,
    y: 12,
  },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: 0.95,
      delay: 0.55,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export const textContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.95,
      delayChildren: 0.7,
    },
  },
};

export const textItemVariants: Variants = {
  hidden: {
    opacity: 0,
    clipPath: "inset(0 100% 0 0)",
  },
  visible: {
    opacity: 1,
    clipPath: "inset(0 0% 0 0)",
    transition: {
      duration: 0.9,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export const floralVariants: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.94,
  },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 1.2,
      delay: 0.55,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export const pageSectionVariants: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.75,
      ease: [0.22, 1, 0.36, 1],
      staggerChildren: 0.14,
    },
  },
};
