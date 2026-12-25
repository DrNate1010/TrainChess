import { ArrowUp, Search } from 'lucide-react';

function GamesAnalyzedCard() {
    return (
        <div className="gamesAnalyzedCard">
            <div className="headerContainer">
                <span className="row1Icon"><Search size={40} /> </span>
                <span className="row1Title">Games Analyzed </span>
            </div>
            <span className="row1Stat">XX</span>
            <div className="improvementInfoContainer">
                <span className="row1ImprovementStat"><ArrowUp /> +XX</span>
                <span className="row1ImprovementText">vs. last month </span>
            </div>
            <div className="accuracyGraph"></div>
        </div>
    );
}

export default GamesAnalyzedCard;