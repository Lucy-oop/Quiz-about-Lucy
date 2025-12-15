import { useState, useEffect } from "react";
import "./App.css";

const QUESTIONS = [
  {
    question: "What is Lucy's favorite color?",
    options: ["Red", "White", "Pink", "Purple"],
    answerIndex: 2,
  },
  {
    question: "What is Lucy's favorite animal?",
    options: ["Dog", "Cat", "Rabbit", "Polar bear"],
    answerIndex: 0,
  },
  {
    question: "What is Lucy's favorite game?",
    options: ["TownShip", "Plants vs Zombies", "Mobile Legends", "Candy Crush"],
    answerIndex: 1,
  },
  {
    question: "What is Lucy's favorite food?",
    options: ["Fried Chicken", "BBQ", "Noodles", "Burger"],
    answerIndex: 3,
  },
  {
    question: "What does Lucy like to do?",
    options: ["Sleeping", "Eating", "Gaming", "Cooking"],
    answerIndex: 0,
  },
];

const TOTAL_TIME = 60; // Total time for the quiz in seconds

function App() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [score, setScore] = useState(0);
  const [isQuizOver, setIsQuizOver] = useState(false);
  const [timeLeft, setTimeLeft] = useState(TOTAL_TIME);

  useEffect(() => {
    if (isQuizOver) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setIsQuizOver(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isQuizOver]);

  const handleOptionClick = (index) => {
    if (isQuizOver) return;
    setSelectedIndex(index);
  };

  const progressText = isQuizOver
    ? `${QUESTIONS.length} / ${QUESTIONS.length}`
    : `${currentQuestion + 1} / ${QUESTIONS.length}`;

  const percentage = Math.round(
    ((currentQuestion + (isQuizOver ? 1 : 0)) / QUESTIONS.length) * 100
  );

  const handleNext = () => {
    if (selectedIndex === null) return;

    if (selectedIndex === QUESTIONS[currentQuestion].answerIndex) {
      setScore((prev) => prev + 1);
    }

    setSelectedIndex(null);

    if (currentQuestion + 1 < QUESTIONS.length) {
      setCurrentQuestion((prev) => prev + 1);
    } else {
      setIsQuizOver(true);
    }
  };

  const handleRestart = () => {
    setCurrentQuestion(0);
    setSelectedIndex(null);
    setScore(0);
    setIsQuizOver(false);
    setTimeLeft(TOTAL_TIME);
  };

  return (
    <div className="app">
      <div className="quiz-card">
        <h1 className="title">Quiz about Lucy</h1>

        <div className="top-bar">
          <div className="timer">
            ⏱ Time left: <span>{timeLeft}s</span>
          </div>
          <div className="score">
            ⭐ Score: <span>{score}</span>
          </div>
        </div>

        <div className="progress-wrapper">
          <div className="progress-info">
            <span>Question {progressText}</span>
            <span>{percentage}%</span>
          </div>

          {/* Progress bar ONLY */}
          <div className="progress-bar">
            <div
              className="progress-bar-fill"
              style={{ width: `${percentage}%` }}
            ></div>
          </div>

          {/* ⬇️ Moved OUTSIDE the progress bar */}
          {!isQuizOver ? (
            <>
              {/* Question */}
              <h2 className="question">
                {QUESTIONS[currentQuestion].question}
              </h2>

              {/* Options */}
              <div className="options">
                {QUESTIONS[currentQuestion].options.map((opt, index) => (
                  <button
                    key={index}
                    className={
                      "option-btn" +
                      (selectedIndex === index ? " selected" : "")
                    }
                    onClick={() => handleOptionClick(index)}
                    disabled={isQuizOver}
                  >
                    {opt}
                  </button>
                ))}
              </div>

              {/* Next button */}
              <button
                className="next-btn"
                onClick={handleNext}
                disabled={selectedIndex === null}
              >
                {currentQuestion + 1 === QUESTIONS.length
                  ? "Finish Quiz"
                  : "Next Question"}
              </button>
            </>
          ) : (
            <>
              <div className="result">
                <h2>Quiz Finished 🎉</h2>
                <p>
                  Your Score: <strong>{score}</strong> / {QUESTIONS.length}
                </p>
                <p>Time left: {timeLeft}s</p>
              </div>

              <button className="restart-btn" onClick={handleRestart}>
                Restart Quiz
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;

