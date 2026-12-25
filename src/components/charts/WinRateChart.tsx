"use client";

import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend
} from "chart.js";

import { Line } from "react-chartjs-2";

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend
);

const data = {
    labels: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    datasets: [
        {
            label: "Win Rate",
            data: [55, 62, 48, 75, 80],
            borderColor: "#38BDF8",
            tension: 0.4
        }
    ]
}

const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
        legend: {
            display: false
        }
    },
    scales: {
        y: {
            min: 0,
            max: 100,
            ticks: {
                callback: (value: string | number) => `${value}%`
            }
        }
    }
};

export default function WinRateChart() {                    {/**Example stuff rn */}
    return (
        <div style={{ width: "100%", height: "250px" }}>
            <Line data={data} options={options} />
        </div>
    );
}