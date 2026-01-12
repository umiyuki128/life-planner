import React from 'react';
import { motion } from 'framer-motion';
import { Trash2, Star, Car, Home, GraduationCap, Plane } from 'lucide-react';
import { formatMoney } from '../../utils/format';

const EVENT_ICONS = {
    car: <Car size={16} />,
    home: <Home size={16} />,
    edu: <GraduationCap size={16} />,
    travel: <Plane size={16} />,
    other: <Star size={16} />,
};

export const TimelineView = ({ timeline, selectedYear, setSelectedYear, moveEvent, deleteEvent, addEventAt, accent }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
            className="px-12 py-20 max-w-6xl mx-auto"
        >
            <header className="mb-20 flex justify-between items-end border-b border-white/5 pb-8">
                <div>
                    <h2 className="text-4xl font-black tracking-tight mb-2">Life Timeline</h2>
                    <p className="text-slate-500 font-medium italic">資産推移とライフイベントの歩み</p>
                </div>
                <div className="text-right">
                    <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mb-1">Forecasted Balance</p>
                    <p className="text-5xl font-mono font-black tracking-tighter" style={{ color: timeline[timeline.length - 1].assets < 0 ? '#dc143c' : '#10b981' }}>
                        {formatMoney(timeline[timeline.length - 1].assets)}
                    </p>
                </div>
            </header>

            <div className="relative">
                <div className="absolute left-[30px] top-0 bottom-0 w-[2px] z-0" style={{ background: `linear-gradient(to bottom, ${accent}, #1e293b, transparent)` }} />
                <div className="space-y-16 relative z-10">
                    {timeline.map((row) => (
                        <div
                            key={row.year}
                            id={`year-node-${row.year}`}
                            className="flex gap-12 group/row items-start transition-colors rounded-3xl p-2 -mx-2 hover:bg-white/5"
                            onDragOver={(e) => {
                                e.preventDefault();
                                e.dataTransfer.dropEffect = "move";
                            }}
                            onDrop={(e) => {
                                e.preventDefault();
                                const id = parseInt(e.dataTransfer.getData("eventId"));
                                if (id) moveEvent(id, row.year, 4);
                            }}
                        >
                            <div
                                className="relative cursor-pointer hover:scale-110 transition-transform flex-shrink-0"
                                onClick={() => setSelectedYear(row.year)}
                            >
                                <div className={`w-[60px] h-[60px] rounded-2xl flex flex-col items-center justify-center border-2 border-white/5 bg-glass transition-all ${selectedYear === row.year ? 'border-accent bg-accent/10 shadow-[0_0_20px_rgba(220,20,60,0.2)]' : 'group-hover/row:border-white/20'
                                    }`} style={{ borderColor: selectedYear === row.year ? accent : undefined }}>
                                    <span className={`text-sm font-black italic leading-none ${selectedYear === row.year ? 'text-white' : 'text-[var(--text-muted)]'}`}>{row.year}</span>
                                </div>
                            </div>

                            <div className="flex-1 pt-2 pointer-events-none">
                                <div className="flex flex-wrap gap-2 mb-3">
                                    {row.members.map(m => m.status && (
                                        <span key={m.id} className="inline-flex items-center px-3 py-1 bg-white/5 border border-white/5 rounded-full text-[10px] font-bold text-[var(--text-muted)]">
                                            <span className="opacity-50 mr-1">{m.name}:</span>
                                            <span className="text-slate-500 dark:text-slate-100">{m.status}</span>
                                        </span>
                                    ))}
                                </div>
                                <div className="text-lg font-mono font-black tracking-tighter flex items-center gap-2">
                                    <span className={row.assets < 0 ? 'text-red-500' : 'text-slate-500 dark:text-slate-100'}>{formatMoney(row.assets)}</span>
                                    <div className="h-0.5 bg-white/10 transition-all group-hover/row:w-24 w-8" style={{ background: `linear-gradient(to right, ${accent}40, transparent)` }} />
                                </div>
                            </div>

                            <div className="flex-[1.5] space-y-3 pt-1">
                                {row.events.length > 0 ? (
                                    row.events.map(ev => (
                                        <div
                                            key={ev.id} draggable onDragStart={(e) => e.dataTransfer.setData("eventId", ev.id.toString())}
                                            className="bg-glass p-4 rounded-2xl hover:brightness-110 transition-all group/item shadow-sm cursor-grab active:cursor-grabbing"
                                            style={{ borderLeft: `4px solid ${accent}` }}
                                        >
                                            <div className="flex items-center gap-4">
                                                <div className="p-2 bg-slate-100 dark:bg-slate-800 rounded-xl group-hover/item:text-white transition-colors" style={{ color: accent }}>
                                                    {EVENT_ICONS[ev.type] || <Star size={16} />}
                                                </div>
                                                <div className="flex-1">
                                                    <p className="text-sm font-black mb-0.5 dark:text-slate-200 text-slate-700">{ev.name}</p>
                                                    <div className="flex items-center gap-3 text-[10px] font-bold text-[var(--text-muted)] font-mono italic">
                                                        <span>{ev.month}月</span>
                                                        <span>{formatMoney(ev.cost)}</span>
                                                    </div>
                                                </div>
                                                <button onClick={(e) => { e.stopPropagation(); deleteEvent(ev.id); }} className="text-slate-400 hover:text-red-500 p-2 opacity-0 group-hover/item:opacity-100 transition-opacity">
                                                    <Trash2 size={16} />
                                                </button>
                                            </div>
                                        </div>
                                    ))
                                ) : (
                                    <button onClick={() => addEventAt(row.year)} className="w-full py-3 border border-dashed border-slate-300 dark:border-slate-800 rounded-xl text-[10px] font-bold text-[var(--text-muted)] hover:border-accent hover:text-accent transition-all opacity-0 group-hover/row:opacity-100">
                                        + ADD EVENT
                                    </button>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </motion.div>
    );
};
