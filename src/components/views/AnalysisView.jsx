import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck } from 'lucide-react';
import { formatMoney } from '../../utils/format';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

const AnalysisCard = ({ title, value, desc, color = "text-slate-100" }) => {
    return (
        <div className="bg-slate-900 shadow-2xl p-6 rounded-3xl border border-white/5 border-b-4 border-b-white/5 hover:border-b-white/10 transition-all">
            <p className="text-[10px] text-slate-500 font-bold uppercase mb-3 text-center tracking-widest">{title}</p>
            <p className={`text-2xl font-mono font-black text-center mb-1 ${color}`}>{value}</p>
            <p className="text-[10px] text-slate-500 italic text-center">{desc}</p>
        </div>
    );
};

const VRow = ({ label, ok, accent }) => {
    return (
        <div className="flex justify-between items-center py-3 border-b border-white/5">
            <span className="text-sm font-bold text-slate-400">{label}</span>
            <span className={`text-[10px] font-black px-2 py-0.5 rounded border ${ok ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20' : 'bg-crimson-500/10 text-crimson-500 border-crimson-500/20'}`}>
                {ok ? 'PASS' : 'WARNING'}
            </span>
        </div>
    );
};

export const AnalysisView = ({ timeline, config, accent }) => {
    const minAssets = Math.min(...timeline.map(t => t.assets));
    const maxAssets = Math.max(...timeline.map(t => t.assets));
    const avgYearlyBalance = timeline.reduce((s, t) => s + t.balance, 0) / timeline.length;

    return (
        <motion.div
            initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
            className="px-12 py-20 max-w-4xl mx-auto space-y-16"
        >
            <header>
                <h2 className="text-4xl font-black tracking-tight mb-2">Sim Check</h2>
                <p className="text-slate-500 italic">財務の健全性分析</p>
            </header>

            <div className="grid md:grid-cols-3 gap-6">
                <AnalysisCard title="最安資産" value={formatMoney(minAssets)} desc="流動性の底" color={minAssets < 0 ? 'text-red-500' : 'text-slate-100'} />
                <AnalysisCard title="ピーク資産" value={formatMoney(maxAssets)} desc="効率的な運用の検討" />
                <AnalysisCard title="期待年間増分" value={formatMoney(avgYearlyBalance)} desc="家計の攻撃力" color="text-emerald-500" />
            </div>

            <div className="h-[300px] w-full bg-slate-900/40 rounded-3xl border border-white/5 p-4 shadow-xl">
                <p className="text-xs font-bold text-slate-500 mb-4 uppercase tracking-widest pl-2">Asset Projection Area</p>
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={timeline}>
                        <defs>
                            <linearGradient id="colorAssets" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor={accent} stopOpacity={0.3} />
                                <stop offset="95%" stopColor={accent} stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                        <XAxis dataKey="year" tick={{ fill: '#64748b', fontSize: 10 }} axisLine={false} tickLine={false} />
                        <YAxis tick={{ fill: '#64748b', fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={(val) => `${val / 100}M`} />
                        <Tooltip
                            contentStyle={{ backgroundColor: '#0f172a', borderColor: '#ffffff20', borderRadius: '12px' }}
                            itemStyle={{ color: '#fff', fontSize: '12px', fontWeight: 'bold' }}
                            labelStyle={{ color: '#94a3b8', fontSize: '10px', marginBottom: '4px' }}
                            formatter={(val) => formatMoney(val)}
                        />
                        <Area type="monotone" dataKey="assets" stroke={accent} strokeWidth={2} fillOpacity={1} fill="url(#colorAssets)" />
                    </AreaChart>
                </ResponsiveContainer>
            </div>

            <div className="bg-white/5 p-8 rounded-3xl border border-white/5 space-y-6 shadow-2xl">
                <h3 className="text-sm font-black uppercase tracking-widest flex items-center gap-2">
                    <ShieldCheck className="text-emerald-500" size={18} /> Financial Verdict
                </h3>
                <div className="space-y-4">
                    <VRow label="最終資産 2,000万以上" ok={timeline[timeline.length - 1].assets >= 2000} accent={accent} />
                    <VRow label="残高継続マイナス回避" ok={minAssets >= 0} accent={accent} />
                    <VRow label="共通口座の健全な積立" ok={avgYearlyBalance > 0} accent={accent} />
                </div>
            </div>
        </motion.div>
    );
};
