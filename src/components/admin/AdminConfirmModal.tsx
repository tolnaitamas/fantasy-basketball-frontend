import React, { type ReactNode } from 'react';
import styles from './AdminConfirmModal.module.css';

interface AdminConfirmModalProps {
    isOpen: boolean;
    title: string;
    children: ReactNode;
    onClose: () => void;
    onConfirm: () => void;
    isPending: boolean;
    confirmText: string;
}

const AdminConfirmModal: React.FC<AdminConfirmModalProps> = ({
    isOpen,
    title,
    children,
    onClose,
    onConfirm,
    isPending,
    confirmText,
}) => {
    if (!isOpen) return null;

    return (
        <div className={styles.modalOverlay}>
            <div className={styles.modalContent}>
                <h2>{title}</h2>
                <div className={styles.modalBody}>{children}</div>
                <div className={styles.modalActions}>
                    <button className={styles.cancelBtn} onClick={onClose} disabled={isPending}>
                        Mégsem
                    </button>
                    <button className={styles.confirmBtn} onClick={onConfirm} disabled={isPending}>
                        {isPending ? 'Folyamatban...' : confirmText}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AdminConfirmModal;
