import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../utils/cn';

export const Button = ({ children, onClick, className, variant = 'primary', ...props }) => {
    const variants = {
        primary: "bg-slate-800 text-white hover:bg-slate-700 border border-white/10",
        ghost: "bg-transparent text-slate-400 hover:text-white hover:bg-white/5",
        accent: "text-white shadow-lg", // dynamic bg color will be applied via style or className
        outline: "bg-transparent border border-dashed border-slate-700 text-slate-500 hover:text-white hover:border-white/20"
    };

    return (
        <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onClick}
            className={cn(
                "px-4 py-2 rounded-xl text-sm font-bold transition-all flex items-center justify-center gap-2",
                variants[variant],
                className
            )}
            {...props}
        >
            {children}
        </motion.button>
    );
};
