import React from 'react';
import styles from './MatchupCard.module.css';

interface MatchupCardProps {
    match: any;
}

const MatchupCard: React.FC<MatchupCardProps> = ({ match }) => {
    const isFinished = match.team1Score !== null && match.team2Score !== null;
    const team1Won = isFinished && match.team1Score! > match.team2Score!;
    const team2Won = isFinished && match.team2Score! > match.team1Score!;

    return (
        <div className={styles.matchupCard}>
            <div className={`${styles.team} ${team1Won ? styles.winner : ''}`}>
                <span className={styles.teamName}>{match.team1Name}</span>
            </div>

            <div className={styles.scoreboard}>
                {isFinished ? (
                    <>
                        <span className={`${styles.score} ${team1Won ? styles.boldScore : ''}`}>
                            {match.team1Score?.toFixed(1)}
                        </span>
                        <span className={styles.divider}>-</span>
                        <span className={`${styles.score} ${team2Won ? styles.boldScore : ''}`}>
                            {match.team2Score?.toFixed(1)}
                        </span>
                    </>
                ) : (
                    <span className={styles.upcoming}>Nincs Eredmény</span>
                )}
            </div>

            <div className={`${styles.team} ${styles.teamRight} ${team2Won ? styles.winner : ''}`}>
                <span className={styles.teamName}>{match.team2Name}</span>
            </div>
        </div>
    );
};

export default MatchupCard;
