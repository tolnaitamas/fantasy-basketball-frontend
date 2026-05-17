import React from 'react';
import styles from './StatsSection.module.css';
import PlayerStatCard from './PlayerStatCard';

interface StatsSectionProps {
    players: any[];
}

const StatsSection: React.FC<StatsSectionProps> = ({ players }) => {
    return (
        <section className={styles.section}>
            <h2>Játékos Statisztikák</h2>
            <div className={styles.statsContainer}>
                {players.map((player) => (
                    <PlayerStatCard key={`stat-${player.id}`} player={player} />
                ))}
            </div>
        </section>
    );
};

export default StatsSection;
