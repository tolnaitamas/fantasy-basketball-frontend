import React from 'react';
import styles from './TeamCard.module.css';
import type { Team } from '../../../types/Team';

interface TeamCardProps {
    team: Team;
    onDeleteClick: (team: Team) => void;
}

const TeamCard: React.FC<TeamCardProps> = ({ team, onDeleteClick }) => {
    return (
        <div className={styles.card}>
            <div className={styles.cardHeader}>
                <h2 className={styles.teamName}>{team.teamName}</h2>
                <span className={styles.idBadge}>ID: {team.id}</span>
            </div>

            <div className={styles.teamDetails}>
                <div className={styles.detailRow}>
                    <span className={styles.label}>Tulajdonos ID:</span>
                    <strong>{team.ownerId}</strong>
                </div>
                <div className={styles.detailRow}>
                    <span className={styles.label}>Liga ID:</span>
                    <strong>{team.leagueId}</strong>
                </div>
                <div className={styles.detailRow}>
                    <span className={styles.label}>Költségvetés:</span>
                    <strong className={styles.budget}>${team.budget.toFixed(2)}</strong>
                </div>

                <div className={styles.statsDivider}>Statisztika</div>

                <div className={styles.detailRow}>
                    <span className={styles.label}>W - L:</span>
                    <strong>
                        {team.wins} - {team.losses}
                    </strong>
                </div>
                <div className={styles.detailRow}>
                    <span className={styles.label}>Total FPTS:</span>
                    <strong>{team.totalFantasyPoints.toFixed(1)}</strong>
                </div>
            </div>

            <button className={styles.deleteBtn} onClick={() => onDeleteClick(team)}>
                Törlés
            </button>
        </div>
    );
};

export default TeamCard;
