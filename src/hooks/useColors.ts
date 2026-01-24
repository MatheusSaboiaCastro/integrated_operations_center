import { info } from 'console';
import { useEffect, useState } from 'react';

const getVar = (variable: string) => {
    if (typeof window === 'undefined') return '';
    const styles = getComputedStyle(document.documentElement);
    const value = styles.getPropertyValue(variable).trim();
    return value ? `hsl(${value})` : '';
};

export const useColors = () => {
    const [colors, setColors] = useState({
        background: '',
        surface: '',
        success: '',
        error: '',
        alert: '',
        neutral: '',
        info: '',
        chartLine: '',
        textPrimary: '',
        textSecondary: '',
        textBadge: '',
    });

    useEffect(() => {
        const updateColors = () => {
        setColors({
            background: getVar('--background'),
            surface: getVar('--surface'),
            success: getVar('--success'),
            error: getVar('--error'),
            alert: getVar('--alert'),
            neutral: getVar('--neutral'),
            info: getVar('--info'),
            chartLine: getVar('--chart-line'),
            textPrimary: getVar('--text-primary'),
            textSecondary: getVar('--text-secondary'),
            textBadge: getVar('--text-badge'),
        });
        };

        updateColors();

        const observer = new MutationObserver(updateColors);
        observer.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ['class'],
        });

        return () => observer.disconnect();
    }, []);

  return colors;
};