import React from 'react';
import styles from './StatCard.module.css';

interface StatCardProps {
    stat: any;
}

const StatCard: React.FC<StatCardProps> = ({ stat }) => {
    return (
        <div className={styles.card}>
            <div className={styles.cardHeader}>
                <h2>
                    Player ID: <span className={styles.highlight}>{stat.playerId}</span>
                </h2>
                <span className={styles.idBadge}>Stat ID: {stat.id}</span>
            </div>

            <div className={styles.dateRow}>
                <span className={styles.label}>Dátum:</span>
                <strong>{stat.gameDate}</strong>
            </div>

            <div className={styles.statsGrid}>
                <div className={styles.statBox}>
                    <span>PTS</span>
                    <strong>{stat.pts}</strong>
                </div>
                <div className={styles.statBox}>
                    <span>REB</span>
                    <strong>{stat.reb}</strong>
                </div>
                <div className={styles.statBox}>
                    <span>AST</span>
                    <strong>{stat.ast}</strong>
                </div>
                <div className={styles.statBox}>
                    <span>STL</span>
                    <strong>{stat.stl}</strong>
                </div>
                <div className={styles.statBox}>
                    <span>BLK</span>
                    <strong>{stat.blk}</strong>
                </div>
                <div className={styles.statBox}>
                    <span>TOV</span>
                    <strong>{stat.tov}</strong>
                </div>
                <div className={styles.statBox}>
                    <span>3PM</span>
                    <strong>{stat.fg3m}</strong>
                </div>
                <div className={styles.statBox}>
                    <span>FG</span>
                    <strong>
                        {stat.fgm}/{stat.fga}
                    </strong>
                </div>
                <div className={styles.statBox}>
                    <span>FT</span>
                    <strong>
                        {stat.ftm}/{stat.fta}
                    </strong>
                </div>
            </div>

            <div className={styles.fptsFooter}>
                <span>Fantasy Points:</span>
                <strong>{stat.fantasyPoints.toFixed(1)}</strong>
            </div>
        </div>
    );
};

export default StatCard;
