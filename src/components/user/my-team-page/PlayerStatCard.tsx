import React from 'react';
import styles from './PlayerStatCard.module.css';

interface PlayerStatCardProps {
    player: any;
}

const PlayerStatCard: React.FC<PlayerStatCardProps> = ({ player }) => {
    return (
        <div className={styles.wideStatCard}>
            <div className={styles.statHeader}>
                <div className={styles.statPlayerInfo}>
                    <span className={styles.statPos}>{player.rosterPosition}</span>
                    <div>
                        <h3>{player.name}</h3>
                        {player.stat?.gameDate && <span>Dátum: {player.stat.gameDate}</span>}
                    </div>
                </div>
                <div className={styles.fantasyPoints}>
                    <span>FPTS:</span>
                    <strong>{player.stat?.fantasyPoints?.toFixed(1) || '0.0'}</strong>
                </div>
            </div>

            <div className={styles.statGrid}>
                <div className={styles.statItem}>
                    <span className={styles.statLabel}>PTS</span>
                    <span className={styles.statValue}>{player.stat?.pts || 0}</span>
                </div>
                <div className={styles.statItem}>
                    <span className={styles.statLabel}>REB</span>
                    <span className={styles.statValue}>{player.stat?.reb || 0}</span>
                </div>
                <div className={styles.statItem}>
                    <span className={styles.statLabel}>AST</span>
                    <span className={styles.statValue}>{player.stat?.ast || 0}</span>
                </div>
                <div className={styles.statItem}>
                    <span className={styles.statLabel}>STL</span>
                    <span className={styles.statValue}>{player.stat?.stl || 0}</span>
                </div>
                <div className={styles.statItem}>
                    <span className={styles.statLabel}>BLK</span>
                    <span className={styles.statValue}>{player.stat?.blk || 0}</span>
                </div>
                <div className={styles.statItem}>
                    <span className={styles.statLabel}>3PM</span>
                    <span className={styles.statValue}>{player.stat?.fg3m || 0}</span>
                </div>
                <div className={styles.statItem}>
                    <span className={styles.statLabel}>TOV</span>
                    <span className={styles.statValue}>{player.stat?.tov || 0}</span>
                </div>
                <div className={styles.statItem}>
                    <span className={styles.statLabel}>FG</span>
                    <span className={styles.statValue}>
                        {player.stat?.fgm || 0}/{player.stat?.fga || 0}
                    </span>
                </div>
                <div className={styles.statItem}>
                    <span className={styles.statLabel}>FT</span>
                    <span className={styles.statValue}>
                        {player.stat?.ftm || 0}/{player.stat?.fta || 0}
                    </span>
                </div>
            </div>
        </div>
    );
};

export default PlayerStatCard;
