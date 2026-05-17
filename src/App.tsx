import { Navigate, RouterProvider, createBrowserRouter } from 'react-router-dom';
import RootLayout from './layout/RootLayout';
import ProtectedRoute from './components/ProtectedRoute';

import MainPage from './pages/user/MainPage';
import MyTeamPage from './pages/user/MyTeamPage';
import TablePage from './pages/user/TablePage';
import MatchesPage from './pages/user/MatchupsPage';
import NbaPlayersPage from './pages/user/NbaPlayersPage';
import ProfilePage from './pages/user/ProfilePage';
import DraftPage from './pages/user/DraftPage';
import UsersPage from './pages/admin/UsersPage';
import TeamsPage from './pages/admin/TeamsPage';
import PlayersPage from './pages/admin/PlayersPage';
import LeaguesPage from './pages/admin/LeaguesPage';
import PlayersStatPage from './pages/admin/PlayersStatPage';
import LoginPage from './pages/LoginPage';
import ErrorPage from './pages/ErrorPage';

const router = createBrowserRouter([
    {
        path: '/',
        element: <Navigate to="/login" replace />,
    },
    {
        path: '/login',
        element: <LoginPage />,
    },
    {
        path: '/',
        element: <RootLayout />,
        errorElement: <ErrorPage />,
        children: [
            {
                element: <ProtectedRoute allowedRole="user" />,
                children: [
                    { path: 'main-page', element: <MainPage /> },
                    { path: 'my-team', element: <MyTeamPage /> },
                    { path: 'table', element: <TablePage /> },
                    { path: 'matches', element: <MatchesPage /> },
                    { path: 'nba-players', element: <NbaPlayersPage /> },
                    { path: 'profile', element: <ProfilePage /> },
                    { path: 'draft', element: <DraftPage /> },
                ],
            },

            {
                element: <ProtectedRoute allowedRole="admin" />,
                children: [
                    { path: 'users', element: <UsersPage /> },
                    { path: 'teams', element: <TeamsPage /> },
                    { path: 'players', element: <PlayersPage /> },
                    { path: 'playerstats', element: <PlayersStatPage /> },
                    { path: 'leagues', element: <LeaguesPage /> },
                ],
            },
        ],
    },
    {
        path: '*',
        element: <ErrorPage />,
    },
]);

const App = () => {
    return <RouterProvider router={router} />;
};

export default App;
