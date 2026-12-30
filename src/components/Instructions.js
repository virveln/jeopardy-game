import "../App.css";
import '../styles/instructions.css';
import React, { useEffect } from "react";
import { RxOpenInNewWindow } from "react-icons/rx";
import { FaArrowLeftLong, FaArrowRightLong, FaArrowDownLong, FaArrowUpLong } from "react-icons/fa6";
import exBoard from '../images/exBoard.png';
import exQ from '../images/exQ.png';
import exA from '../images/exA.png';

export default function Instructions({ backToStart }) {
    const allAnswersUrl = `${window.location.pathname}${window.location.search}#all-answers`;

    useEffect(() => {
        const handleKeyPress = (e) => {
            if (e.key === "Escape") {
                backToStart();
            }
        };

        window.addEventListener("keydown", handleKeyPress);
        return () => {
            window.removeEventListener("keydown", handleKeyPress);
        };
    }, [backToStart]);

    return (
        <div className="instruction-page background-game">
            <div className="instruction-content">
                <h2 className="title-position">Instructions</h2>
                <div className="instruction-overview">
                    <section className="border-shine instruction-background instruction-rules">
                        <h3>Hur man spelar</h3>
                        <p>
                            Spelledaren läser upp ledtrådar, och spelarna svarar i form av en fråga – till exempel
                            ”Vad är …?” eller ”Vem är …?”. Spelet fungerar bäst på dator och är inte anpassat för
                            mobil. <a className="all-answers-link" href={allAnswersUrl} target="_blank" rel="noopener noreferrer">Se alla svar<RxOpenInNewWindow aria-hidden="true" /></a>
                        </p>
                        <table className="instruction-table">
                        <tbody>
                            <tr>
                                <td className="left">Buzzer:</td>
                                <td>Använd gärna en buzzer för att avgöra vem som får svara först, till exempel <a className="all-answers-link" href="https://www.multibuzz.app/" target="_blank" rel="noopener noreferrer">multibuzz.app</a>.</td>
                            </tr>
                            <tr>
                                <td className="left">Spelare:</td>
                                <td>Lägg till minst två spelare eller lag och ge dem varsitt namn.</td>
                            </tr>
                            <tr>
                                <td className="left">Tema:</td>
                                <td>Varje tema innehåller fem kategorier med frågor.</td>
                            </tr>
                            <tr>
                                <td className="left">Fråga:</td>
                                <td>Välj en ruta på spelplanen. Rutorna är värda 100–500 poäng och blir svårare ju högre värdet är.</td>
                            </tr>
                            <tr>
                                <td className="left">Svara:</td>
                                <td>
                                    Spelarna får svara först när spelledaren har läst upp hela ledtråden. Den som buzzar
                                    ska svara, och svaret ska formuleras som en fråga. Spelledaren kan <a className="all-answers-link" href={allAnswersUrl} target="_blank" rel="noopener noreferrer">kontrollera rätt svar<RxOpenInNewWindow aria-hidden="true" /></a> på en separat skärm.
                                </td>
                            </tr>
                            <tr>
                                <td className="left">Poäng:</td>
                                <td>
                                    På frågesidan markerar spelledaren ett felaktigt svar med X. Spelaren får då
                                    minuspoäng motsvarande rutans värde, och nästa spelare får chansen att svara.
                                    När svaret visas ger ✓ pluspoäng för ett rätt svar.
                                </td>
                            </tr>
                            <tr>
                                <td className="left">Vinnare:</td>
                                <td>Spelaren eller laget med flest poäng när alla rutor är spelade vinner.</td>
                            </tr>
                        </tbody>
                        </table>
                    </section>
                    <section className="new-content border-shine instruction-background instruction-shortcuts">
                        <h3>Genvägar</h3>
                        <p className="shortcut-intro">
                            På fråge- och svarssidan fungerar sifferraden och det numeriska tangentbordet.
                            Spelarna räknas från vänster till höger.
                        </p>
                        <table className="control-table">
                        <tbody>
                            <tr className="table-margin">
                                <td className="left"><kbd>F11</kbd></td>
                                <td>Växlar webbläsaren till eller från helskärmsläge</td>
                            </tr>
                            <tr className="table-margin">
                                <td className="left"><kbd>Esc</kbd></td>
                                <td>Tillbaka till föregående</td>
                            </tr>
                            <tr>
                                <td className="left"><kbd>Ctrl</kbd>/<kbd>⌘</kbd> + <kbd><FaArrowLeftLong /></kbd> / <kbd><FaArrowRightLong /></kbd></td>
                                <td>Växlar mellan teman i spelinställningar</td>
                            </tr>
                            <tr>
                                <td className="left"><kbd>Ctrl</kbd>/<kbd>⌘</kbd> + <kbd>Mellanslag</kbd></td>
                                <td>Öppnar spelinställningarna från startsidan och startar spelet där</td>
                            </tr>
                            <tr>
                                <td className="left"><kbd>I</kbd></td>
                                <td>Öppnar instruktionerna från startsidan</td>
                            </tr>
                            <tr>
                                <td className="left"><kbd><FaArrowUpLong /></kbd> <kbd><FaArrowDownLong /></kbd> <kbd><FaArrowLeftLong /></kbd> <kbd><FaArrowRightLong /></kbd></td>
                                <td>Flyttar fokus mellan ospelade frågerutor på spelplanen</td>
                            </tr>
                            <tr>
                                <td className="left"><kbd>Mellanslag</kbd></td>
                                <td>Väljer en markerad ruta och går vidare mellan fråga, svar och spelplan.</td>
                            </tr>
                            <tr>
                                <td className="left shortcut-keys"><kbd>1–9</kbd></td>
                                <td>Godkänn svaret för spelaren/laget på motsvarande plats</td>
                            </tr>
                            <tr>
                                <td className="left shortcut-keys"><kbd>Shift</kbd><span>+</span><kbd>1–9</kbd></td>
                                <td>Underkänn svaret för spelaren/laget på motsvarande plats</td>
                            </tr>
                            <tr>
                                <td className="left"><kbd>S</kbd></td>
                                <td>Visar resultattavlan</td>
                            </tr>
                        </tbody>
                        </table>
                    </section>
                </div>
                {/* <section className="new-content border-shine instruction-background">
                    <h3>Exempel</h3>
                    <p><b>Spelledarens 'svar': </b>Detta är Sveriges huvudstad.</p>
                    <p><b>Spelarens 'fråga': </b>Vad är Stockholm?</p>
                </section> */}
                <section className="new-content border-shine instruction-background instruction-ex">
                    <h3>Exempel på en frågeomgång</h3>
                    <div className="ex-item">
                        <img className="img-ex" src={exBoard} alt="" />
                        <p>Spelledaren väljer en kategori och frågenivå, till exempel Geografi – 100 poäng.</p>
                    </div>
                    <div className="ex-item">
                        <img className="img-ex" src={exQ} alt="" />
                        <p>Spelledaren läser upp ledtråden. Spelarna buzzar för att svara. Markera ett felaktigt svar med X för att dra av frågans poäng från spelaren.</p>
                    </div>
                    <div className="ex-item">
                        <img className="img-ex" src={exA} alt="" />
                        <p>Visa svaret när en spelare har svarat rätt eller när ingen kan svaret. Markera rätt svar med ✓ för att lägga till frågans poäng.</p>
                    </div>
                </section>
                <div className="btn-instructions-container btn-top">
                    <button className="btn btn-arrow btn-nav btn-instructions" onClick={backToStart}><FaArrowLeftLong /></button>
                </div>
            </div>
        </div>
    );
}
