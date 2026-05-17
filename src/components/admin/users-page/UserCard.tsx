import React from 'react';
import styles from './UserCard.module.css';
import type { User } from '../../../types/User';

interface UserCardProps {
    user: User;
    currentUserId: number | null;
    onDeleteClick: (user: User) => void;
}

const UserCard: React.FC<UserCardProps> = ({ user, currentUserId, onDeleteClick }) => {
    return (
        <div className={styles.card}>
            <div className={styles.userInfo}>
                <div className={styles.avatar}>{user.username.charAt(0).toUpperCase()}</div>
                <div className={styles.details}>
                    <h2 className={styles.username}>{user.username}</h2>
                    <div className={styles.badges}>
                        <span className={styles.idBadge}>ID: {user.id}</span>
                        <span
                            className={user.role === 'admin' ? styles.roleAdmin : styles.roleUser}
                        >
                            {user.role.toUpperCase()}
                        </span>
                    </div>
                </div>
            </div>

            {user.id !== currentUserId ? (
                <button className={styles.deleteBtn} onClick={() => onDeleteClick(user)}>
                    Törlés
                </button>
            ) : (
                <span className={styles.youBadge}>Te vagy</span>
            )}
        </div>
    );
};

export default UserCard;
