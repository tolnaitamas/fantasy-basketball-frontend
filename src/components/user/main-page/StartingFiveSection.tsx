import { useQuery } from '@tanstack/react-query';
import styles from './StartingFiveSection.module.css';

import { mainPageService } from '../../../services/mainPageService';
import PlayerCard from './PlayerCard';
import LoadingSpinner from '../../LoadingSpinner';

const StartingFiveSection = () => {
    const {
        data: rosterData,
        isLoading: isRosterLoading,
        isError: isRosterError,
    } = useQuery({
        queryKey: ['myRoster'],
        queryFn: mainPageService.getMyRoster,
    });

    return (
        <section className={styles.section}>
            <h2>Kezdőötösöm</h2>

            {isRosterLoading && <LoadingSpinner />}

            {!isRosterLoading && isRosterError && (
                <div className={styles.errorContainer}>Nincs még aktív kezdőötösöd!</div>
            )}

            {!isRosterLoading && !isRosterError && rosterData && (
                <ul className={styles.rosterList}>
                    {rosterData.startingFive.map((player: any) => (
                        <PlayerCard key={player.id} player={player} />
                    ))}
                </ul>
            )}
        </section>
    );
};

export default StartingFiveSection;
