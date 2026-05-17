import React from 'react';
import styles from './NbaPlayersGrid.module.css';
import NbaPlayerCard from './NbaPlayerCard';

interface NbaPlayersGridProps {
    players: any[];
    searchTerm: string;
}

const NbaPlayersGrid: React.FC<NbaPlayersGridProps> = ({ players, searchTerm }) => {
    if (players.length === 0) {
        return (
            <div className={styles.noResults}>
                Nem található a(z) "{searchTerm}" keresésnek megfelelő játékos.
            </div>
        );
    }

    return (
        <main className={styles.grid}>
            {players.map((player) => (
                <NbaPlayerCard key={player.playerId} player={player} />
            ))}
        </main>
    );
};

export default NbaPlayersGrid;
