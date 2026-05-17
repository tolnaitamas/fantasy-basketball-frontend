import React from 'react';
import styles from './AccountSettingsCard.module.css';

interface AccountSettingsCardProps {
    username: string | null;
    newUsername: string;
    setNewUsername: (val: string) => void;
    newPassword: string;
    setNewPassword: (val: string) => void;
    message?: string;
    isPending: boolean;
    onSubmit: (e: React.SubmitEvent<HTMLFormElement>) => void;
}

const AccountSettingsCard: React.FC<AccountSettingsCardProps> = ({
    username,
    newUsername,
    setNewUsername,
    newPassword,
    setNewPassword,
    message,
    isPending,
    onSubmit,
}) => {
    return (
        <section className={styles.card}>
            <h2>Fiók Beállítások</h2>
            <p className={styles.subText}>
                Jelenlegi neved: <strong>{username}</strong>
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
                    <label>Új felhasználónév (Opcionális)</label>
                    <input
                        type="text"
                        value={newUsername}
                        onChange={(e) => setNewUsername(e.target.value)}
                        placeholder="Hagyd üresen, ha nem változtatod"
                    />
                </div>
                <div className={styles.inputGroup}>
                    <label>Új jelszó (Opcionális)</label>
                    <input
                        type="password"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        placeholder="******"
                    />
                </div>
                <button type="submit" disabled={isPending} className={styles.saveBtn}>
                    Fiók Frissítése
                </button>
            </form>
        </section>
    );
};

export default AccountSettingsCard;
