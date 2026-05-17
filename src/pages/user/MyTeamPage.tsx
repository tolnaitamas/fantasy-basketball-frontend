import styles from './MyTeamPage.module.css';
import { useMyTeam } from '../../hooks/user/useMyTeam';
import RosterSection from '../../components/user/my-team-page/RosterSection';
import StatsSection from '../../components/user/my-team-page/StatsSection';
import LoadingSpinner from '../../components/LoadingSpinner';

const MyTeamPage = () => {
    const { teamName, isLoading, sortedPlayers, handlePositionChange, isPending } = useMyTeam();

    if (isLoading) {
        return <LoadingSpinner />;
    }

    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <h1>{teamName || 'Saját Csapatom'}</h1>
            </header>

            <main className={styles.content}>
                <RosterSection
                    players={sortedPlayers}
                    onPositionChange={handlePositionChange}
                    isPending={isPending}
                />
                <StatsSection players={sortedPlayers} />
            </main>
        </div>
    );
};

export default MyTeamPage;
