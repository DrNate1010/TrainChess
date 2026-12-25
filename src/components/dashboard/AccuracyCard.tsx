import { ArrowUp, Target } from 'lucide-react';

function AccuracyCard() {
    return (
        <div className="accuracyCard">
            <div className="headerContainer">
                <span className="row1Icon"><Target size={40} /> </span>
                <span className="row1Title">Accuracy </span>
            </div>
            <span className="row1Stat">XX.X%</span>
            <div className="improvementInfoContainer">
                <span className="row1ImprovementStat"><ArrowUp /> +XX.X%</span>
                <span className="row1ImprovementText">vs. last month </span>
            </div>
            <div className="accuracyGraph"></div>
        </div>
    );
}

export default AccuracyCard;