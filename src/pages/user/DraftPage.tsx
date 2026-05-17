import styles from './DraftPage.module.css';

import { useDraft } from '../../hooks/user/useDraft';
import LoadingSpinner from '../../components/LoadingSpinner';
import DraftHeader from '../../components/user/draft-page/DraftHeader';
import DraftBoard from '../../components/user/draft-page/DraftBoard';
import MyDraftedTeam from '../../components/user/draft-page/MyDraftedTeam';

const DraftPage = () => {
    const {
        currentUserId,
        currentLeagueId,
        draftType,
        draftStatus,
        searchTerm,
        setSearchTerm,
        isLoading,
        isMyTurn,
        isFinished,
        rosterArray,
        remainingBudget,
        positionCounts,
        filteredPlayers,
        handlePick,
        isPickPending,
    } = useDraft();

    if (!currentUserId || !currentLeagueId) {
        return (
            <div className={styles.finishedContainer}>
                <h2>Hiba: Nincs aktív liga kiválasztva!</h2>
            </div>
        );
    }

    if (isLoading && !draftStatus) {
        return <LoadingSpinner />;
    }

    if (isFinished) {
        return (
            <div className={styles.finishedContainer}>
                <h1>A Draft Véget Ért!</h1>
                <p>Minden csapat kerete betelt.</p>
            </div>
        );
    }

    return (
        <div className={styles.container}>
            <DraftHeader isMyTurn={isMyTurn} pickNumber={draftStatus?.pickNumber || 1} />

            <main className={styles.grid}>
                <DraftBoard
                    searchTerm={searchTerm}
                    setSearchTerm={setSearchTerm}
                    filteredPlayers={filteredPlayers}
                    isMyTurn={isMyTurn}
                    draftType={draftType}
                    remainingBudget={remainingBudget}
                    positionCounts={positionCounts}
                    isPickPending={isPickPending}
                    onPick={handlePick}
                />

                <MyDraftedTeam
                    rosterArray={rosterArray}
                    draftType={draftType}
                    remainingBudget={remainingBudget}
                />
            </main>
        </div>
    );
};

export default DraftPage;
