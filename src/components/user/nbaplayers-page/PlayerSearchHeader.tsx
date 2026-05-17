import React from 'react';
import styles from './PlayerSearchHeader.module.css';

interface PlayerSearchHeaderProps {
    searchTerm: string;
    onSearchChange: (value: string) => void;
}

const PlayerSearchHeader: React.FC<PlayerSearchHeaderProps> = ({ searchTerm, onSearchChange }) => {
    return (
        <header className={styles.header}>
            <h1>NBA Játékosok</h1>
            <p>Nézd meg a liga összes játékosának teljesítményét!</p>

            <div className={styles.searchWrapper}>
                <input
                    type="text"
                    placeholder="Keresés játékos nevére (pl. Doncic)..."
                    value={searchTerm}
                    onChange={(e) => onSearchChange(e.target.value)}
                    className={styles.searchInput}
                />
            </div>
        </header>
    );
};

export default PlayerSearchHeader;
