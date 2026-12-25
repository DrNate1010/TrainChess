"use client";

import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Tooltip
} from "chart.js";

import { Line } from "react-chartjs-2";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip);

export type RatingPoint = { date: string; rating: number };

const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: {
        y: { grace: "10%", ticks: { precision: 0 } }
    }
};

export default function RatingChart({ points }: { points: RatingPoint[] }) {
    const data = {
        labels: points.map((p) => p.date),
        datasets: [
            {
                label: "Rating",
                data: points.map((p) => p.rating),
                borderColor: "#3E96FA",
                backgroundColor: "#3E96FA",
                tension: 0.3
            }
        ]
    };

    return (
        <div style={{ width: "100%", height: "250px" }}>
            <Line data={data} options={options} />
        </div>
    );
}