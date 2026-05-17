import React from 'react';
import styles from './DraftBoard.module.css';
import DraftPlayerCard from './DraftPlayerCard';

interface DraftBoardProps {
    searchTerm: string;
    setSearchTerm: (value: string) => void;
    filteredPlayers: any[];
    isMyTurn: boolean;
    draftType: string | null;
    remainingBudget: number;
    positionCounts: Record<string, number>;
    isPickPending: boolean;
    onPick: (playerId: number) => void;
}

const DraftBoard: React.FC<DraftBoardProps> = ({
    searchTerm,
    setSearchTerm,
    filteredPlayers,
    isMyTurn,
    draftType,
    remainingBudget,
    positionCounts,
    isPickPending,
    onPick,
}) => {
    return (
        <section className={styles.board}>
            <div className={styles.boardHeader}>
                <h2>Elérhető Játékosok</h2>
                <input
                    type="text"
                    placeholder="Keresés névre..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className={styles.searchInput}
                />
            </div>

            <div className={styles.playerList}>
                {filteredPlayers.map((player) => (
                    <DraftPlayerCard
                        key={player.id}
                        player={player}
                        isMyTurn={isMyTurn}
                        draftType={draftType}
                        remainingBudget={remainingBudget}
                        currentPosCount={positionCounts[player.primaryPosition] || 0}
                        isPickPending={isPickPending}
                        onPick={onPick}
                    />
                ))}
            </div>
        </section>
    );
};

export default DraftBoard;
