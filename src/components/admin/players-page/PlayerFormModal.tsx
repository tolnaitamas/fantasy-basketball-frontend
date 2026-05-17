import React from 'react';
import styles from './PlayerFormModal.module.css';
import type { AdminPlayer, PlayerFormData } from '../../../types/AdminPlayer';

interface PlayerFormModalProps {
    isOpen: boolean;
    playerToEdit: AdminPlayer | null;
    formData: PlayerFormData;
    setFormData: (data: PlayerFormData) => void;
    onClose: () => void;
    onSubmit: (e: React.FormEvent) => void;
    isPending: boolean;
}

const PlayerFormModal: React.FC<PlayerFormModalProps> = ({
    isOpen,
    playerToEdit,
    formData,
    setFormData,
    onClose,
    onSubmit,
    isPending,
}) => {
    if (!isOpen) return null;

    return (
        <div className={styles.modalOverlay}>
            <div className={styles.formModalContent}>
                <h2>{playerToEdit ? 'Játékos Módosítása' : 'Új Játékos Hozzáadása'}</h2>

                <form onSubmit={onSubmit} className={styles.form}>
                    <div className={styles.inputGroup}>
                        <label>Név</label>
                        <input
                            type="text"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            required
                        />
                    </div>

                    <div className={styles.inputGroup}>
                        <label>Pozíció</label>
                        <select
                            value={formData.primaryPosition}
                            onChange={(e) =>
                                setFormData({
                                    ...formData,
                                    primaryPosition: e.target.value,
                                })
                            }
                            required
                            className={styles.selectInput}
                        >
                            <option value="" disabled>
                                Válassz pozíciót...
                            </option>
                            <option value="PG">PG (Irányító)</option>
                            <option value="SG">SG (Dobóhátvéd)</option>
                            <option value="SF">SF (Alacsonybedobó)</option>
                            <option value="PF">PF (Erőcsatár)</option>
                            <option value="C">C (Center)</option>
                        </select>
                    </div>

                    <div className={styles.inputGroup}>
                        <label>Draft Érték ($)</label>
                        <input
                            type="number"
                            step="0.1"
                            value={formData.draftValue}
                            onChange={(e) =>
                                setFormData({
                                    ...formData,
                                    draftValue: parseFloat(e.target.value),
                                })
                            }
                            required
                        />
                    </div>
                    <div className={styles.inputGroup}>
                        <label>Player URL (pl. d/doncilu01)</label>
                        <input
                            type="text"
                            value={formData.playerUrl}
                            onChange={(e) =>
                                setFormData({ ...formData, playerUrl: e.target.value })
                            }
                            required
                        />
                    </div>

                    <div className={styles.modalActions}>
                        <button type="button" className={styles.cancelBtn} onClick={onClose}>
                            Mégsem
                        </button>
                        <button type="submit" className={styles.saveBtn} disabled={isPending}>
                            {isPending ? 'Mentés...' : 'Mentés'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default PlayerFormModal;
