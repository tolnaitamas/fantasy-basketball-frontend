import styles from './Page.module.css';
import { useUsers } from '../../hooks/admin/useUsers';
import LoadingSpinner from '../../components/LoadingSpinner';
import AdminConfirmModal from '../../components/admin/AdminConfirmModal';
import AdminSearchHeader from '../../components/admin/AdminSearchHeader';
import UserCard from '../../components/admin/users-page/UserCard';
import AdminGrid from '../../components/admin/AdminGrid';

const UsersPage = () => {
    const {
        currentUserId,
        searchTerm,
        setSearchTerm,
        userToDelete,
        isLoading,
        isError,
        filteredUsers,
        openDeleteModal,
        closeDeleteModal,
        confirmDelete,
        isDeletePending,
    } = useUsers();

    if (isLoading) return <LoadingSpinner />;
    if (isError) return <div className={styles.error}>Hiba az adatok lekérésekor!</div>;

    return (
        <div className={styles.container}>
            <AdminSearchHeader
                title="Felhasználók Kezelése"
                searchTerm={searchTerm}
                onSearchChange={setSearchTerm}
                searchPlaceholder="Keresés felhasználónévre..."
            />

            <AdminGrid
                items={filteredUsers}
                searchTerm={searchTerm}
                renderItem={(user) => (
                    <UserCard
                        key={user.id}
                        user={user}
                        currentUserId={currentUserId}
                        onDeleteClick={openDeleteModal}
                    />
                )}
            />

            {userToDelete && (
                <AdminConfirmModal
                    isOpen={!!userToDelete}
                    onClose={closeDeleteModal}
                    onConfirm={confirmDelete}
                    isPending={isDeletePending}
                    title="Biztosan törlöd?"
                    confirmText="Igen, törlöm"
                >
                    <p>
                        Valóban törölni szeretnéd a <strong>{userToDelete.username}</strong> nevű
                        felhasználót? Ezzel a felhasználó összes adata törlődik.
                    </p>
                </AdminConfirmModal>
            )}
        </div>
    );
};

export default UsersPage;
