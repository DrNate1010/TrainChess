import { ChartLine, TrendingUp, TrendingDown } from 'lucide-react';
 
import WinRateChart from "@/components/charts/WinRateChart";
 
function RatingProgressCard({ rating = "XXXX", change = 0 }) {
    const isUp = change >= 0;
    const TrendIcon = isUp ? TrendingUp : TrendingDown;
 
    return (
        <div className="ratingProgressCard">
            <div className="ratingHeader">
                <span className="ratingIcon"><ChartLine size={20} /></span>
                <span className="ratingTitle">Rating Progress</span>
                <button type="button" className="timeControlOption">Rapid</button>
            </div>
 
            <div className="ratingChart">
                <WinRateChart />
            </div>
 
            <div className="ratingFooter">
                <div>
                    <span className="ratingLabel">Current rating</span>
                    <span className="ratingNum">{rating}</span>
                </div>
                <span className={`ratingProgress ${isUp ? "up" : "down"}`}>
                    <TrendIcon size={16} />
                    {isUp ? "+" : ""}{change} last 30 days
                </span>
            </div>
        </div>
    );
}
 
export default RatingProgressCard;