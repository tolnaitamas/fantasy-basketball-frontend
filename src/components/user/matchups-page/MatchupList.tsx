import React from 'react';
import styles from './MatchupList.module.css';
import MatchupCard from './MatchupCard';

interface MatchupListProps {
    matchups: any[];
}

const MatchupList: React.FC<MatchupListProps> = ({ matchups }) => {
    if (matchups.length === 0) {
        return <p className={styles.noMatches}>Nincsenek meccsek erre a hétre.</p>;
    }

    return (
        <div className={styles.matchupList}>
            {matchups.length !== 0 &&
                matchups.map((match) => <MatchupCard key={match.matchupId} match={match} />)}
        </div>
    );
};

export default MatchupList;
