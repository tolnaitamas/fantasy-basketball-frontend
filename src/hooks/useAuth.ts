import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { useMutation } from '@tanstack/react-query';

import { authService } from '../services/authService';
import { loginSuccess } from '../redux/authSlice';
import { setLeagueInfo } from '../redux/leagueSlice';
import { setTeamInfo } from '../redux/teamSlice';

import type { LoginCredentials } from '../types/LoginCredentials';
import type { RegisterCreateCredentials } from '../types/RegisterCreateCredentials';
import type { RegisterJoinCredentials } from '../types/RegisterJoinCredentials';
import type { ViewMode } from '../components/login-page/AuthTabs';

export const useAuth = () => {
    const [view, setView] = useState<ViewMode>('login');

    const [errorMessage, setErrorMessage] = useState<string | null>(null);
    const [successMessage, setSuccessMessage] = useState<string | null>(null);

    const [formData, setFormData] = useState({
        username: '',
        password: '',
        teamName: '',
        inviteCode: '',
        leagueName: '',
        maxTeams: 6,
        scoringType: 'h2h_points',
        draftType: 'snake',
    });

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const loginMutation = useMutation({
        mutationFn: (credentials: LoginCredentials) => authService.login(credentials),
        onSuccess: (data) => {
            dispatch(
                loginSuccess({
                    isAuthenticated: true,
                    token: data.token,
                    userId: data.id,
                    username: data.username,
                    role: data.role,
                })
            );
            dispatch(
                setTeamInfo({ teamId: data.teamId, teamName: data.teamName, budget: data.budget })
            );
            dispatch(
                setLeagueInfo({
                    leagueId: data.leagueId,
                    leagueName: data.leagueName,
                    inviteCode: data.inviteCode,
                    scoringType: data.scoringType,
                    draftType: data.draftType,
                    creatorId: data.creatorId,
                })
            );
            if (data.role === 'admin') navigate('/users');
            else navigate('/main-page');
        },
        onError: () => setErrorMessage('Hibás felhasználónév vagy jelszó!'),
    });

    const joinMutation = useMutation({
        mutationFn: (data: RegisterJoinCredentials) => authService.registerWithLeague(data),
        onSuccess: () => {
            setSuccessMessage('Sikeres regisztráció! Most már bejelentkezhetsz.');
            setErrorMessage(null);
            setView('login');
        },
        onError: () =>
            setErrorMessage(
                'Hiba a regisztráció során. Lehet, hogy a meghívókód hibás, vagy a csapatnév már foglalt!'
            ),
    });

    const createMutation = useMutation({
        mutationFn: (data: RegisterCreateCredentials) => authService.registerAndCreateLeague(data),
        onSuccess: () => {
            setSuccessMessage('Liga sikeresen létrehozva! Most már bejelentkezhetsz.');
            setErrorMessage(null);
            setView('login');
        },
        onError: () =>
            setErrorMessage('Hiba a liga létrehozásakor. Próbálj másik nevet vagy kódot!'),
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setErrorMessage(null);
        setSuccessMessage(null);

        if (view === 'login') {
            loginMutation.mutate({ username: formData.username, password: formData.password });
        } else if (view === 'join') {
            joinMutation.mutate({
                username: formData.username,
                password: formData.password,
                teamName: formData.teamName,
                inviteCode: formData.inviteCode,
            });
        } else if (view === 'create') {
            createMutation.mutate({
                username: formData.username,
                password: formData.password,
                teamName: formData.teamName,
                leagueName: formData.leagueName,
                inviteCode: formData.inviteCode,
                maxTeams: Number(formData.maxTeams),
                scoringType: formData.scoringType,
                draftType: formData.draftType,
            });
        }
    };

    const isPending = loginMutation.isPending || joinMutation.isPending || createMutation.isPending;

    return {
        view,
        setView,
        errorMessage,
        successMessage,
        formData,
        handleChange,
        handleSubmit,
        isPending,
    };
};
