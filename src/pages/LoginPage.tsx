import { useState } from 'react';
import styles from './LoginPage.module.css';

import { useAuth } from '../hooks/useAuth';
import AuthTabs from '../components/login-page/AuthTabs';
import AuthStatusMessage from '../components/login-page/AuthStatusMessage';
import AuthForm from '../components/login-page/AuthForm';
import InfoModal from '../components/login-page/InfoModal';
import { persistor } from '../redux/store';

const LoginPage = () => {
    const [isInfoOpen, setIsInfoOpen] = useState(false);

    const {
        view,
        setView,
        errorMessage,
        successMessage,
        formData,
        handleChange,
        handleSubmit,
        isPending,
    } = useAuth();

    persistor.purge();

    return (
        <div className={styles.container}>
            <button
                className={styles.infoFloatingBtn}
                onClick={() => setIsInfoOpen(true)}
                title="Súgó"
            >
                i
            </button>

            <div className={styles.card}>
                <AuthTabs activeView={view} onViewChange={setView} />

                <div className={styles.formContent}>
                    <h2>
                        {view === 'login' && 'Üdv Újra a Pályán!'}
                        {view === 'join' && 'Csatlakozás Meglévő Ligához'}
                        {view === 'create' && 'Saját Bajnokság Létrehozása'}
                    </h2>

                    <AuthStatusMessage error={errorMessage} success={successMessage} />

                    <AuthForm
                        view={view}
                        formData={formData}
                        handleChange={handleChange}
                        handleSubmit={handleSubmit}
                        isPending={isPending}
                    />
                </div>
            </div>

            {isInfoOpen && <InfoModal onClose={() => setIsInfoOpen(false)} />}
        </div>
    );
};

export default LoginPage;
