export const formatMoney = (val) => {
    return `¥${Math.round(val).toLocaleString()}万`;
};

export const cn = (...inputs) => {
    // This will be implemented using clsx and tailwind-merge in a real utils file if we had one for UI
    // For now, let's keep it simple or assume we put it in separate utils/cn.js later.
    // Actually, let's make a separate file for cn.
    return inputs.filter(Boolean).join(" ");
};
