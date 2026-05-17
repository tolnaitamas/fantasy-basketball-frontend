import React from 'react';
import styles from './DraftHeader.module.css';

interface DraftHeaderProps {
    isMyTurn: boolean;
    pickNumber: number;
}

const DraftHeader: React.FC<DraftHeaderProps> = ({ isMyTurn, pickNumber }) => {
    return (
        <header
            className={`${styles.header} ${isMyTurn ? styles.headerMyTurn : styles.headerWaiting}`}
        >
            <div className={styles.headerInfo}>
                <h1>Draft Szoba</h1>
                <span className={styles.pickBadge}>Pick #{pickNumber}</span>
            </div>

            <div className={styles.turnIndicator}>
                {isMyTurn ? (
                    <h2 className={styles.pulsingText}>TE KÖVETKEZEL! Válassz!</h2>
                ) : (
                    <h2>Várakozás a többi játékosra...</h2>
                )}
            </div>
        </header>
    );
};

export default DraftHeader;
