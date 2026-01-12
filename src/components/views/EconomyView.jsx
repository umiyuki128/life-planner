import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, User, Users, PiggyBank } from 'lucide-react';
import { formatMoney } from '../../utils/format';
import { Slider } from '../ui/slider';

const SectionTitle = ({ icon, title, accent }) => {
    return (
        <div className="flex items-center gap-3 border-l-2 pl-4 py-1" style={{ borderLeftColor: accent }}>
            <span style={{ color: accent }}>{icon}</span>
            <h3 className="text-xs font-black uppercase tracking-widest text-slate-200">{title}</h3>
        </div>
    );
};

export const EconomyView = ({ config, setConfig, accent }) => {
    const update = (key, val) => setConfig(prev => ({ ...prev, [key]: parseFloat(val) || 0 }));

    return (
        <motion.div
            initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
            className="px-12 py-20 max-w-4xl mx-auto space-y-16"
        >
            <header>
                <h2 className="text-4xl font-black tracking-tight mb-2">Economy</h2>
                <p className="text-slate-500 italic">ライフシミュレーションの基盤設定</p>
            </header>

            <div className="space-y-6">
                <SectionTitle icon={<Calendar size={16} />} title="シミュレーション開始設定" accent={accent} />
                <div className="bg-slate-900/40 p-8 rounded-3xl border border-white/5 grid md:grid-cols-3 gap-8 shadow-2xl">
                    <div className="space-y-4">
                        <label className="text-[10px] text-slate-500 uppercase font-black tracking-widest block">開始西暦</label>
                        <input
                            type="number" value={config.startYear} onChange={e => update('startYear', e.target.value)}
                            className="w-full bg-slate-800 border border-white/10 rounded-xl px-4 py-2 text-sm font-mono font-bold outline-none focus:border-white/30 transition-all"
                            style={{ borderBottom: `2px solid ${accent}` }}
                        />
                    </div>
                    <div className="space-y-4">
                        <label className="text-[10px] text-slate-500 uppercase font-black tracking-widest block">開始月</label>
                        <select
                            value={config.startMonth} onChange={e => update('startMonth', e.target.value)}
                            className="w-full bg-slate-800 border border-white/10 rounded-xl px-4 py-2 text-sm font-bold outline-none focus:border-white/30 transition-all appearance-none"
                            style={{ borderBottom: `2px solid ${accent}` }}
                        >
                            {Array.from({ length: 12 }, (_, i) => i + 1).map(m => (
                                <option key={m} value={m}>{m}月</option>
                            ))}
                        </select>
                    </div>
                    <div className="space-y-4">
                        <label className="text-[10px] text-slate-500 uppercase font-black tracking-widest block">初期資産</label>
                        <div className="flex items-center gap-2 bg-slate-800 border border-white/10 rounded-xl px-4 py-2" style={{ borderBottom: `2px solid ${accent}` }}>
                            <input
                                type="number" value={config.initialSavings} onChange={e => update('initialSavings', e.target.value)}
                                className="w-full bg-transparent text-sm font-mono font-bold outline-none"
                            />
                            <span className="text-[10px] text-slate-500 font-bold whitespace-nowrap">万円</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="grid md:grid-cols-2 gap-12">
                <div className="space-y-6">
                    <SectionTitle icon={<User size={16} />} title="夫の設定" accent={accent} />
                    <div className="bg-slate-900/40 p-6 rounded-3xl border border-white/5 space-y-6 shadow-xl">
                        <Slider label="手取月収" value={config.husbandMonthlyIncome} min={0} max={150} step={1} unit="万" onChange={v => update('husbandMonthlyIncome', v)} accentColor={accent} />
                        <Slider label="共通口座への拠出" value={config.husbandContribution} min={0} max={150} step={1} unit="万" onChange={v => update('husbandContribution', v)} accentColor={accent} />
                        <Slider label="ボーナス1回分" value={config.husbandBonus} min={0} max={300} step={5} unit="万" onChange={v => update('husbandBonus', v)} accentColor={accent} />
                    </div>
                </div>

                <div className="space-y-6">
                    <SectionTitle icon={<Users size={16} />} title="妻の設定" accent={accent} />
                    <div className="bg-slate-900/40 p-6 rounded-3xl border border-white/5 space-y-6 shadow-xl">
                        <Slider label="手取月収" value={config.wifeMonthlyIncome} min={0} max={150} step={1} unit="万" onChange={v => update('wifeMonthlyIncome', v)} accentColor={accent} />
                        <Slider label="共通口座への拠出" value={config.wifeContribution} min={0} max={150} step={1} unit="万" onChange={v => update('wifeContribution', v)} accentColor={accent} />
                        <Slider label="ボーナス1回分" value={config.wifeBonus} min={0} max={300} step={5} unit="万" onChange={v => update('wifeBonus', v)} accentColor={accent} />
                    </div>
                </div>
            </div>

            <div className="space-y-6 pb-20">
                <SectionTitle icon={<PiggyBank size={16} />} title="共通口座と収支" accent={accent} />
                <div className="bg-glass p-8 rounded-3xl grid md:grid-cols-3 gap-8 shadow-2xl">
                    <div className="col-span-2 space-y-8">
                        <Slider label="共通支出 (共通口座から支払う分)" value={config.monthlyCommonSpending} min={0} max={150} step={1} unit="万" onChange={v => update('monthlyCommonSpending', v)} accentColor={accent} />
                    </div>
                    <div className="border border-white/5 p-6 rounded-2xl flex flex-col justify-center shadow-2xl" style={{ backgroundColor: `${accent}10` }}>
                        <p className="text-[10px] font-black uppercase mb-1" style={{ color: accent }}>月間収支 (共通口座)</p>
                        <p className="text-3xl font-mono font-black text-slate-100">
                            {formatMoney(config.husbandContribution + config.wifeContribution - config.monthlyCommonSpending)}
                        </p>
                        <p className="text-[9px] text-slate-500 mt-2">※毎月の口座純増額目安</p>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};
