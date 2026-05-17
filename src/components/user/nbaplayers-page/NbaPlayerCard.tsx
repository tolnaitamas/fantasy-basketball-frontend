import React from 'react';
import styles from './NbaPlayerCard.module.css';

interface NbaPlayerCardProps {
    player: any;
}

const NbaPlayerCard: React.FC<NbaPlayerCardProps> = ({ player }) => {
    const imageId = player.playerUrl.split('/')[1];
    const imageUrl = `https://www.basketball-reference.com/req/202106291/images/headshots/${imageId}.jpg`;

    return (
        <div className={styles.card}>
            <div className={styles.cardHeader}>
                <img
                    src={imageUrl}
                    alt={player.name}
                    className={styles.playerImage}
                    onError={(e) => {
                        e.currentTarget.src =
                            'https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png';
                    }}
                />
                <div className={styles.headerInfo}>
                    <h2 className={styles.playerName}>{player.name}</h2>

                    <div className={styles.badgesWrapper}>
                        <div className={styles.dateBadge}>Dátum: {player.stat.gameDate}</div>
                        <div className={styles.fptsBadge}>
                            <span>FPTS</span>
                            <strong>{player.stat.fantasyPoints.toFixed(1)}</strong>
                        </div>
                    </div>
                </div>
            </div>

            <div className={styles.statsGrid}>
                <div className={styles.statItem}>
                    <span className={styles.statLabel}>PTS</span>
                    <span className={styles.statValue}>{player.stat.pts}</span>
                </div>
                <div className={styles.statItem}>
                    <span className={styles.statLabel}>REB</span>
                    <span className={styles.statValue}>{player.stat.reb}</span>
                </div>
                <div className={styles.statItem}>
                    <span className={styles.statLabel}>AST</span>
                    <span className={styles.statValue}>{player.stat.ast}</span>
                </div>
                <div className={styles.statItem}>
                    <span className={styles.statLabel}>STL</span>
                    <span className={styles.statValue}>{player.stat.stl}</span>
                </div>
                <div className={styles.statItem}>
                    <span className={styles.statLabel}>BLK</span>
                    <span className={styles.statValue}>{player.stat.blk}</span>
                </div>
                <div className={styles.statItem}>
                    <span className={styles.statLabel}>3PM</span>
                    <span className={styles.statValue}>{player.stat.fg3m}</span>
                </div>
                <div className={styles.statItem}>
                    <span className={styles.statLabel}>TOV</span>
                    <span className={styles.statValue}>{player.stat.tov}</span>
                </div>
                <div className={styles.statItem}>
                    <span className={styles.statLabel}>FG</span>
                    <span className={styles.statValue}>
                        {player.stat.fgm}/{player.stat.fga}
                    </span>
                </div>
                <div className={styles.statItem}>
                    <span className={styles.statLabel}>FT</span>
                    <span className={styles.statValue}>
                        {player.stat.ftm}/{player.stat.fta}
                    </span>
                </div>
            </div>
        </div>
    );
};

export default NbaPlayerCard;
