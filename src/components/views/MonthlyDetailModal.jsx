import React from 'react';
import { motion } from 'framer-motion';
import { X, Trash2 } from 'lucide-react';
import { formatMoney } from '../../utils/format';

export const MonthlyDetailModal = ({ year, onClose, events, setEvents, config, accent }) => {
    const yearlyEvents = events.filter(e => e.year === year);

    const addEventAt = (month) => {
        const newId = events.length > 0 ? Math.max(...events.map(e => e.id)) + 1 : 1;
        setEvents([...events, { id: newId, year, month, name: '新イベント', cost: 10, type: 'other' }]);
    };
    const updateEvent = (id, field, val) => setEvents(events.map(e => e.id === id ? { ...e, [field]: val } : e));
    const deleteEvent = (id) => setEvents(events.filter(e => e.id !== id));

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} className="absolute inset-0 bg-slate-950/80 backdrop-blur-md" />
            <motion.div initial={{ scale: 0.95, opacity: 0, y: 20 }} animate={{ scale: 1, opacity: 1, y: 0 }} exit={{ scale: 0.95, opacity: 0, y: 20 }} className="relative bg-slate-900 border border-white/10 w-full max-w-5xl rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
                <header className="px-10 py-8 border-b border-white/5 flex justify-between items-center bg-slate-900/50 shrink-0">
                    <h3 className="text-3xl font-black italic" style={{ color: accent }}>{year} <span className="text-slate-500 font-bold not-italic text-lg tracking-widest uppercase ml-2">Detail</span></h3>
                    <button onClick={onClose} className="p-3 bg-white/5 hover:bg-white/10 rounded-2xl transition-all border border-white/5"><X size={24} /></button>
                </header>

                <div className="flex-1 overflow-y-auto p-10 custom-scrollbar grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {Array.from({ length: 12 }, (_, i) => i + 1).map(month => {
                        const monthEvents = yearlyEvents.filter(e => e.month === month);
                        const isBonus = config.bonusMonths.includes(month);
                        return (
                            <div key={month} className={`bg-slate-950/40 border border-white/5 rounded-2xl p-4 flex flex-col gap-3 hover:border-white/10 transition-all ${isBonus ? 'bg-white/5 border-white/10 shadow-inner' : ''}`}>
                                <div className="flex justify-between items-start">
                                    <span className="text-2xl font-black italic text-slate-700">{month}</span>
                                    {isBonus && <span className="text-[8px] px-1.5 py-0.5 rounded font-black border uppercase" style={{ color: accent, borderColor: `${accent}40`, backgroundColor: `${accent}10` }}>Bonus</span>}
                                </div>
                                <div className="flex-1 space-y-2">
                                    {monthEvents.map(ev => (
                                        <div key={ev.id} className="bg-white/5 p-2 rounded-xl border border-white/5 group relative shadow-inner">
                                            <input value={ev.name} onChange={e => updateEvent(ev.id, 'name', e.target.value)} className="bg-transparent text-[10px] font-bold outline-none text-white w-full border-b border-white/5 mb-1" />
                                            <div className="flex justify-between items-center">
                                                <input type="number" value={ev.cost} onChange={e => updateEvent(ev.id, 'cost', parseInt(e.target.value))} className="bg-transparent text-[10px] font-mono font-black text-slate-400 w-12 outline-none" />
                                                <button onClick={() => deleteEvent(ev.id)} className="text-slate-700 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity"><Trash2 size={12} /></button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                <button onClick={() => addEventAt(month)} className="w-full py-1.5 border border-dashed border-slate-800 rounded-xl text-[9px] font-black text-slate-700 hover:text-white hover:border-white/20 transition-all">+ ADD</button>
                            </div>
                        );
                    })}
                </div>
            </motion.div>
        </div>
    );
};
