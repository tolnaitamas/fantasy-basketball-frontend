import styles from './ProfileHeader.module.css';

const ProfileHeader = () => {
    return (
        <header className={styles.header}>
            <h1>Beállítások</h1>
            <p>Kezeld a profilodat, a csapatodat és a ligádat.</p>
        </header>
    );
};

export default ProfileHeader;
