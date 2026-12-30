import "../App.css";
import '../styles/showQA.css';
import PlayersBtnQA from "./PlayersBtnQA";
import { useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { FaArrowRightLong } from "react-icons/fa6";

export default function ShowQuestion({ question, goToAnswer, players, updatePlayerScore, clickedButtons, setClickedButtons }) {
    const shouldReduceMotion = useReducedMotion();

    useEffect(() => {
        if (!question.image) return;

        const preloadedImage = new Image();
        preloadedImage.decoding = 'async';
        preloadedImage.src = question.image;
    }, [question.image]);

    useEffect(() => {
        const handleKeyPress = (e) => {
            if (e.key === " ") {
                goToAnswer();
            }
        };

        window.addEventListener("keydown", handleKeyPress);
        return () => {
            window.removeEventListener("keydown", handleKeyPress);
        };
    }, [goToAnswer]);

    return (
        <div className="background-game qa-page">
            <h1 id="sub-title" className="title-position">{question.category} - {question.value}p</h1>
            <motion.div
                layoutId={shouldReduceMotion ? undefined : `question-${question.category}-${question.value}`}
                transition={{ layout: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } }}
                className="question-content border-shine "
            >
                <h3 className="fade-in-QA" dangerouslySetInnerHTML={{ __html: question.question }} />
            </motion.div>
            <div className="answer-nextbtn-container">
                <PlayersBtnQA
                    players={players}
                    questionValue={question.value}
                    updatePlayerScore={updatePlayerScore}
                    whichPage={"question"}
                    clickedButtons={clickedButtons}
                    setClickedButtons={setClickedButtons}
                />
                <button className="btn btn-arrow btn-nav btn-question" onClick={goToAnswer}><FaArrowRightLong /></button>
            </div>
        </div>
    )

}