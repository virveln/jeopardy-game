import "../App.css";
import '../styles/scoreboard.css';
import { useEffect, useRef, useState } from "react";
import { FaArrowLeftLong } from "react-icons/fa6";
import PlayerScore from "./PlayerScore";
import Confetti from "react-confetti";
import { useWindowSize } from 'react-use'
import successSound from '../audio/success.mp3';


export default function Scoreboard({
    players,
    backToGameboard,
    theme,
    allCellsPlayed,
    setHasAnimated,
    hasCelebratedCompletion,
    setHasCelebratedCompletion,
}) {
    const [data, setData] = useState([]);
    const [isConfettiActive, setIsConfettiActive] = useState(false);
    const [prefersReducedMotion, setPrefersReducedMotion] = useState(
        () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
    );
    const celebrationTriggeredRef = useRef(false);
    const { width, height } = useWindowSize()

    // Load data based on theme
    useEffect(() => {
        import(`../data/${theme}.js`)
            .then((module) => setData(module.default))
            .catch((err) => console.error("Failed to load theme data:", err));
    }, [theme]);

    useEffect(() => {
        const handleKeyPress = (e) => {
            if (e.key === "Escape") {
                backToGameboard();
            }
        };

        //Dont animate gameboard again
        setHasAnimated(true);

        window.addEventListener("keydown", handleKeyPress);
        return () => {
            window.removeEventListener("keydown", handleKeyPress);
        };
    }, [backToGameboard, setHasAnimated]);

    useEffect(() => {
        const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
        const updatePreference = () => setPrefersReducedMotion(mediaQuery.matches);

        if (mediaQuery.addEventListener) {
            mediaQuery.addEventListener('change', updatePreference);
            return () => mediaQuery.removeEventListener('change', updatePreference);
        }

        mediaQuery.addListener(updatePreference);
        return () => mediaQuery.removeListener(updatePreference);
    }, []);

    // Celebrate completion only once for the current app session.
    useEffect(() => {
        if (!allCellsPlayed || hasCelebratedCompletion || celebrationTriggeredRef.current) return;

        celebrationTriggeredRef.current = true;
        setHasCelebratedCompletion(true);
        if (!prefersReducedMotion) {
            setIsConfettiActive(true);
        }

        const audio = new Audio(successSound);
        audio.play().catch((err) => console.error("Audio play failed:", err));
    }, [
        allCellsPlayed,
        hasCelebratedCompletion,
        prefersReducedMotion,
        setHasCelebratedCompletion,
    ]);

    useEffect(() => {
        if (!isConfettiActive) return undefined;

        const timer = window.setTimeout(() => setIsConfettiActive(false), 5000);
        return () => window.clearTimeout(timer);
    }, [isConfettiActive]);

    return (
        <div className="background-scoreboard scoreboard">
            <h2 id="sub-title" className="scoreboard-subtitle title-position">Scoreboard - {data[0]?.label}</h2>
            <PlayerScore
                players={players}
            />
            <div>
                {isConfettiActive && !prefersReducedMotion && (
                    <Confetti width={width - 1} height={height - 1} recycle={false} />
                )}
            </div>
            <div className="btn-scoreboard-container btn-top">
                <button className="btn btn-arrow btn-nav btn-scoreboard" onClick={backToGameboard}>
                    <FaArrowLeftLong />
                </button>
            </div>
        </div>
    );
}