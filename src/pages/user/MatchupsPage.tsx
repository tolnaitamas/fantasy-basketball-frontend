import styles from './MatchupsPage.module.css';

import { useMatchups } from '../../hooks/user/useMatchups';
import LoadingSpinner from '../../components/LoadingSpinner';
import WeekSelector from '../../components/user/matchups-page/WeekSelector';
import MatchupList from '../../components/user/matchups-page/MatchupList';

const MatchupsPage = () => {
    const { selectedWeek, setSelectedWeek, availableWeeks, currentWeekMatchups, isLoading } =
        useMatchups();

    if (isLoading) {
        return <LoadingSpinner />;
    }

    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <h1>Meccsek</h1>

                <WeekSelector
                    availableWeeks={availableWeeks}
                    selectedWeek={selectedWeek}
                    onSelectWeek={setSelectedWeek}
                />
            </header>

            <main>
                <MatchupList matchups={currentWeekMatchups} />
            </main>
        </div>
    );
};

export default MatchupsPage;
