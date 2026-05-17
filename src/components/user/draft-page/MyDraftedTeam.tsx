import React from 'react';
import styles from './MyDraftedTeam.module.css';

interface MyDraftedTeamProps {
    rosterArray: any[];
    draftType: string | null;
    remainingBudget: number;
}

const MyDraftedTeam: React.FC<MyDraftedTeamProps> = ({
    rosterArray,
    draftType,
    remainingBudget,
}) => {
    return (
        <section className={styles.myTeam}>
            <div className={styles.myTeamHeader}>
                <h2>Saját Keretem</h2>
                {draftType === 'budget' && (
                    <div className={styles.budgetDisplay}>
                        <span>Költségvetés:</span>
                        <strong className={remainingBudget < 20 ? styles.budgetLow : ''}>
                            ${remainingBudget.toFixed(2)}
                        </strong>
                    </div>
                )}
            </div>

            <div className={styles.rosterList}>
                {rosterArray.length === 0 && (
                    <div className={styles.emptyList}>Még nincs játékosod.</div>
                )}
                {rosterArray.map((player: any, index: number) => (
                    <div key={player.id} className={styles.rosterSlot}>
                        <span className={styles.slotNumber}>{index + 1}.</span>
                        <span className={styles.rosterPos}>{player.primaryPosition}</span>
                        <span className={styles.rosterName}>{player.name}</span>
                        {draftType === 'budget' && (
                            <span className={styles.slotPrice}>
                                ${player.draftValue?.toFixed(2)}
                            </span>
                        )}
                    </div>
                ))}
            </div>
        </section>
    );
};

export default MyDraftedTeam;
