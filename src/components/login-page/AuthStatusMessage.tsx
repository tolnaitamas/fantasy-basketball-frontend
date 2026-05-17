import React from 'react';
import styles from './AuthStatusMessage.module.css';

interface AuthStatusMessageProps {
    error: string | null;
    success: string | null;
}

const AuthStatusMessage: React.FC<AuthStatusMessageProps> = ({ error, success }) => {
    return (
        <>
            {error && <div className={styles.error}>{error}</div>}
            {success && <div className={styles.success}>{success}</div>}
        </>
    );
};

export default AuthStatusMessage;
