import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useMutation } from '@tanstack/react-query';
import type { RootState } from '../../redux/store';

import { loginSuccess } from '../../redux/authSlice';
import { setTeamInfo } from '../../redux/teamSlice';
import { setLeagueInfo } from '../../redux/leagueSlice';
import { profileService } from '../../services/profileService';

export const useProfile = () => {
    const dispatch = useDispatch();

    const { userId, username, role } = useSelector((state: RootState) => state.auth);
    const { teamId, teamName, budget } = useSelector((state: RootState) => state.team);
    const leagueState = useSelector((state: RootState) => state.league);

    const isLeagueCreator = leagueState.creatorId === userId;

    const [newUsername, setNewUsername] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [newTeamName, setNewTeamName] = useState(teamName || '');
    const [newLeagueName, setNewLeagueName] = useState(leagueState.leagueName || '');

    const [messages, setMessages] = useState<{ profile?: string; team?: string; league?: string }>(
        {}
    );

    const showMessage = (key: 'profile' | 'team' | 'league', text: string) => {
        setMessages((prev) => ({ ...prev, [key]: text }));

        setTimeout(() => {
            setMessages((prev) => ({ ...prev, [key]: undefined }));
        }, 4000);
    };

    const getErrorMessage = (error: any, fallbackMsg: string) => {
        return error.response?.data?.message || error.response?.data || fallbackMsg;
    };

    const profileMutation = useMutation({
        mutationFn: profileService.updateProfile,
        onSuccess: (data) => {
            dispatch(
                loginSuccess({
                    isAuthenticated: true,
                    token: data.token,
                    userId: userId as number,
                    username: newUsername || (username as string),
                    role: role as string,
                })
            );
            showMessage('profile', data.message || 'Sikeresen frissítve!');
            setNewPassword('');
        },
        onError: (error: any) => {
            showMessage('profile', getErrorMessage(error, 'Hiba a profil mentésekor!'));
        },
    });

    const teamMutation = useMutation({
        mutationFn: () =>
            profileService.updateTeamName(
                leagueState.leagueId as number,
                teamId as number,
                newTeamName
            ),
        onSuccess: (data: any) => {
            dispatch(setTeamInfo({ teamId: teamId, teamName: newTeamName, budget: budget }));
            showMessage('team', data?.message || 'Csapatnév sikeresen frissítve!');
        },
        onError: (error: any) => {
            showMessage('team', getErrorMessage(error, 'Hiba a csapatnév mentésekor!'));
        },
    });

    const leagueMutation = useMutation({
        mutationFn: () =>
            profileService.updateLeagueName(
                leagueState.leagueId as number,
                userId as number,
                newLeagueName
            ),
        onSuccess: (data: any) => {
            dispatch(setLeagueInfo({ ...leagueState, leagueName: newLeagueName }));
            showMessage('league', data?.message || 'Liganév sikeresen frissítve!');
        },
        onError: (error: any) => {
            showMessage('league', getErrorMessage(error, 'Hiba a liganév mentésekor!'));
        },
    });

    const handleProfileSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        const data: any = {};
        if (newUsername.trim()) data.newUsername = newUsername;
        if (newPassword.trim()) data.newPassword = newPassword;
        if (Object.keys(data).length > 0) profileMutation.mutate(data);
    };

    const handleTeamSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (newTeamName.trim() && leagueState.leagueId && teamId) teamMutation.mutate();
    };

    const handleLeagueSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (newLeagueName.trim() && leagueState.leagueId && userId) leagueMutation.mutate();
    };

    return {
        username,
        leagueState,
        isLeagueCreator,
        newUsername,
        setNewUsername,
        newPassword,
        setNewPassword,
        newTeamName,
        setNewTeamName,
        newLeagueName,
        setNewLeagueName,
        messages,
        profileMutation,
        teamMutation,
        leagueMutation,
        handleProfileSubmit,
        handleTeamSubmit,
        handleLeagueSubmit,
    };
};
