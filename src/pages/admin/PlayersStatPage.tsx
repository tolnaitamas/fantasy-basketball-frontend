import styles from './Page.module.css';
import { usePlayersStat } from '../../hooks/admin/usePlayersStat';
import LoadingSpinner from '../../components/LoadingSpinner';
import AdminConfirmModal from '../../components/admin/AdminConfirmModal';
import AdminSearchHeader from '../../components/admin/AdminSearchHeader';
import StatCard from '../../components/admin/players-stat-page/StatCard';
import AdminGrid from '../../components/admin/AdminGrid';

const PlayersStatPage = () => {
    const {
        searchTerm,
        setSearchTerm,
        filteredStats,
        isLoading,
        isError,
        isResetModalOpen,
        isResetPending,
        openResetModal,
        closeResetModal,
        confirmReset,
    } = usePlayersStat();

    if (isLoading) return <LoadingSpinner />;
    if (isError) return <div className={styles.error}>Hiba az adatok lekérésekor!</div>;

    return (
        <div className={styles.container}>
            <AdminSearchHeader
                title="Statisztikák Kezelése"
                searchTerm={searchTerm}
                onSearchChange={setSearchTerm}
                searchPlaceholder="Keresés Stat ID vagy Player ID alapján..."
                actionButton={{
                    label: 'Minden Stat Nullázása',
                    variant: 'reset',
                    onClick: openResetModal,
                }}
            />

            <AdminGrid
                items={filteredStats}
                searchTerm={searchTerm}
                emptyMessage={`Nincs találat a(z) "${searchTerm}" azonosítóra.`}
                renderItem={(stat) => <StatCard key={stat.id} stat={stat} />}
            />

            <AdminConfirmModal
                isOpen={isResetModalOpen}
                title="Biztosan Nullázod!"
                confirmText="Igen, nullázom"
                isPending={isResetPending}
                onClose={closeResetModal}
                onConfirm={confirmReset}
            >
                <p>
                    Biztosan nullázni szeretnéd a liga <strong>ÖSSZES</strong> játékosának
                    statisztikáját? Ezzel minden érték 0 lesz, a dátum pedig visszaáll az
                    alapértelmezettre!
                </p>
            </AdminConfirmModal>
        </div>
    );
};

export default PlayersStatPage;
