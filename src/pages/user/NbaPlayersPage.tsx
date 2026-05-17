import styles from './NbaPlayersPage.module.css';
import { useNbaPlayers } from '../../hooks/user/useNbaPlayers';
import LoadingSpinner from '../../components/LoadingSpinner';
import PlayerSearchHeader from '../../components/user/nbaplayers-page/PlayerSearchHeader';
import NbaPlayersGrid from '../../components/user/nbaplayers-page/NbaPlayersGrid';

const NbaPlayersPage = () => {
    const { searchTerm, setSearchTerm, isLoading, isError, filteredPlayers } = useNbaPlayers();

    if (isLoading) {
        return <LoadingSpinner />;
    }

    if (isError) {
        return <div className={styles.error}>Hiba történt az adatok lekérésekor!</div>;
    }

    return (
        <div className={styles.container}>
            <PlayerSearchHeader searchTerm={searchTerm} onSearchChange={setSearchTerm} />
            <NbaPlayersGrid players={filteredPlayers} searchTerm={searchTerm} />
        </div>
    );
};

export default NbaPlayersPage;
