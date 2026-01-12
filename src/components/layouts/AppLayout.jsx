import React from 'react';

import { cn } from '../../utils/cn';

export const AppLayout = ({ children, config }) => {
    const isDark = config.themeMode === 'dark';

    return (
        <div
            className={cn(
                "min-h-screen flex overflow-hidden selection:bg-accent/30 transition-colors duration-500",
                isDark ? "bg-[#020617] text-slate-100" : "bg-slate-50 text-slate-900"
            )}
            style={{ fontFamily: `"${config.fontStyle}", sans-serif` }}
        >
            <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
                <div
                    className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] blur-[150px] rounded-full transition-colors duration-1000"
                    style={{ backgroundColor: `${config.accentColor}${isDark ? '20' : '10'}` }}
                />
                <div
                    className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] blur-[120px] rounded-full"
                    style={{ backgroundColor: isDark ? 'rgba(30, 58, 138, 0.05)' : 'rgba(30, 58, 138, 0.02)' }}
                />
            </div>

            {children}

            <style dangerouslySetInnerHTML={{
                __html: `
        :root {
          --accent: ${config.accentColor};
          --bg-card: ${isDark ? 'rgba(15, 23, 42, 0.6)' : 'rgba(255, 255, 255, 0.7)'};
          --border-card: ${isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.05)'};
          --text-muted: ${isDark ? '#64748b' : '#94a3b8'};
        }
        .custom-scrollbar::-webkit-scrollbar { width: 5px; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: ${isDark ? '#1e293b' : '#cbd5e1'}; border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: ${config.accentColor}; }
        input[type="range"]::-webkit-slider-thumb {
          -webkit-appearance: none;
          height: 14px; width: 14px;
          border-radius: 50%; background: ${config.accentColor};
          cursor: pointer;
        }
        .bg-glass { background-color: var(--bg-card); backdrop-filter: blur(12px); border: 1px solid var(--border-card); }
      `}} />
        </div>
    );
};
