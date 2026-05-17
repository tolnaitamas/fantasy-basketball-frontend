import React from 'react';
import styles from './AuthForm.module.css';

import FormInput from '../login-page/FormInput';
import CommonRegistrationFields from './CommonRegistrationFields';
import CreateLeagueFields from './CreateLeagueFields';
import type { ViewMode } from '../login-page/AuthTabs';

interface AuthFormProps {
    view: ViewMode;
    formData: any;
    handleChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
    handleSubmit: (e: React.SubmitEvent<HTMLFormElement>) => void;
    isPending: boolean;
}

const AuthForm: React.FC<AuthFormProps> = ({
    view,
    formData,
    handleChange,
    handleSubmit,
    isPending,
}) => {
    return (
        <form onSubmit={handleSubmit} className={styles.form}>
            <FormInput
                label="Felhasználónév"
                name="username"
                type="text"
                value={formData.username}
                onChange={handleChange}
                required
            />
            <FormInput
                label="Jelszó"
                name="password"
                type="password"
                value={formData.password}
                onChange={handleChange}
                required
            />

            {(view === 'join' || view === 'create') && (
                <CommonRegistrationFields
                    formData={formData}
                    handleChange={handleChange}
                    isJoinView={view === 'join'}
                />
            )}

            {view === 'create' && (
                <CreateLeagueFields formData={formData} handleChange={handleChange} />
            )}

            <button type="submit" className={styles.submitBtn} disabled={isPending}>
                {view === 'login'
                    ? 'Bejelentkezés'
                    : view === 'join'
                      ? 'Csatlakozás'
                      : 'Létrehozás'}
            </button>
        </form>
    );
};

export default AuthForm;
