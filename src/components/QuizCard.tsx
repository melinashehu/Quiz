import React, { useMemo } from "react";
import { type Question } from "../api/quizApi";

type Props = {
  question: Question;
  userAnswer: string | null;
  onAnswer: (answer: string) => void;
};

const QuestionCard: React.FC<Props> = ({ question, userAnswer, onAnswer }) => {
  const allAnswers = useMemo(
    () =>
      [...question.incorrect_answers, question.correct_answer].sort(
        () => Math.random() - 0.5
      ),
    [question]
  );

  return (
    <div className="max-w-xl mx-auto p-6 bg-white rounded-2xl shadow-lg border border-gray-200">
      <p
        className="text-lg font-semibold mb-6 text-gray-800"
        dangerouslySetInnerHTML={{ __html: question.question }}
      />

      <div className="grid grid-cols-1 gap-4">
        {allAnswers.map((answer, idx) => {
          const isClicked = userAnswer === answer;
          const isCorrect = answer === question.correct_answer;

          return (
            <button
              key={idx}
              disabled={!!userAnswer}
              onClick={() => onAnswer(answer)}
              className={`px-5 py-3 rounded-xl border font-medium transition-all duration-200 shadow-sm
                ${
                  userAnswer
                    ? isCorrect
                      ? "bg-green-500 text-white border-green-600 shadow-md"
                      : isClicked
                      ? "bg-red-500 text-white border-red-600 shadow-md"
                      : "bg-gray-100 text-gray-700 border-gray-300"
                    : "bg-gray-50 hover:bg-gray-200 cursor-pointer text-gray-800 border-gray-300"
                }
                focus:outline-none focus:ring-2 focus:ring-blue-400`}
            >
              <span dangerouslySetInnerHTML={{ __html: answer }} />
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default QuestionCard;
