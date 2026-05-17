import React from 'react';
import styles from './RosterSection.module.css';
import RosterPlayerCard from './RosterPlayerCard';

interface RosterSectionProps {
    players: any[];
    onPositionChange: (playerId: number, newPosition: string) => void;
    isPending: boolean;
}

const RosterSection: React.FC<RosterSectionProps> = ({ players, onPositionChange, isPending }) => {
    return (
        <section className={styles.section}>
            <h2>Felállás Szerkesztése</h2>
            <ul className={styles.rosterGrid}>
                {players.map((player) => (
                    <RosterPlayerCard
                        key={player.id}
                        player={player}
                        onPositionChange={onPositionChange}
                        isPending={isPending}
                    />
                ))}
            </ul>
        </section>
    );
};

export default RosterSection;
