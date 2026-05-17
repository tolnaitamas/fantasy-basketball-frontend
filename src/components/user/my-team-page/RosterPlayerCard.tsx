import React from 'react';
import styles from './RosterPlayerCard.module.css';
import { getAllowedPositions } from '../../../hooks/user/useMyTeam';

interface RosterPlayerCardProps {
    player: any;
    onPositionChange: (playerId: number, newPosition: string) => void;
    isPending: boolean;
}

const RosterPlayerCard: React.FC<RosterPlayerCardProps> = ({
    player,
    onPositionChange,
    isPending,
}) => {
    const imageId = player.playerUrl.split('/')[1];
    const imageUrl = `https://www.basketball-reference.com/req/202106291/images/headshots/${imageId}.jpg`;

    const allowedPositionsForPlayer = getAllowedPositions(player.primaryPosition);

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

            <div className={styles.playerTitleWrapper}>
                <span className={styles.playerName}>{player.name}</span>
                <span className={styles.primaryBadge}>Eredeti: {player.primaryPosition}</span>
            </div>

            <div className={styles.selectWrapper}>
                <label htmlFor={`pos-${player.id}`}>Poszt:</label>
                <select
                    id={`pos-${player.id}`}
                    value={player.rosterPosition}
                    onChange={(e) => onPositionChange(player.id, e.target.value)}
                    disabled={isPending}
                    className={styles.positionSelect}
                >
                    {allowedPositionsForPlayer.map((pos) => (
                        <option key={pos} value={pos}>
                            {pos}
                        </option>
                    ))}
                </select>
            </div>
        </li>
    );
};

export default RosterPlayerCard;
