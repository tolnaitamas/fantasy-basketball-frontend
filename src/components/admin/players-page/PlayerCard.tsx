import React from 'react';
import styles from './PlayerCard.module.css';
import type { AdminPlayer } from '../../../types/AdminPlayer';

interface PlayerCardProps {
    player: AdminPlayer;
    onEditClick: (player: AdminPlayer) => void;
    onDeleteClick: (player: AdminPlayer) => void;
}

const PlayerCard: React.FC<PlayerCardProps> = ({ player, onEditClick, onDeleteClick }) => {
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
                    <span className={styles.idBadge}>ID: {player.id}</span>
                </div>
            </div>

            <div className={styles.details}>
                <div className={styles.detailRow}>
                    <span className={styles.label}>Pozíció:</span>
                    <strong className={styles.positionBadge}>{player.primaryPosition}</strong>
                </div>
                <div className={styles.detailRow}>
                    <span className={styles.label}>Draft Érték:</span>
                    <strong>${player.draftValue.toFixed(2)}</strong>
                </div>
                <div className={styles.detailRow}>
                    <span className={styles.label}>URL kód:</span>
                    <span className={styles.urlCode}>{player.playerUrl}</span>
                </div>
            </div>

            <div className={styles.actionButtons}>
                <button className={styles.editBtn} onClick={() => onEditClick(player)}>
                    Módosítás
                </button>
                <button className={styles.deleteBtn} onClick={() => onDeleteClick(player)}>
                    Törlés
                </button>
            </div>
        </div>
    );
};

export default PlayerCard;
