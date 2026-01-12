export const getYearStatus = (yearsFromBirth) => {
    const age = yearsFromBirth;
    if (age < 0) return null;
    if (age < 6) return `${age}歳`;
    if (age <= 11) return `小${age - 5}`;
    if (age <= 14) return `中${age - 11}`;
    if (age <= 17) return `高${age - 14}`;
    if (age <= 21) return `大${age - 17}`;
    return '社会人';
};

export const calculateTimeline = (config, family, events, yearsToShow = 30) => {
    let currentJointAssets = config.initialSavings;
    const data = [];

    for (let i = 0; i <= yearsToShow; i++) {
        const year = config.startYear + i;
        const yearlyEvents = events.filter(e => e.year === year);

        let monthsInYear = 12;
        let startMonthInYear = 1;

        if (year === config.startYear) {
            monthsInYear = 12 - config.startMonth + 1;
            startMonthInYear = config.startMonth;
        }

        const monthlyJointIncome = (config.husbandContribution + config.wifeContribution);
        const monthlyJointNet = monthlyJointIncome - config.monthlyCommonSpending;

        const annualBonusIncome = config.bonusMonths.reduce((sum, m) => {
            if (m >= startMonthInYear) {
                return sum + (config.husbandBonus + config.wifeBonus);
            }
            return sum;
        }, 0);

        const eventTotal = yearlyEvents.reduce((sum, e) => {
            // If event is before the start month in the first year, don't count it (optional logic, but keeping simple for now)
            if (year === config.startYear && e.month < config.startMonth) return sum;
            return sum + e.cost;
        }, 0);

        const annualJointBalance = (monthlyJointNet * monthsInYear) + annualBonusIncome - eventTotal;
        currentJointAssets += annualJointBalance;

        data.push({
            year,
            assets: currentJointAssets,
            balance: annualJointBalance,
            events: yearlyEvents,
            members: family.map(f => ({ ...f, status: getYearStatus(year - f.birthYear) })),
        });
    }
    return data;
};
