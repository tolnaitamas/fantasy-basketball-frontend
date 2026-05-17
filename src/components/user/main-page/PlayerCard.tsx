import React from 'react';
import styles from './PlayerCard.module.css';

interface Player {
    id: number;
    name: string;
    position: string;
    playerUrl: string;
}

interface PlayerCardProps {
    player: Player;
}

const PlayerCard: React.FC<PlayerCardProps> = ({ player }) => {
    const imageId = player.playerUrl.split('/')[1];
    const imageUrl = `https://www.basketball-reference.com/req/202106291/images/headshots/${imageId}.jpg`;

    return (
        <li className={styles.playerCard}>
            <img
                src={imageUrl}
                alt={player.name}
                className={styles.playerImage}
                onError={(e) => {
                    e.currentTarget.src =
                        'https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png';
                }}
            />
            <div className={styles.playerInfo}>
                <span className={styles.positionBadge}>{player.position}</span>
                <span className={styles.playerName}>{player.name}</span>
            </div>
        </li>
    );
};

export default PlayerCard;
