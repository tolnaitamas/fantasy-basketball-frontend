import styles from './MainPage.module.css';

import StartingFiveSection from '../../components/user/main-page/StartingFiveSection';
import MessageBoard from '../../components/user/main-page/MessageBoard';

const MainPage = () => {
    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <h2>Főoldal</h2>
            </header>

            <main className={styles.content}>
                <StartingFiveSection />
                <MessageBoard />
            </main>
        </div>
    );
};

export default MainPage;
