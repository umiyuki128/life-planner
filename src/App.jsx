import React, { useState, useMemo } from 'react';
import { AnimatePresence } from 'framer-motion';

// Logic & Utils
import { calculateTimeline } from './utils/life-logic';

// Layouts
import { AppLayout } from './components/layouts/AppLayout';
import { Sidebar } from './components/layouts/Sidebar';

// Views
import { TimelineView } from './components/views/TimelineView';
import { EconomyView } from './components/views/EconomyView';
import { FamilyView } from './components/views/FamilyView';
import { AnalysisView } from './components/views/AnalysisView';
import { SystemSettingsView } from './components/views/SystemSettingsView';
import { MonthlyDetailModal } from './components/views/MonthlyDetailModal';

// --- INITIAL DATA ---
const CURRENT_DATE = new Date();
const INITIAL_START_YEAR = CURRENT_DATE.getFullYear();
const INITIAL_START_MONTH = CURRENT_DATE.getMonth() + 1;

const INITIAL_CONFIG = {
    startYear: INITIAL_START_YEAR,
    startMonth: INITIAL_START_MONTH,
    initialSavings: 500,
    husbandMonthlyIncome: 35,
    husbandBonus: 50,
    husbandContribution: 25,
    wifeMonthlyIncome: 15,
    wifeBonus: 10,
    wifeContribution: 10,
    // monthlyPreSavings removed as per request
    monthlyCommonSpending: 25,
    bonusMonths: [6, 12],
    accentColor: '#dc143c',
    themeMode: 'dark', // 'dark' | 'light'
    fontStyle: 'Meiryo', // Default to Meiryo
};

const INITIAL_FAMILY = [
    { id: 1, name: '自分（夫）', birthYear: 1989, icon: 'husband' },
    { id: 2, name: '配偶者（妻）', birthYear: 1991, icon: 'wife' },
    { id: 3, name: '長男', birthYear: 2023, icon: 'child' },
];

const INITIAL_EVENTS = [
    { id: 1, year: 2026, month: 4, name: 'デリカD:5購入', cost: 550, type: 'car' },
    { id: 2, year: 2030, month: 9, name: '新居頭金', cost: 400, type: 'home' },
    { id: 3, year: 2041, month: 4, name: '長男大学入学', cost: 200, type: 'edu' },
];

export default function App() {
    const [view, setView] = useState('timeline');
    const [config, setConfig] = useState(INITIAL_CONFIG);
    const [family, setFamily] = useState(INITIAL_FAMILY);
    const [events, setEvents] = useState(INITIAL_EVENTS);
    const [selectedYear, setSelectedYear] = useState(null);

    // --- Logic ---
    const timeline = useMemo(() => {
        return calculateTimeline(config, family, events);
    }, [config, family, events]);

    // --- Handlers ---
    const moveEvent = (eventId, newYear, newMonth) => {
        setEvents(prev => prev.map(e => e.id === eventId ? { ...e, year: newYear, month: newMonth } : e));
    };
    const deleteEvent = (id) => setEvents(prev => prev.filter(e => e.id !== id));
    const addEventAt = (year, month = 4) => {
        const newId = events.length > 0 ? Math.max(...events.map(e => e.id)) + 1 : 1;
        setEvents([...events, { id: newId, year, month, name: '新イベント', cost: 10, type: 'other' }]);
    };

    const jumpToToday = () => {
        const todayYear = new Date().getFullYear();
        const element = document.getElementById(`year-node-${todayYear}`);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'center' });
        } else {
            setView('timeline');
            setTimeout(() => {
                const el = document.getElementById(`year-node-${todayYear}`);
                if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }, 100);
        }
    };

    return (
        <AppLayout config={config}>
            <Sidebar
                currentView={view}
                setView={setView}
                config={config}
                onJumpToToday={jumpToToday}
            />

            <main className="flex-1 overflow-y-auto relative z-10 custom-scrollbar scroll-smooth">
                <AnimatePresence mode="wait">
                    {view === 'timeline' && (
                        <TimelineView
                            key="timeline"
                            timeline={timeline}
                            selectedYear={selectedYear}
                            setSelectedYear={setSelectedYear}
                            moveEvent={moveEvent}
                            deleteEvent={deleteEvent}
                            addEventAt={addEventAt}
                            accent={config.accentColor}
                        />
                    )}
                    {view === 'economy' && (
                        <EconomyView
                            key="economy"
                            config={config}
                            setConfig={setConfig}
                            accent={config.accentColor}
                        />
                    )}
                    {view === 'family' && (
                        <FamilyView
                            key="family"
                            family={family}
                            setFamily={setFamily}
                            accent={config.accentColor}
                        />
                    )}
                    {view === 'analysis' && (
                        <AnalysisView
                            key="analysis"
                            timeline={timeline}
                            config={config}
                            accent={config.accentColor}
                        />
                    )}
                    {view === 'system' && (
                        <SystemSettingsView
                            key="system"
                            config={config}
                            setConfig={setConfig}
                            accent={config.accentColor}
                        />
                    )}
                </AnimatePresence>
            </main>

            <AnimatePresence>
                {selectedYear !== null && (
                    <MonthlyDetailModal
                        year={selectedYear}
                        onClose={() => setSelectedYear(null)}
                        events={events}
                        setEvents={setEvents}
                        config={config}
                        accent={config.accentColor}
                    />
                )}
            </AnimatePresence>
        </AppLayout>
    );
}
