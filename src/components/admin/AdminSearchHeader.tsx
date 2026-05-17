import React from 'react';
import styles from './AdminSearchHeader.module.css';

interface AdminSearchHeaderProps {
    title: string;
    searchTerm: string;
    onSearchChange: (value: string) => void;
    searchPlaceholder?: string;

    actionButton?: {
        label: string;
        onClick: () => void;
        variant: 'create' | 'reset';
    };
}

const AdminSearchHeader: React.FC<AdminSearchHeaderProps> = ({
    title,
    searchTerm,
    onSearchChange,
    searchPlaceholder = 'Keresés...',
    actionButton,
}) => {
    return (
        <header className={styles.header}>
            <div className={styles.headerTop}>
                <h1>{title}</h1>

                {actionButton && (
                    <button
                        className={
                            actionButton.variant === 'reset' ? styles.resetBtn : styles.createBtn
                        }
                        onClick={actionButton.onClick}
                    >
                        {actionButton.label}
                    </button>
                )}
            </div>

            <div className={styles.searchWrapper}>
                <input
                    type="text"
                    placeholder={searchPlaceholder}
                    value={searchTerm}
                    onChange={(e) => onSearchChange(e.target.value)}
                    className={styles.searchInput}
                />
            </div>
        </header>
    );
};

export default AdminSearchHeader;
