import "../App.css";
import '../styles/playersBtnQA.css';
import React, { useState, useEffect, useRef } from "react";
import { FaCheck } from 'react-icons/fa6';
import correctSound from '../audio/correct.mp3';
import incorrectSound from '../audio/incorrect.mp3';

const audioCache = new Map();

const getAudio = (source) => {
    if (!audioCache.has(source)) {
        const audio = new Audio(source);
        audio.preload = "auto";
        audio.load();
        audioCache.set(source, audio);
    }

    return audioCache.get(source);
};

export default function PlayersBtnAnswer({ players, questionValue, updatePlayerScore, whichPage, clickedButtons, setClickedButtons }) {
    const [animations, setAnimations] = useState([]);
    const buttonContainerRef = useRef(null);
    const correctAudioRef = useRef(null);
    const incorrectAudioRef = useRef(null);
    const animationTimersRef = useRef(new Map());
    const nextAnimationIdRef = useRef(0);

    useEffect(() => {
        const animationTimers = animationTimersRef.current;
        correctAudioRef.current = getAudio(correctSound);
        incorrectAudioRef.current = getAudio(incorrectSound);

        return () => {
            animationTimers.forEach((timer) => window.clearTimeout(timer));
            animationTimers.clear();
        };
    }, []);

    useEffect(() => {
        const handleShortcut = (event) => {
            if (event.ctrlKey || event.metaKey || event.altKey) return;
            if (!(event.target instanceof HTMLElement)) return;
            if (
                event.target.isContentEditable ||
                event.target.closest("input, textarea, select, [contenteditable], [role='textbox']")
            ) return;

            const match = event.code.match(/^(?:Digit|Numpad)([1-9])$/);
            if (!match) return;

            const playerIndex = Number(match[1]) - 1;
            if (playerIndex >= players.length) return;

            const action = event.shiftKey ? "not-approved" : "approved";
            const button = buttonContainerRef.current?.querySelector(
                `[data-shortcut-player="${playerIndex + 1}"][data-shortcut-action="${action}"]`
            );
            if (button instanceof HTMLButtonElement) {
                event.preventDefault();
                button.click();
            }
        };

        window.addEventListener("keydown", handleShortcut);
        return () => window.removeEventListener("keydown", handleShortcut);
    }, [players.length]);

    // When player click on button to give or take points from player
    const handleButtonClick = (playerName, value, isCorrect, buttonContent, e) => {
        const previousState = clickedButtons[playerName] || { correct: false, incorrect: false };
        const wasCorrect = previousState.correct;
        const wasIncorrect = previousState.incorrect;

        if (isCorrect) {
            if (!wasCorrect && correctAudioRef.current) {
                correctAudioRef.current.currentTime = 0;
                correctAudioRef.current.play().catch((err) => console.warn("Audio play failed:", err));
            }
            updatePlayerScore(playerName, wasCorrect ? -value : value, true);
        } else {
            if (!wasIncorrect && incorrectAudioRef.current) {
                incorrectAudioRef.current.currentTime = 0;
                incorrectAudioRef.current.play().catch((err) => console.warn("Audio play failed:", err));
            }
            updatePlayerScore(playerName, wasIncorrect ? value : -value, false);
        }

        setClickedButtons((prev) => {
            const currentState = prev[playerName] || previousState;
            return {
                ...prev,
                [playerName]: {
                    correct: isCorrect ? !currentState.correct : currentState.correct,
                    incorrect: !isCorrect ? !currentState.incorrect : currentState.incorrect,
                },
            };
        });

        const buttonRect = e.currentTarget.getBoundingClientRect();

        const newAnimation = {
            id: nextAnimationIdRef.current++,
            content: buttonContent,
            playerName,
            left: buttonRect.left + buttonRect.width / 2,
            top: buttonRect.top + buttonRect.height / 2,
            animationClass: isCorrect ? "correct-animation" : "incorrect-animation",
        };

        setAnimations((prev) => [...prev, newAnimation]);

        const timer = window.setTimeout(() => {
            animationTimersRef.current.delete(newAnimation.id);
            setAnimations((prev) => prev.filter((anim) => anim.id !== newAnimation.id));
        }, 1000);
        animationTimersRef.current.set(newAnimation.id, timer);
    };

    return (
        <div className="player-answer" ref={buttonContainerRef}>
            {/* <div className="player-answer" style={gridStyle}> */}
            {players.map((player, index) => (
                <div className="player" key={player.name}>
                    <div className="btn-container">
                        <button
                            id={`btn-correct-${player.name}`}
                            type="button"
                            aria-label="Approved"
                            data-shortcut-player={index < 9 ? index + 1 : undefined}
                            data-shortcut-action="approved"
                            className={`btn-answer btn-correct ${clickedButtons[player.name]?.correct ? "disabled-green" : ""
                                }`}
                            onClick={(e) => handleButtonClick(player.name, questionValue, true, <FaCheck />, e)}
                        // disabled={clickedButtons[player.name]?.correct || clickedButtons[player.name]?.incorrect}
                        >
                            <FaCheck className="check-icon" />
                        </button>
                        <span className="btn-divider"></span>
                        <button
                            id={`btn-incorrect-${player.name}`}
                            type="button"
                            aria-label="Not approved"
                            data-shortcut-player={index < 9 ? index + 1 : undefined}
                            data-shortcut-action="not-approved"
                            className={`btn-answer btn-incorrect ${clickedButtons[player.name]?.incorrect ? "disabled-red" : ""
                                }`}
                            onClick={(e) => handleButtonClick(player.name, questionValue, false, "x", e)}
                        // disabled={clickedButtons[player.name]?.correct || clickedButtons[player.name]?.incorrect}
                        >
                            <span className="">X</span>
                        </button>


                    </div>
                    {/* <h4 className="player-name" title={`Genväg: ${index + 1}`}>{player.name}</h4> */}
                    <h4 className="player-name">{player.name}</h4>
                </div>
            ))}

            {/* Animation copy */}
            {animations.map((animation) => (
                <div
                    key={animation.id}
                    className={`floating-animation ${animation.animationClass}`}
                    style={{
                        left: `${animation.left}px`,
                        top: `${animation.top}px`,
                    }}
                >
                    {animation.content}
                </div>
            ))}
        </div>
    );
}
