import { ArrowUp, Trophy } from 'lucide-react';

function WinRateCard() {
    return (
        <div className="winrateCard">
            <div className="headerContainer">
                <span className="row1Icon"><Trophy size={40} /> </span>
                <span className="row1Title">Win Rate</span>
            </div>
            <span className="row1Stat">XX.X%</span>
            <div className="improvementInfoContainer">
                <span className="row1ImprovementStat"><ArrowUp /> +XX.X%</span>
                <span className="row1ImprovementText">vs. last month  </span>
            </div>
            <div className="winrateGraph"></div>
        </div>
    );
}

export default WinRateCard;