import "../App.css";
import '../styles/gameboard.css';
import { useState, useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";

import swooshSound from '../audio/category-intro1.mp3';

let cachedCategoryAudio = null;

export default function Gameboard({ selectedCells, setSelectedCells, handleQuestionSelection, goToScoreboard, theme, hasAnimated, setHasAnimated, setAllCellsPlayed, setClickedButtons, categoryAudioUnlocked, animateEntry }) {
    const [data, setData] = useState([]);
    const shouldReduceMotion = useReducedMotion();
    const categoryAudioRef = useRef(null);
    const hasAnimatedRef = useRef(hasAnimated);
    const AUDIO_INITIAL_DELAY = 400; // in milliseconds, adjust as needed
    const AUDIO_CATEGORY_DELAY = 400; // 400ms between each category
    const ANIMATION_INITIAL_DELAY = 0.4; // in seconds (e.g., 0.8s)
    const ANIMATION_CATEGORY_DELAY = 0.4; // stagger between categories

    useEffect(() => {
        hasAnimatedRef.current = hasAnimated;
    }, [hasAnimated]);

    // Load data based on theme
    useEffect(() => {
        import(`../data/${theme}.js`)
            .then((module) => setData(module.default))
            .catch((err) => console.error("Failed to load theme data:", err));
    }, [theme]);

    // Control for animation so it doesnt run again
    useEffect(() => {
        setClickedButtons([]);

        if (selectedCells.length === 25) setAllCellsPlayed(true);
    }, [selectedCells.length, setAllCellsPlayed, setClickedButtons]);



    // Set witch question was clicked
    const handleQuestionClick = (categoryIndex, level) => {
        const category = data[categoryIndex];
        const question = category.questions.find(q => q.level === level);

        // Saves clicked cell
        const cellKey = `${categoryIndex}-${level}`;
        if (!selectedCells.includes(cellKey)) {
            setSelectedCells(prevSelectedCells => [...prevSelectedCells, cellKey]);
        }
        handleQuestionSelection(category, question);
    };

    useEffect(() => {
        if (!cachedCategoryAudio) {
            cachedCategoryAudio = new Audio(swooshSound);
            cachedCategoryAudio.preload = "auto";
            cachedCategoryAudio.load();
        }
        categoryAudioRef.current = cachedCategoryAudio;
    }, []);

    // Sound effect
    useEffect(() => {
        if (data.length === 0 || hasAnimatedRef.current || !categoryAudioUnlocked) return;

        const timers = [];
        const activeAudio = new Set();
        data.forEach((_, index) => {
            timers.push(setTimeout(() => {
                if (categoryAudioRef.current) {
                    const clone = categoryAudioRef.current.cloneNode();
                    clone.currentTime = 0;
                    activeAudio.add(clone);
                    clone.addEventListener("ended", () => activeAudio.delete(clone), { once: true });
                    clone.play().catch((err) => {
                        activeAudio.delete(clone);
                        console.warn("Audio play failed:", err);
                    });
                }
            }, AUDIO_INITIAL_DELAY + index * AUDIO_CATEGORY_DELAY));
        });

        const totalDelay = AUDIO_INITIAL_DELAY + (data.length - 1) * AUDIO_CATEGORY_DELAY + 100; // extra 100ms buffer
        timers.push(setTimeout(() => {
            setHasAnimated(true);
        }, totalDelay));

        return () => {
            timers.forEach((timer) => window.clearTimeout(timer));
            activeAudio.forEach((audio) => {
                audio.pause();
                audio.currentTime = 0;
            });
            activeAudio.clear();
        };

    }, [data, categoryAudioUnlocked, setHasAnimated]);

    useEffect(() => {
        const handleKeyPress = (e) => {
            if (e.key === "s" || e.key === "S") {
                goToScoreboard();
            }
        };

        window.addEventListener("keydown", handleKeyPress);
        return () => {
            window.removeEventListener("keydown", handleKeyPress);
        };
    }, [goToScoreboard]);

    const numRows = data[0]?.questions.length || 0;
    const totalQuestions = data.reduce((total, category) => total + category.questions.length, 0);
    const progressPercent = totalQuestions > 0
        ? Math.min((selectedCells.length / totalQuestions) * 100, 100)
        : 0;
    const atHalfwayPoint = totalQuestions > 0 && selectedCells.length === Math.ceil(totalQuestions / 2);
    const boardRef = useRef(null);
    const [activeCellKey, setActiveCellKey] = useState(null);
    const availableCells = data.flatMap((category, columnIndex) =>
        category.questions
            .map((question, rowIndex) => ({
                key: `${columnIndex}-${question.level}`,
                rowIndex,
                columnIndex,
            }))
            .filter((cell) => !selectedCells.includes(cell.key))
    );
    const activeAvailableCellKey = availableCells.some((cell) => cell.key === activeCellKey)
        ? activeCellKey
        : availableCells[0]?.key;

    useEffect(() => {
        const handleInitialArrowKey = (event) => {
            if (!event.key.startsWith("Arrow") || !(event.target instanceof HTMLElement)) return;
            if (event.target.closest(".cell, input, textarea, select, button, a, [contenteditable='true']")) return;

            const firstAvailableCell = boardRef.current?.querySelector('.cell[tabindex="0"]');
            if (!firstAvailableCell) return;

            event.preventDefault();
            firstAvailableCell.focus();
        };

        window.addEventListener("keydown", handleInitialArrowKey);
        return () => window.removeEventListener("keydown", handleInitialArrowKey);
    }, []);

    const focusAdjacentCell = (event, rowIndex, columnIndex) => {
        const rowStep = event.key === "ArrowUp" ? -1 : event.key === "ArrowDown" ? 1 : 0;
        const columnStep = event.key === "ArrowLeft" ? -1 : event.key === "ArrowRight" ? 1 : 0;
        if (rowStep === 0 && columnStep === 0) return;

        event.preventDefault();
        let nextRow = rowIndex + rowStep;
        let nextColumn = columnIndex + columnStep;

        while (
            nextRow >= 0 &&
            nextRow < numRows &&
            nextColumn >= 0 &&
            nextColumn < data.length
        ) {
            const nextCell = boardRef.current?.querySelector(
                `[data-row-index="${nextRow}"][data-column-index="${nextColumn}"]`
            );
            if (nextCell && nextCell.getAttribute("aria-disabled") !== "true") {
                nextCell.focus();
                return;
            }

            nextRow += rowStep;
            nextColumn += columnStep;
        }
    };

    return (
        <div className={`background-game gameboard-page${animateEntry ? " animate-entry" : ""}`}>
            <h1 className="sub-title title-position">{data[0]?.label}</h1>
            <div ref={boardRef} className="board border-shine">
                <table>
                    <thead>
                        <tr>
                            {/* Category names as heading in table */}
                            {data.map((category, categoryIndex) => (
                                <th key={categoryIndex} className={`category ${hasAnimated ? '' : 'animate'}`}>
                                    <span style={{ animationDelay: `${ANIMATION_INITIAL_DELAY + categoryIndex * ANIMATION_CATEGORY_DELAY}s` }}>
                                        {category.category}
                                    </span>
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {/* For each row (level), create a tr with 5 td */}
                        {Array.from({ length: numRows }).map((_, rowIndex) => (
                            <tr key={rowIndex}>
                                {/* For each category, create a cell (td) */}
                                {data.map((category, colIndex) => {
                                    const question = category.questions[rowIndex]; // Get right question for the level
                                    if (!question) return <td key={`${rowIndex}-${colIndex}`} />; // Leave the cell empty if there's no question 

                                    const cellKey = `${colIndex}-${question.level}`;
                                    const isSelected = selectedCells.includes(cellKey);
                                    const questionLayoutId = `question-${category.category}-${question.level}`;

                                    return (
                                        <motion.td
                                            key={cellKey}
                                            layoutId={shouldReduceMotion ? undefined : questionLayoutId}
                                            transition={{ layout: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } }}
                                            className={`cell ${isSelected ? 'selected' : ''} ${hasAnimated ? '' : 'animate'}`}
                                            tabIndex={!isSelected && cellKey === activeAvailableCellKey ? 0 : -1}
                                            onClick={!isSelected ? () => handleQuestionClick(colIndex, question.level) : undefined}
                                            onKeyDown={(e) => {
                                                if (e.key.startsWith("Arrow")) {
                                                    focusAdjacentCell(e, rowIndex, colIndex);
                                                } else if (e.code === "Space") {
                                                    e.preventDefault();
                                                    if (!isSelected) {
                                                        e.stopPropagation();
                                                        handleQuestionClick(colIndex, question.level);
                                                    }
                                                }
                                            }}
                                            onFocus={() => setActiveCellKey(cellKey)}
                                            role="button"
                                            aria-disabled={isSelected}
                                            data-row-index={rowIndex}
                                            data-column-index={colIndex}
                                        >
                                            <span style={{ animationDelay: `${ANIMATION_INITIAL_DELAY + colIndex * ANIMATION_CATEGORY_DELAY}s` }}>
                                                {question.level}
                                            </span>
                                        </motion.td>
                                    );
                                })}
                            </tr>
                        ))}
                    </tbody>
                </table>

            </div>
            <div className="scoreboard-row">
                <button id='scoreboard-btn' className="btn" onClick={goToScoreboard}>Scoreboard</button>
                {totalQuestions > 0 && (
                    <div
                        className={`game-progress${atHalfwayPoint ? " is-halfway" : ""}`}
                        role="progressbar"
                        aria-label="Valda frågor"
                        aria-valuemin={0}
                        aria-valuemax={totalQuestions}
                        aria-valuenow={selectedCells.length}
                    >
                        <span className="game-progress-count">
                            <span className="game-progress-selected">{selectedCells.length}</span>
                            <span className="game-progress-separator">/</span>
                            <span className="game-progress-total">{totalQuestions}</span>
                        </span>
                        {atHalfwayPoint && <span className="game-progress-label">HALVTID</span>}
                        <span className="game-progress-track" aria-hidden="true">
                            <span className="game-progress-fill" style={{ width: `${progressPercent}%` }} />
                        </span>
                    </div>
                )}
            </div>
        </div>
    )
}