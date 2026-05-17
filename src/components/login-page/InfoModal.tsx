import React from 'react';
import styles from './InfoModal.module.css';

interface InfoModalProps {
    onClose: () => void;
}

const InfoModal: React.FC<InfoModalProps> = ({ onClose }) => {
    return (
        <div className={styles.overlay} onClick={onClose}>
            <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
                <button className={styles.closeBtn} onClick={onClose}>
                    &times;
                </button>
                <h2>Hogyan működik a játék?</h2>
                <div className={styles.content}>
                    <h3>Belépés</h3>
                    <p>
                        Ha már tagja vagy egy ligának, egyszerűen jelentkezz be a
                        felhasználóneveddel.
                    </p>

                    <h3>Csatlakozás Ligához</h3>
                    <p>
                        Ha kaptál egy meghívókódot a liga alapítótól, válaszd a "Csatlakozás" fület,
                        és add meg a kért adatokat.
                    </p>

                    <h3>Liga Létrehozása</h3>
                    <p>
                        Te lehetsz az alapító! Hozz létre egy új bajnokságot, válaszd ki a pontozási
                        rendszert, és hívd meg a többieket a megadott kódoddal.
                    </p>
                    <h3>Főoldal</h3>
                    <p>
                        Itt láthatod a beállítod kezdőötösöd és itt tudsz a ligába üzeneteket
                        küldeni.
                    </p>
                    <h3>Csapatom</h3>
                    <p>
                        Ezen az oldalon van lehetőséged a játékosaidnak a pozícióját beállítani. A
                        beosztási szabály egyszerű az eredeti poszthoz viszonyítva csak 2
                        pozíciónyira térhetsz el, kivéve PG és C esetében csak 1-gyel térhetsz el.
                        Mivel csak azoknak a játékosoknak számolódnak a pontjai, akik nem a kispadon
                        vannak. Ezen felül figyelheted minden játékosodnak a részletes
                        statisztikáját.
                    </p>
                    <h3>Tabella</h3>
                    <p>
                        Itt láthatod a ligád tagjainak helyezését és a jelenlegi állást.
                        Beállítástól függően a győzelem/vereség arány is itt tekinthető meg.
                    </p>
                    <h3>Meccsek</h3>
                    <p>
                        A Meccsek oldalon követheted a heti párharcok alakulását még akkor is ha a
                        te ligádban nem a győzelem/vereség arány számít. Ezek a meccsek minden
                        Vasárnap este 6 órakor kerülnek lezárásra
                    </p>
                    <h3>NBA Játékosok</h3>
                    <p>
                        Itt láthatod az összes NBA játékos statisztikáját, hogy tudd, éppen ki hogy
                        teljesít. Ezek a statisztikák minden nap délben kerülnek frissítésre.
                    </p>
                    <h3>Profilom</h3>
                    <p>
                        Ezen az oldalon van lehetőséged a profiloddal kapcsolatos adatok
                        megváltoztatására.
                    </p>
                    <h3>Draft</h3>
                    <p>
                        Ha már le lettek generálva a meglévő csapatok alapján a meccsek, akkor
                        ezután itt a Draft oldalon lesz lehetőségetek összeállítani a csapattotokat
                        is.
                    </p>
                </div>
                <button className={styles.understandBtn} onClick={onClose}>
                    Értem!
                </button>
            </div>
        </div>
    );
};

export default InfoModal;
