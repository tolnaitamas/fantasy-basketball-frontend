import React from 'react';
import styles from './LeagueSettingsCard.module.css';

interface LeagueSettingsCardProps {
    inviteCode: string;
    newLeagueName: string;
    setNewLeagueName: (val: string) => void;
    message?: string;
    isPending: boolean;
    onSubmit: (e: React.SubmitEvent<HTMLFormElement>) => void;
}

const LeagueSettingsCard: React.FC<LeagueSettingsCardProps> = ({
    inviteCode,
    newLeagueName,
    setNewLeagueName,
    message,
    isPending,
    onSubmit,
}) => {
    return (
        <section className={`${styles.card} ${styles.adminCard}`}>
            <h2>Liga Beállítások</h2>
            <p className={styles.subText}>
                Meghívókód: <strong>{inviteCode}</strong>
            </p>

            {message && (
                <div
                    className={
                        message.toLowerCase().includes('hiba') ||
                        message.toLowerCase().includes('foglalt')
                            ? styles.error
                            : styles.success
                    }
                >
                    {message}
                </div>
            )}

            <form onSubmit={onSubmit} className={styles.form}>
                <div className={styles.inputGroup}>
                    <label>Liga Neve</label>
                    <input
                        type="text"
                        value={newLeagueName}
                        onChange={(e) => setNewLeagueName(e.target.value)}
                        required
                    />
                </div>
                <button
                    type="submit"
                    disabled={isPending || !newLeagueName}
                    className={styles.saveBtn}
                >
                    Liganév Mentése
                </button>
            </form>
        </section>
    );
};

export default LeagueSettingsCard;
