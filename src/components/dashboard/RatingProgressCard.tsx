"use client";

import { useState } from "react";
import { ChartLine, TrendingUp, TrendingDown } from 'lucide-react';

import RatingChart, { RatingPoint } from "@/components/charts/WinRateChart";

type TimeControl = "bullet" | "blitz" | "rapid";
type RatingHistory = Record<TimeControl, RatingPoint[]>;

const timeControls: Record<TimeControl, string> = {
    bullet: "Bullet",
    blitz: "Blitz",
    rapid: "Rapid",
};

// Temporary fake data for the last 30 days, oldest first
const sampleHistory: RatingHistory = {
    bullet: [
        { date: "Nov 25", rating: 1441 },
        { date: "Dec 2", rating: 1428 },
        { date: "Dec 9", rating: 1402 },
        { date: "Dec 16", rating: 1398 },
        { date: "Dec 24", rating: 1420 },
    ],
    blitz: [
        { date: "Nov 25", rating: 1450 },
        { date: "Dec 2", rating: 1488 },
        { date: "Dec 9", rating: 1469 },
        { date: "Dec 16", rating: 1502 },
        { date: "Dec 24", rating: 1475 },
    ],
    rapid: [
        { date: "Nov 25", rating: 1445 },
        { date: "Dec 2", rating: 1452 },
        { date: "Dec 9", rating: 1439 },
        { date: "Dec 16", rating: 1461 },
        { date: "Dec 24", rating: 1482 },
    ],
};

function RatingProgressCard({ history = sampleHistory }: { history?: RatingHistory }) {
    const [timeControl, setTimeControl] = useState<TimeControl>("rapid");

    const points = history[timeControl];
    const first = points[0]?.rating;
    const current = points[points.length - 1]?.rating;
    const change = points.length > 0 ? current - first : 0;

    const isUp = change >= 0;
    const TrendIcon = isUp ? TrendingUp : TrendingDown;

    return (
        <div className="ratingProgressCard">
            <div className="ratingHeader">
                <span className="ratingIcon"><ChartLine size={20} /></span>
                <span className="ratingTitle">Rating Progress</span>
                <select
                    className="timeControlOption"
                    aria-label="Time control"
                    value={timeControl}
                    onChange={(e) => setTimeControl(e.target.value as TimeControl)}
                >
                    {Object.entries(timeControls).map(([value, label]) => (
                        <option key={value} value={value}>{label}</option>
                    ))}
                </select>
            </div>

            <div className="ratingChart">
                <RatingChart points={points} />
            </div>

            <div className="ratingFooter">
                <div>
                    <span className="ratingLabel">Current rating</span>
                    <span className="ratingNum">{current ?? "—"}</span>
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