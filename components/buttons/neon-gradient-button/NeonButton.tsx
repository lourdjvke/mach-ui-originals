import React from "react";
import { motion } from "motion/react";

export interface NeonButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "accent";
}

export const NeonButton: React.FC<NeonButtonProps> = ({ children, variant = "primary", className = "", ...props }) => {
  return (
    <motion.button
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.98 }}
      className={`relative px-6 py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-cyan-500 to-blue-600 shadow-lg shadow-cyan-500/25 transition-all ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  );
};
