import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchQuizQuestions } from "../api/quizApi";
import QuestionCard from "../components/QuizCard";

const Quiz: React.FC = () => {
  const [current, setCurrent] = useState(0);
  const [userAnswers, setUserAnswers] = useState<string[]>([]);

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ["quiz"],
    queryFn: () => fetchQuizQuestions(4),
  });

  if (isLoading)
    return (
      <p className="text-center text-gray-500 text-lg mt-10 animate-pulse">
        Loading...
      </p>
    );
  if (isError || !data)
    return (
      <p className="text-center text-red-500 text-lg mt-10">
        Error loading quiz
      </p>
    );

  const question = data[current];

  const handleAnswer = (answer: string) => {
    setUserAnswers((prev) => {
      const newAnswers = [...prev];
      newAnswers[current] = answer;
      return newAnswers;
    });
  };

  const nextStep = () => {
    if (current < data.length - 1) {
      setCurrent((prev) => prev + 1);
    } else {
      const score = userAnswers.filter(
        (ans, i) => ans === data[i].correct_answer
      ).length;

      alert(` Quiz finished! Score: ${score}/${data.length}`);
      setCurrent(0);
      setUserAnswers([]);
      refetch();
    }
  };

  return (
    <div className="max-w-2xl mx-auto mt-10 p-6 space-y-6">
      <div className="text-center text-gray-700 text-sm font-medium">
        Question {current + 1} of {data.length}
      </div>

      <QuestionCard
        question={question}
        userAnswer={userAnswers[current] || null}
        onAnswer={handleAnswer}
      />

      {userAnswers[current] && (
        <div className="flex justify-end">
          <button
            className="px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white font-semibold rounded-xl shadow-md transition-transform transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-400"
            onClick={nextStep}
          >
            {current < data.length - 1 ? "Next Question" : "Finish Quiz"}
          </button>
        </div>
      )}
    </div>
  );
};

export default Quiz;
