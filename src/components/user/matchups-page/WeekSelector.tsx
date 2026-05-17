import React from 'react';
import styles from './WeekSelector.module.css';

interface WeekSelectorProps {
    availableWeeks: number[];
    selectedWeek: number;
    onSelectWeek: (week: number) => void;
}

const WeekSelector: React.FC<WeekSelectorProps> = ({
    availableWeeks,
    selectedWeek,
    onSelectWeek,
}) => {
    return (
        <div className={styles.weekSelector}>
            {availableWeeks.map((week) => (
                <button
                    key={`week-${week}`}
                    onClick={() => onSelectWeek(week)}
                    className={`${styles.weekButton} ${selectedWeek === week ? styles.activeWeek : ''}`}
                >
                    {week}. Hét
                </button>
            ))}
        </div>
    );
};

export default WeekSelector;
