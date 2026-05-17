import { useRouteError, useNavigate } from 'react-router-dom';
import styles from './ErrorPage.module.css';

const ErrorPage = () => {
    const error: any = useRouteError();
    const navigate = useNavigate();

    return (
        <div className={styles.container}>
            <h1 className={styles.title}>Hoppá!</h1>
            <h2 className={styles.subtitle}>Ez az oldal nem található (404)</h2>
            <p className={styles.description}>A keresett URL nem létezik.</p>

            <p className={styles.errorDetail}>{error?.statusText || error?.message}</p>

            <button onClick={() => navigate(-1)} className={styles.backBtn}>
                Vissza az előző oldalra
            </button>
        </div>
    );
};

export default ErrorPage;
