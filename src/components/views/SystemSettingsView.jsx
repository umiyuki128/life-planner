import React from 'react';
import { motion } from 'framer-motion';
import { Palette, Type, RefreshCcw } from 'lucide-react';

const SectionTitle = ({ icon, title, accent }) => {
    return (
        <div className="flex items-center gap-3 border-l-2 pl-4 py-1" style={{ borderLeftColor: accent }}>
            <span style={{ color: accent }}>{icon}</span>
            <h3 className="text-xs font-black uppercase tracking-widest text-slate-200">{title}</h3>
        </div>
    );
};

const THEME_COLORS = [
    { name: 'Crimson', color: '#dc143c' },
    { name: 'Emerald', color: '#10b981' },
    { name: 'Sky Blue', color: '#0ea5e9' },
    { name: 'Amber', color: '#f59e0b' },
    { name: 'Indigo', color: '#6366f1' },
];

export const SystemSettingsView = ({ config, setConfig, accent }) => {
    const resetAll = () => {
        if (confirm('全ての設定をリセットしますか？')) {
            window.location.reload();
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
            className="px-12 py-20 max-w-4xl mx-auto space-y-16"
        >
            <header>
                <h2 className="text-4xl font-black tracking-tight mb-2">System Preferences</h2>
                <p className="text-slate-500 italic">アプリのテーマとビジュアル設定</p>
            </header>

            <div className="grid md:grid-cols-2 gap-12">
                {/* Theme Color */}
                <div className="space-y-6">
                    <SectionTitle icon={<Palette size={16} />} title="Theme Accent Color" accent={accent} />
                    <div className="bg-slate-900/40 p-8 rounded-3xl border border-white/5 grid grid-cols-5 gap-4 shadow-xl">
                        {THEME_COLORS.map(t => (
                            <button
                                key={t.name}
                                onClick={() => setConfig({ ...config, accentColor: t.color })}
                                className={`w-full aspect-square rounded-xl transition-all flex items-center justify-center border-2 ${config.accentColor === t.color ? 'border-white scale-110 shadow-lg' : 'border-transparent opacity-50 hover:opacity-100 scale-100'}`}
                                style={{ backgroundColor: t.color }}
                            />
                        ))}
                    </div>
                </div>

                {/* Font Style & Interface */}
                <div className="space-y-6">
                    <SectionTitle icon={<Type size={16} />} title="Typography & Interface" accent={accent} />
                    <div className="bg-glass p-8 rounded-3xl border border-white/5 space-y-8 shadow-xl">
                        {/* Mode Toggle */}
                        <div className="flex bg-slate-500/10 p-1 rounded-xl">
                            {['dark', 'light'].map(mode => (
                                <button
                                    key={mode}
                                    onClick={() => setConfig({ ...config, themeMode: mode })}
                                    className={`flex-1 py-2 rounded-lg text-xs font-black uppercase tracking-widest transition-all ${config.themeMode === mode ? 'bg-white text-slate-900 shadow-md' : 'text-slate-500 hover:text-slate-300'}`}
                                >
                                    {mode} Mode
                                </button>
                            ))}
                        </div>

                        {/* Font Selector */}
                        <div className="space-y-2">
                            {['Meiryo', 'Hiragino Sans', 'Yu Gothic', 'Inter'].map(f => (
                                <button
                                    key={f}
                                    onClick={() => setConfig({ ...config, fontStyle: f })}
                                    className={`w-full py-3 rounded-xl text-sm font-bold transition-all border flex justify-between px-4 ${config.fontStyle === f ? 'bg-accent/10 border-accent text-accent' : 'bg-transparent border-white/5 text-slate-400 hover:bg-white/5'}`}
                                    style={{ fontFamily: f, borderColor: config.fontStyle === f ? accent : undefined, color: config.fontStyle === f ? accent : undefined }}
                                >
                                    <span>{f}</span>
                                    {config.fontStyle === f && <span className="text-[10px] opacity-70">ACTIVE</span>}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            <div className="pt-10">
                <button
                    onClick={resetAll}
                    className="flex items-center gap-2 px-6 py-3 bg-red-500/10 border border-red-500/20 text-red-500 text-xs font-black uppercase tracking-widest rounded-xl hover:bg-red-500 hover:text-white transition-all shadow-xl"
                >
                    <RefreshCcw size={14} /> Factory Reset
                </button>
            </div>
        </motion.div>
    );
};
