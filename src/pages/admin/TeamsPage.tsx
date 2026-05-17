import styles from './Page.module.css';
import { useTeams } from '../../hooks/admin/useTeams';
import LoadingSpinner from '../../components/LoadingSpinner';
import AdminConfirmModal from '../../components/admin/AdminConfirmModal';
import AdminSearchHeader from '../../components/admin/AdminSearchHeader';
import TeamCard from '../../components/admin/teams-page/TeamCard';
import AdminGrid from '../../components/admin/AdminGrid';

const TeamsPage = () => {
    const {
        searchTerm,
        setSearchTerm,
        filteredTeams,
        isLoading,
        isError,
        teamToDelete,
        isDeletePending,
        openDeleteModal,
        closeDeleteModal,
        confirmDelete,
        isResetModalOpen,
        isResetPending,
        openResetModal,
        closeResetModal,
        confirmReset,
    } = useTeams();

    if (isLoading) return <LoadingSpinner />;
    if (isError) return <div className={styles.error}>Hiba az adatok lekérésekor!</div>;

    return (
        <div className={styles.container}>
            <AdminSearchHeader
                title="Csapatok Kezelése"
                searchTerm={searchTerm}
                onSearchChange={setSearchTerm}
                searchPlaceholder="Keresés csapat nevére..."
                actionButton={{
                    label: 'Minden Csapat Nullázása',
                    variant: 'reset',
                    onClick: openResetModal,
                }}
            />

            <AdminGrid
                items={filteredTeams}
                searchTerm={searchTerm}
                renderItem={(team) => (
                    <TeamCard key={team.id} team={team} onDeleteClick={openDeleteModal} />
                )}
            />

            <AdminConfirmModal
                isOpen={!!teamToDelete}
                title="Biztosan törlöd?"
                confirmText="Igen, törlöm"
                isPending={isDeletePending}
                onClose={closeDeleteModal}
                onConfirm={confirmDelete}
            >
                <p>
                    Valóban törölni szeretnéd a(z) <strong>{teamToDelete?.teamName}</strong> nevű
                    csapatot? Ezzel a csapat összes statisztikája és játékoskerete elvész.
                </p>
            </AdminConfirmModal>

            <AdminConfirmModal
                isOpen={isResetModalOpen}
                title="Szezon Reset"
                confirmText="Igen, nullázom"
                isPending={isResetPending}
                onClose={closeResetModal}
                onConfirm={confirmReset}
            >
                <p>
                    Biztosan alaphelyzetbe szeretnéd állítani az <strong>ÖSSZES</strong> csapatot?
                    Ezzel a győzelmek, vereségek és pontok lenullázódnak, a költségvetés pedig
                    visszaáll az eredeti értékre!
                </p>
            </AdminConfirmModal>
        </div>
    );
};

export default TeamsPage;
