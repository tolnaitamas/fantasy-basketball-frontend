import React from 'react';
import FormInput from '../login-page/FormInput';
import styles from './CreateLeagueFields.module.css';

interface CreateLeagueFieldsProps {
    formData: any;
    handleChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
}

const CreateLeagueFields: React.FC<CreateLeagueFieldsProps> = ({ formData, handleChange }) => {
    return (
        <>
            <FormInput
                label="Liga Neve"
                name="leagueName"
                type="text"
                value={formData.leagueName}
                onChange={handleChange}
                required
            />
            <div className={styles.row}>
                <div className={styles.inputGroup}>
                    <label className={styles.label}>Max Csapat</label>
                    <input
                        className={styles.input}
                        name="maxTeams"
                        type="number"
                        min="2"
                        max="6"
                        value={formData.maxTeams}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div className={styles.inputGroup}>
                    <label className={styles.label}>Pontozás</label>
                    <select
                        className={styles.select}
                        name="scoringType"
                        value={formData.scoringType}
                        onChange={handleChange}
                    >
                        <option value="h2h_points">H2H Points</option>
                        <option value="h2h_wins">H2H Wins</option>
                    </select>
                </div>
                <div className={styles.inputGroup}>
                    <label className={styles.label}>Draft Típus</label>
                    <select
                        className={styles.select}
                        name="draftType"
                        value={formData.draftType}
                        onChange={handleChange}
                    >
                        <option value="snake">Snake</option>
                        <option value="budget">Budget</option>
                    </select>
                </div>
            </div>
        </>
    );
};

export default CreateLeagueFields;
