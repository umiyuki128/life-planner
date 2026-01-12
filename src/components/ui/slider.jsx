import React from 'react';
import { cn } from '../../utils/cn';

export const Slider = ({ label, value, min, max, step, unit, onChange, accentColor, className }) => {
    return (
        <div className={cn("space-y-3", className)}>
            <div className="flex justify-between items-end px-1">
                <label className="text-[10px] text-slate-500 uppercase font-black tracking-widest">{label}</label>
                <div className="flex items-baseline gap-1">
                    <input
                        type="number"
                        value={value}
                        onChange={(e) => onChange(parseFloat(e.target.value) || 0)}
                        className="bg-transparent text-right text-sm font-mono font-black text-white w-20 outline-none border-b border-transparent focus:border-white/20 transition-colors"
                    />
                    <span className="text-[10px] text-slate-600 font-bold">{unit}</span>
                </div>
            </div>
            <div className="relative h-6 flex items-center">
                {/* Track */}
                <div className="absolute inset-x-0 h-1 bg-slate-800 rounded-full overflow-hidden">
                    <div
                        className="h-full transition-all duration-300 ease-out"
                        style={{ width: `${((value - min) / (max - min)) * 100}%`, backgroundColor: accentColor }}
                    />
                </div>
                {/* Thumb (Native Input overlay) */}
                <input
                    type="range"
                    min={min}
                    max={max}
                    step={step}
                    value={value}
                    onChange={e => onChange(parseFloat(e.target.value))}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                />
                {/* Custom Thumb Visual (Optional, sticking to native with CSS for now but this structure allows custom thumbs) */}
                <div
                    className="absolute h-4 w-4 bg-white rounded-full shadow-lg pointer-events-none transition-all duration-300 ease-out"
                    style={{
                        left: `${((value - min) / (max - min)) * 100}%`,
                        transform: 'translateX(-50%)',
                        boxShadow: `0 0 10px ${accentColor}80`
                    }}
                />
            </div>
        </div>
    );
};
