'use client';
import { jsx as _jsx } from "react/jsx-runtime";
import { motion, useScroll, useSpring } from "motion/react";
export function ReadingProgress() {
    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, { stiffness: 130, damping: 30 });
    return (_jsx(motion.div, { className: "reading-progress", style: { scaleX }, "aria-hidden": "true" }));
}
