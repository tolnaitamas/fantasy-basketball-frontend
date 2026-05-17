import React from 'react';
import styles from './AuthTabs.module.css';

export type ViewMode = 'login' | 'join' | 'create';

interface AuthTabsProps {
    activeView: ViewMode;
    onViewChange: (view: ViewMode) => void;
}

const AuthTabs: React.FC<AuthTabsProps> = ({ activeView, onViewChange }) => {
    return (
        <div className={styles.tabs}>
            <button
                type="button"
                className={activeView === 'login' ? styles.activeTab : styles.tab}
                onClick={() => onViewChange('login')}
            >
                Belépés
            </button>
            <button
                type="button"
                className={activeView === 'join' ? styles.activeTab : styles.tab}
                onClick={() => onViewChange('join')}
            >
                Csatlakozás
            </button>
            <button
                type="button"
                className={activeView === 'create' ? styles.activeTab : styles.tab}
                onClick={() => onViewChange('create')}
            >
                Létrehozás
            </button>
        </div>
    );
};

export default AuthTabs;
