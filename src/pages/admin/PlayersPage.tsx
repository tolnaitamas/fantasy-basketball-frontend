import styles from './Page.module.css';

import { usePlayers } from '../../hooks/admin/usePlayers';
import LoadingSpinner from '../../components/LoadingSpinner';
import AdminConfirmModal from '../../components/admin/AdminConfirmModal';
import PlayerFormModal from '../../components/admin/players-page/PlayerFormModal';
import AdminSearchHeader from '../../components/admin/AdminSearchHeader';
import PlayerCard from '../../components/admin/players-page/PlayerCard';
import AdminGrid from '../../components/admin/AdminGrid';

const PlayersPage = () => {
    const {
        searchTerm,
        setSearchTerm,
        filteredPlayers,
        isLoading,
        isError,
        isFormModalOpen,
        playerToEdit,
        formData,
        setFormData,
        openCreateModal,
        openEditModal,
        closeFormModal,
        handleFormSubmit,
        isFormPending,
        playerToDelete,
        openDeleteModal,
        closeDeleteModal,
        confirmDelete,
        isDeletePending,
    } = usePlayers();

    if (isLoading) return <LoadingSpinner />;
    if (isError) return <div className={styles.error}>Hiba az adatok lekérésekor!</div>;

    return (
        <div className={styles.container}>
            <AdminSearchHeader
                title="Játékosok Kezelése"
                searchTerm={searchTerm}
                onSearchChange={setSearchTerm}
                searchPlaceholder="Keresés játékos nevére..."
                actionButton={{
                    label: 'Új Játékos',
                    variant: 'create',
                    onClick: openCreateModal,
                }}
            />

            <AdminGrid
                items={filteredPlayers}
                searchTerm={searchTerm}
                renderItem={(player) => (
                    <PlayerCard
                        key={player.id}
                        player={player}
                        onEditClick={openEditModal}
                        onDeleteClick={openDeleteModal}
                    />
                )}
            />

            <PlayerFormModal
                isOpen={isFormModalOpen}
                playerToEdit={playerToEdit}
                formData={formData}
                setFormData={setFormData}
                onClose={closeFormModal}
                onSubmit={handleFormSubmit}
                isPending={isFormPending}
            />

            <AdminConfirmModal
                isOpen={!!playerToDelete}
                title="Biztosan törlöd?"
                confirmText="Igen, törlöm"
                isPending={isDeletePending}
                onClose={closeDeleteModal}
                onConfirm={confirmDelete}
            >
                <p>
                    Valóban törölni szeretnéd a(z) <strong>{playerToDelete?.name}</strong> nevű
                    játékost?
                </p>
            </AdminConfirmModal>
        </div>
    );
};

export default PlayersPage;
