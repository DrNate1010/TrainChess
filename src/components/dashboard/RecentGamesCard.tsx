import { History, Zap, Timer, Flame, Plus, Minus, Equal } from 'lucide-react';
 
type Player = { name: string; rating: number };
 
type Game = {
    id: number;
    timeControl: "bullet" | "blitz" | "rapid";
    white: Player;
    black: Player;
    youPlayed: "white" | "black";
    result: "win" | "loss" | "draw";
    accuracy: number;
    moves: number;
    date: string;
};
 
// Temporary fake games, swap for real data later
const sampleGames: Game[] = [
    { id: 1, timeControl: "rapid", white: { name: "You", rating: 1482 }, black: { name: "PawnStorm88", rating: 1467 }, youPlayed: "white", result: "win", accuracy: 87.4, moves: 34, date: "Dec 24" },
    { id: 2, timeControl: "blitz", white: { name: "KnightOwl_22", rating: 1510 }, black: { name: "You", rating: 1475 }, youPlayed: "black", result: "loss", accuracy: 71.2, moves: 42, date: "Dec 23" },
    { id: 3, timeControl: "rapid", white: { name: "You", rating: 1474 }, black: { name: "BishopBandit", rating: 1491 }, youPlayed: "white", result: "draw", accuracy: 82.9, moves: 57, date: "Dec 22" },
    { id: 4, timeControl: "bullet", white: { name: "RookieRook", rating: 1398 }, black: { name: "You", rating: 1420 }, youPlayed: "black", result: "win", accuracy: 76.5, moves: 29, date: "Dec 21" },
    { id: 5, timeControl: "rapid", white: { name: "You", rating: 1461 }, black: { name: "EnPassantEli", rating: 1455 }, youPlayed: "white", result: "win", accuracy: 91.0, moves: 26, date: "Dec 20" },
];
 
const timeIcons = { bullet: Flame, blitz: Zap, rapid: Timer };
const resultIcons = { win: Plus, loss: Minus, draw: Equal };
 
// Score shown next to each color: 1, 0, or ½
function score(game: Game, color: "white" | "black") {
    if (game.result === "draw") return "½";
    const isYou = game.youPlayed === color;
    return isYou === (game.result === "win") ? "1" : "0";
}
 
function RecentGamesCard({ games = sampleGames }: { games?: Game[] }) {
    return (
        <div className="recentGamesCard">
            <div className="headerContainer">
                <span className="row1Icon"><History size={20} /></span>
                <span className="row1Title">Recent Games</span>
            </div>
 
            <table className="gamesTable">
                <thead>
                    <tr>
                        <th></th>
                        <th>Players</th>
                        <th>Result</th>
                        <th>Accuracy</th>
                        <th>Moves</th>
                        <th>Date</th>
                    </tr>
                </thead>
                <tbody>
                    {games.map((game) => {
                        const TimeIcon = timeIcons[game.timeControl];
                        const ResultIcon = resultIcons[game.result];
 
                        return (
                            <tr key={game.id}>
                                <td>
                                    <TimeIcon size={20} className={`timeIcon ${game.timeControl}`} aria-label={game.timeControl} />
                                </td>
                                <td className="playersCell">
                                    {(["white", "black"] as const).map((color) => (
                                        <div key={color} className="playerRow">
                                            <span className={`colorSquare ${color}`} />
                                            <span className="playerName">{game[color].name}</span>
                                            <span className="playerRating">({game[color].rating})</span>
                                        </div>
                                    ))}
                                </td>
                                <td>
                                    <div className="resultCell">
                                        <div className="scores">
                                            <span>{score(game, "white")}</span>
                                            <span>{score(game, "black")}</span>
                                        </div>
                                        <span className={`resultBadge ${game.result}`} aria-label={game.result}>
                                            <ResultIcon size={12} strokeWidth={4} />
                                        </span>
                                    </div>
                                </td>
                                <td>{game.accuracy.toFixed(1)}</td>
                                <td>{game.moves}</td>
                                <td>{game.date}</td>
                            </tr>
                        );
                    })}
                </tbody>
            </table>
        </div>
    );
}
 
export default RecentGamesCard;