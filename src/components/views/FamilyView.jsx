import React from 'react';
import { motion } from 'framer-motion';
import { Trash2, Plus, User, Users, Baby } from 'lucide-react';

export const FamilyView = ({ family, setFamily, accent }) => {
    const add = () => {
        const id = family.length > 0 ? Math.max(...family.map(f => f.id)) + 1 : 1;
        setFamily([...family, { id, name: '新規メンバー', birthYear: 2024, icon: 'child' }]);
    };

    return (
        <motion.div
            initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
            className="px-12 py-20 max-w-4xl mx-auto space-y-16"
        >
            <header>
                <h2 className="text-4xl font-black tracking-tight mb-2">Heroes</h2>
                <p className="text-slate-500 italic">登場人物の管理とライフステージ</p>
            </header>
            <div className="grid md:grid-cols-2 gap-6 pb-20">
                {family.map(f => (
                    <div key={f.id} className="bg-slate-900/40 border border-white/5 p-6 rounded-3xl hover:border-white/10 transition-all flex flex-col gap-4 group shadow-xl" style={{ borderLeft: `4px solid ${accent}` }}>
                        <div className="flex justify-between items-start">
                            <div className="w-12 h-12 bg-slate-800 rounded-2xl flex items-center justify-center group-hover:bg-accent group-hover:text-white transition-all" style={{ color: accent }}>
                                {f.icon === 'husband' ? <User /> : f.icon === 'wife' ? <Users /> : <Baby />}
                            </div>
                            <button onClick={() => setFamily(family.filter(m => m.id !== f.id))} className="p-2 text-slate-700 hover:text-red-400 transition-colors"><Trash2 size={18} /></button>
                        </div>
                        <input
                            value={f.name} onChange={e => setFamily(family.map(m => m.id === f.id ? { ...m, name: e.target.value } : m))}
                            className="bg-transparent text-xl font-bold outline-none border-b border-white/5 focus:border-white/20"
                        />
                        <div className="flex items-center justify-between">
                            <span className="text-[10px] text-slate-500 font-black uppercase italic">Birth Year</span>
                            <input
                                type="number" value={f.birthYear} onChange={e => setFamily(family.map(m => m.id === f.id ? { ...m, birthYear: parseInt(e.target.value) } : m))}
                                className="bg-slate-800/50 px-3 py-1 rounded-lg text-sm font-mono font-bold outline-none text-white w-24"
                            />
                        </div>
                    </div>
                ))}
                <button onClick={add} className="border-2 border-dashed border-slate-800 rounded-3xl flex flex-col items-center justify-center gap-3 p-10 text-slate-600 hover:text-accent hover:border-accent transition-all" style={{ borderColor: accent, color: accent }}>
                    <Plus size={32} />
                    <span className="text-sm font-black uppercase tracking-widest">Add Member</span>
                </button>
            </div>
        </motion.div>
    );
};
