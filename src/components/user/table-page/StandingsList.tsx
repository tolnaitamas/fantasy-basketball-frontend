import React from 'react';
import styles from './StandingsList.module.css';
import TeamStandingCard from './TeamStandingCard';

interface StandingsListProps {
    standings: any[];
    scoringType: string | null;
}

const StandingsList: React.FC<StandingsListProps> = ({ standings, scoringType }) => {
    return (
        <div className={styles.standingsList}>
            {standings.map((team, index) => (
                <TeamStandingCard
                    key={team.teamId}
                    team={team}
                    index={index}
                    scoringType={scoringType}
                />
            ))}
        </div>
    );
};

export default StandingsList;
