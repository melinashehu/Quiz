import axios from "axios";

export type Question = {
  question: string;
  correct_answer: string;
  incorrect_answers: string[];
};

export const fetchQuizQuestions = async (
  amount: number = 4
): Promise<Question[]> => {
  const { data } = await axios.get(
    `https://opentdb.com/api.php?amount=${amount}&type=multiple`
  );
  return data.results;
};
