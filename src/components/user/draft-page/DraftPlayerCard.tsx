import React from 'react';
import styles from './DraftPlayerCard.module.css';

interface DraftPlayerCardProps {
    player: any;
    isMyTurn: boolean;
    draftType: string | null;
    remainingBudget: number;
    currentPosCount: number;
    isPickPending: boolean;
    onPick: (playerId: number) => void;
}

const DraftPlayerCard: React.FC<DraftPlayerCardProps> = ({
    player,
    isMyTurn,
    draftType,
    remainingBudget,
    currentPosCount,
    isPickPending,
    onPick,
}) => {
    const isPositionFull = currentPosCount >= 2;
    const isTooExpensive = draftType === 'budget' && (player.draftValue || 0) > remainingBudget;
    const isDisabled = !isMyTurn || isPickPending || isPositionFull || isTooExpensive;

    return (
        <div
            className={`${styles.playerCard} ${isMyTurn ? styles.cardActive : ''} ${isDisabled && isMyTurn ? styles.cardDisabled : ''}`}
        >
            <div className={styles.playerInfo}>
                <span className={styles.playerName}>{player.name}</span>
                <div className={styles.playerTags}>
                    <span className={styles.playerPos}>{player.primaryPosition}</span>
                    {draftType === 'budget' && (
                        <span className={styles.playerPrice}>${player.draftValue?.toFixed(2)}</span>
                    )}
                </div>

                {isMyTurn && isPositionFull && (
                    <span className={styles.warningText}>MAX 2 játékos ezen a poszton!</span>
                )}
                {isMyTurn && isTooExpensive && (
                    <span className={styles.warningText}>Nincs elég kereted!</span>
                )}
            </div>
            <button
                className={styles.pickBtn}
                disabled={isDisabled}
                onClick={() => onPick(player.id)}
            >
                DRAFT
            </button>
        </div>
    );
};

export default DraftPlayerCard;
