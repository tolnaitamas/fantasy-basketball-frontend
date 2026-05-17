import React from 'react';
import styles from './TableHeader.module.css';

interface TableHeaderProps {
    leagueName: string | null;
    scoringType: string | null;
}

const TableHeader: React.FC<TableHeaderProps> = ({ leagueName, scoringType }) => {
    return (
        <header className={styles.header}>
            <h1>{leagueName || 'Liga'} Tabella</h1>
            <p>
                Értékelési rendszer:{' '}
                <strong>
                    {scoringType === 'h2h_wins' ? 'Győzelmek (H2H)' : 'Összesített Pontok (H2H)'}
                </strong>
            </p>
        </header>
    );
};

export default TableHeader;
