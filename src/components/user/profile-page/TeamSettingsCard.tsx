import React from 'react';
import styles from './TeamSettingsCard.module.css';

interface TeamSettingsCardProps {
    newTeamName: string;
    setNewTeamName: (val: string) => void;
    message?: string;
    isPending: boolean;
    onSubmit: (e: React.SubmitEvent<HTMLFormElement>) => void;
}

const TeamSettingsCard: React.FC<TeamSettingsCardProps> = ({
    newTeamName,
    setNewTeamName,
    message,
    isPending,
    onSubmit,
}) => {
    return (
        <section className={styles.card}>
            <h2>Csapat Beállítások</h2>

            {message && (
                <div
                    className={
                        message.toLowerCase().includes('hiba') ? styles.error : styles.success
                    }
                >
                    {message}
                </div>
            )}

            <form onSubmit={onSubmit} className={styles.form}>
                <div className={styles.inputGroup}>
                    <label>Csapatnév</label>
                    <input
                        type="text"
                        value={newTeamName}
                        onChange={(e) => setNewTeamName(e.target.value)}
                        required
                    />
                </div>
                <button
                    type="submit"
                    disabled={isPending || !newTeamName}
                    className={styles.saveBtn}
                >
                    Csapatnév Mentése
                </button>
            </form>
        </section>
    );
};

export default TeamSettingsCard;
