import React from 'react';
import styles from './TeamStandingCard.module.css';

interface TeamStandingCardProps {
    team: any;
    index: number;
    scoringType: string | null;
}

const TeamStandingCard: React.FC<TeamStandingCardProps> = ({ team, index, scoringType }) => {
    return (
        <div className={styles.teamCard}>
            <div className={styles.rankBadge}>{index + 1}.</div>

            <div className={styles.teamInfo}>
                <h2 className={styles.teamName}>{team.teamName}</h2>
                <span className={styles.username}>Menedzser: {team.username}</span>
            </div>

            <div className={styles.statsContainer}>
                {scoringType === 'h2h_wins' && (
                    <div className={styles.statBox}>
                        <span className={styles.statLabel}>W - L</span>
                        <span className={styles.statValue}>
                            {team.wins} - {team.losses}
                        </span>
                    </div>
                )}

                <div className={styles.statBox}>
                    <span className={styles.statLabel}>Heti FPTS</span>
                    <span className={styles.statValue}>{team.weeklyFantasyPoints.toFixed(1)}</span>
                </div>

                <div className={styles.statBoxHighlight}>
                    <span className={styles.statLabel}>Total FPTS</span>
                    <span className={styles.statValue}>{team.totalFantasyPoints.toFixed(1)}</span>
                </div>
            </div>
        </div>
    );
};

export default TeamStandingCard;
