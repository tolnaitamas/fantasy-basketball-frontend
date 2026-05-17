import styles from './TablePage.module.css';
import { useTable } from '../../hooks/user/useTable';
import TableHeader from '../../components/user/table-page/TableHeader';
import StandingsList from '../../components/user/table-page/StandingsList';
import LoadingSpinner from '../../components/LoadingSpinner';

const TablePage = () => {
    const { leagueName, scoringType, isLoading, sortedStandings } = useTable();

    if (isLoading) {
        return <LoadingSpinner />;
    }

    return (
        <div className={styles.container}>
            <TableHeader leagueName={leagueName} scoringType={scoringType} />

            <main className={styles.content}>
                <StandingsList standings={sortedStandings} scoringType={scoringType} />
            </main>
        </div>
    );
};

export default TablePage;
