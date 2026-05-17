import React from 'react';
import styles from './LeagueCard.module.css';
import type { League } from '../../../types/League';

interface LeagueCardProps {
    league: League;
    onDeleteClick: (league: League) => void;
}

const LeagueCard: React.FC<LeagueCardProps> = ({ league, onDeleteClick }) => {
    return (
        <div className={styles.card}>
            <div className={styles.cardHeader}>
                <h2 className={styles.leagueName}>{league.leagueName}</h2>
                <span className={styles.idBadge}>ID: {league.id}</span>
            </div>

            <div className={styles.leagueDetails}>
                <div className={styles.detailRow}>
                    <span className={styles.label}>Meghívókód:</span>
                    <strong className={styles.inviteCode}>{league.inviteCode}</strong>
                </div>
                <div className={styles.detailRow}>
                    <span className={styles.label}>Max Csapat:</span>
                    <strong>{league.maxTeams}</strong>
                </div>
                <div className={styles.detailRow}>
                    <span className={styles.label}>Pontozás:</span>
                    <strong>{league.scoringType === 'h2h_wins' ? 'H2H Wins' : 'H2H Points'}</strong>
                </div>
                <div className={styles.detailRow}>
                    <span className={styles.label}>Alapító ID:</span>
                    <strong>{league.creatorId}</strong>
                </div>
            </div>

            <button className={styles.deleteBtn} onClick={() => onDeleteClick(league)}>
                Törlés
            </button>
        </div>
    );
};

export default LeagueCard;
