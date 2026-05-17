import styles from './ProfilePage.module.css';

import { useProfile } from '../../hooks/user/useProfile';
import ProfileHeader from '../../components/user/profile-page/ProfileHeader';
import AccountSettingsCard from '../../components/user/profile-page/AccountSettingsCard';
import TeamSettingsCard from '../../components/user/profile-page/TeamSettingsCard';
import LeagueSettingsCard from '../../components/user/profile-page/LeagueSettingsCard';

const ProfilePage = () => {
    const {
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
    } = useProfile();

    return (
        <div className={styles.container}>
            <ProfileHeader />

            <main className={styles.content}>
                <AccountSettingsCard
                    username={username}
                    newUsername={newUsername}
                    setNewUsername={setNewUsername}
                    newPassword={newPassword}
                    setNewPassword={setNewPassword}
                    message={messages.profile}
                    isPending={profileMutation.isPending}
                    onSubmit={handleProfileSubmit}
                />

                <TeamSettingsCard
                    newTeamName={newTeamName}
                    setNewTeamName={setNewTeamName}
                    message={messages.team}
                    isPending={teamMutation.isPending}
                    onSubmit={handleTeamSubmit}
                />

                {isLeagueCreator && (
                    <LeagueSettingsCard
                        inviteCode={leagueState.inviteCode || ''}
                        newLeagueName={newLeagueName}
                        setNewLeagueName={setNewLeagueName}
                        message={messages.league}
                        isPending={leagueMutation.isPending}
                        onSubmit={handleLeagueSubmit}
                    />
                )}
            </main>
        </div>
    );
};

export default ProfilePage;
