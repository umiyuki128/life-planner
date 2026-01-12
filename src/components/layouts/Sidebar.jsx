import React from 'react';
import {
    Clock, Wallet, Users, LineChart, ShieldCheck, Map as MapIcon
} from 'lucide-react';
import { cn } from '../../utils/cn';

const NavButton = ({ active, icon, label, onClick, accent }) => {
    return (
        <button
            onClick={onClick}
            className={cn(
                "group relative w-12 h-12 flex items-center justify-center rounded-2xl transition-all",
                active ? "text-white shadow-lg scale-110" : "text-slate-600 hover:text-slate-300 hover:bg-white/5"
            )}
            style={{
                backgroundColor: active ? accent : undefined,
                boxShadow: active ? `0 10px 20px ${accent}40` : undefined
            }}
        >
            {icon}
            <div className="absolute left-16 bg-slate-900 px-3 py-1.5 rounded-lg opacity-0 scale-90 group-hover:opacity-100 group-hover:scale-100 transition-all pointer-events-none z-[100] text-[10px] font-black uppercase tracking-widest border border-white/5 whitespace-nowrap shadow-2xl">
                {label}
            </div>
        </button>
    );
};

export const Sidebar = ({ currentView, setView, config, onJumpToToday }) => {
    return (
        <nav className="fixed md:sticky bottom-0 md:top-0 w-full md:w-20 md:h-screen bg-glass md:bg-transparent border-t md:border-t-0 md:border-r border-white/5 flex flex-row md:flex-col items-center justify-around md:justify-start py-4 md:py-8 gap-2 md:gap-8 z-50 shrink-0 backdrop-blur-xl md:backdrop-filter-none">
            {/* Map Icon: Functional "Jump to Today" - Hidden on tiny screens if needed, or kept */}
            <button
                onClick={onJumpToToday}
                className="w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-2xl flex items-center justify-center shadow-lg transition-all hover:scale-110 active:scale-95 bg-white/5 md:bg-transparent"
                style={{ backgroundColor: config.accentColor }}
            >
                <MapIcon className="text-white" size={20} />
            </button>

            <div className="flex flex-row md:flex-col gap-2 md:gap-4">
                <NavButton active={currentView === 'timeline'} onClick={() => setView('timeline')} icon={<Clock size={20} />} label="Timeline" accent={config.accentColor} />
                <NavButton active={currentView === 'economy'} onClick={() => setView('economy')} icon={<Wallet size={20} />} label="Economy" accent={config.accentColor} />
                <NavButton active={currentView === 'family'} onClick={() => setView('family')} icon={<Users size={20} />} label="Heroes" accent={config.accentColor} />
                <NavButton active={currentView === 'analysis'} onClick={() => setView('analysis')} icon={<LineChart size={20} />} label="Sim Check" accent={config.accentColor} />
            </div>

            {/* Security Icon: Functional "System Preferences" */}
            <div className="md:mt-auto flex flex-col gap-4">
                <button
                    onClick={() => setView('system')}
                    className={cn(
                        "w-10 h-10 md:w-12 md:h-12 flex items-center justify-center rounded-xl md:rounded-2xl transition-all hover:bg-white/5",
                        currentView === 'system' ? "text-white" : "text-slate-400"
                    )}
                    style={{ color: currentView === 'system' ? config.accentColor : undefined }}
                >
                    <ShieldCheck size={24} />
                </button>
            </div>
        </nav>
    );
};
