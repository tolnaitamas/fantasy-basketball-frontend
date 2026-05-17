import { NavLink, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { persistor, type RootState } from '../redux/store';
import classes from './MainNavigation.module.css';

const MainNavigation = () => {
    const navigate = useNavigate();

    const role = useSelector((state: RootState) => state.auth.role);
    const username = useSelector((state: RootState) => state.auth.username);

    const handleLogout = async () => {
        await persistor.purge();
        navigate('/login');
    };

    return (
        <header className={classes.header}>
            <div className={classes.logo}>Fantasy Hoops</div>

            <nav className={classes.nav}>
                <ul className={classes.list}>
                    {role === 'user' && (
                        <>
                            <li>
                                <NavLink
                                    to="/main-page"
                                    className={({ isActive }) =>
                                        isActive ? classes.active : undefined
                                    }
                                    end
                                >
                                    Főoldal
                                </NavLink>
                            </li>
                            <li>
                                <NavLink
                                    to="/my-team"
                                    className={({ isActive }) =>
                                        isActive ? classes.active : undefined
                                    }
                                >
                                    Csapatom
                                </NavLink>
                            </li>
                            <li>
                                <NavLink
                                    to="/table"
                                    className={({ isActive }) =>
                                        isActive ? classes.active : undefined
                                    }
                                >
                                    Tabella
                                </NavLink>
                            </li>
                            <li>
                                <NavLink
                                    to="/matches"
                                    className={({ isActive }) =>
                                        isActive ? classes.active : undefined
                                    }
                                >
                                    Meccsek
                                </NavLink>
                            </li>
                            <li>
                                <NavLink
                                    to="/nba-players"
                                    className={({ isActive }) =>
                                        isActive ? classes.active : undefined
                                    }
                                >
                                    NBA Játékosok
                                </NavLink>
                            </li>
                            <li>
                                <NavLink
                                    to="/profile"
                                    className={({ isActive }) =>
                                        isActive ? classes.active : undefined
                                    }
                                >
                                    Profilom
                                </NavLink>
                            </li>
                            <li>
                                <NavLink
                                    to="/draft"
                                    className={({ isActive }) =>
                                        isActive ? classes.active : classes.draftLink
                                    }
                                >
                                    Draft
                                </NavLink>
                            </li>
                        </>
                    )}

                    {role === 'admin' && (
                        <>
                            <li>
                                <NavLink
                                    to="/users"
                                    className={({ isActive }) =>
                                        isActive ? classes.active : undefined
                                    }
                                >
                                    Felhasználók
                                </NavLink>
                            </li>
                            <li>
                                <NavLink
                                    to="/leagues"
                                    className={({ isActive }) =>
                                        isActive ? classes.active : undefined
                                    }
                                >
                                    Ligák
                                </NavLink>
                            </li>
                            <li>
                                <NavLink
                                    to="/teams"
                                    className={({ isActive }) =>
                                        isActive ? classes.active : undefined
                                    }
                                >
                                    Csapatok
                                </NavLink>
                            </li>
                            <li>
                                <NavLink
                                    to="/players"
                                    className={({ isActive }) =>
                                        isActive ? classes.active : undefined
                                    }
                                >
                                    Játékosok
                                </NavLink>
                            </li>
                            <li>
                                <NavLink
                                    to="/playerstats"
                                    className={({ isActive }) =>
                                        isActive ? classes.active : undefined
                                    }
                                >
                                    Statisztikák
                                </NavLink>
                            </li>
                        </>
                    )}
                </ul>
            </nav>

            <div className={classes.userMenu}>
                <span className={classes.username}>
                    Üdv, <strong>{username}</strong>!
                </span>
                <button onClick={handleLogout} className={classes.logoutBtn}>
                    Kijelentkezés
                </button>
            </div>
        </header>
    );
};

export default MainNavigation;
