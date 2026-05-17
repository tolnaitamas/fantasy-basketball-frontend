import styles from './Page.module.css';

import { useLeagues } from '../../hooks/admin/useLeagues';
import LoadingSpinner from '../../components/LoadingSpinner';
import AdminConfirmModal from '../../components/admin/AdminConfirmModal';
import AdminSearchHeader from '../../components/admin/AdminSearchHeader';
import LeagueCard from '../../components/admin/leagues-page/LeagueCard';
import AdminGrid from '../../components/admin/AdminGrid';

const LeaguesPage = () => {
    const {
        searchTerm,
        setSearchTerm,
        filteredLeagues,
        isLoading,
        isError,
        leagueToDelete,
        isDeletePending,
        openDeleteModal,
        closeDeleteModal,
        confirmDelete,
    } = useLeagues();

    if (isLoading) return <LoadingSpinner />;
    if (isError) return <div className={styles.error}>Hiba az adatok lekérésekor!</div>;

    return (
        <div className={styles.container}>
            <AdminSearchHeader
                title="Ligák Kezelése"
                searchTerm={searchTerm}
                onSearchChange={setSearchTerm}
                searchPlaceholder="Keresés liga nevére..."
            />

            <AdminGrid
                items={filteredLeagues}
                searchTerm={searchTerm}
                renderItem={(league) => (
                    <LeagueCard key={league.id} league={league} onDeleteClick={openDeleteModal} />
                )}
            />

            <AdminConfirmModal
                isOpen={!!leagueToDelete}
                title="Biztosan törlöd?"
                confirmText="Igen, törlöm"
                isPending={isDeletePending}
                onClose={closeDeleteModal}
                onConfirm={confirmDelete}
            >
                <p>
                    Valóban törölni szeretnéd a(z) <strong>{leagueToDelete?.leagueName}</strong>{' '}
                    nevű ligát? Ez a ligában szereplő összes csapatot, meccset és statisztikát
                    véglegesen törli!
                </p>
            </AdminConfirmModal>
        </div>
    );
};

export default LeaguesPage;
