import { useEffect, useState } from "react";
import axios from "axios";

function Quiz({ questions, category, difficulty, type, onBack }) {
  const [quizData, setQuizData] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [loading, setLoading] = useState(true);
  const [selectedAnswer, setSelectedAnswer] = useState("");
  const [showResult, setShowResult] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchQuestions = async () => {
      setLoading(true);
      setError("");

      if (!questions || !category || !difficulty || !type) {
        setError("Selecione todas as opções antes de iniciar.");
        setLoading(false);
        return;
      }

      try {
        const params = new URLSearchParams({
          amount: String(questions),
          category,
          difficulty,
          type
        });

        const url = `https://opentdb.com/api.php?${params.toString()}`;
        const res = await axios.get(url);

        if (res.data.response_code !== 0 || !res.data.results.length) {
          setError("Não há perguntas disponíveis com os filtros selecionados.");
          setLoading(false);
          return;
        }

        const decodeHTML = (text) => {
          const txt = document.createElement("textarea");
          txt.innerHTML = text;
          return txt.value;
        };

        const formatted = res.data.results.map((item) => ({
          question: decodeHTML(item.question),
          correct_answer: decodeHTML(item.correct_answer),
          options: [...item.incorrect_answers, item.correct_answer]
            .map(decodeHTML)
            .sort(() => Math.random() - 0.5),
        }));

        setQuizData(formatted);
        setLoading(false);
      } catch {
        setError("Erro ao carregar perguntas. Verifique sua conexão.");
        setLoading(false);
      }
    };

    const timeoutId = setTimeout(fetchQuestions, 500);
    return () => clearTimeout(timeoutId);
  }, [questions, category, difficulty, type]);

  const handleAnswerClick = (answer) => {
    setSelectedAnswer(answer);
    if (answer === quizData[currentQuestionIndex].correct_answer) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex + 1 < quizData.length) {
      setCurrentQuestionIndex((prev) => prev + 1);
      setSelectedAnswer("");
    } else {
      setShowResult(true);
    }
  };

  if (loading) return (
    <div className="bg-blue-600 flex flex-col gap-4 items-center justify-center min-h-screen p-4">
      <div className="bg-white p-6 md:p-8 rounded-lg w-full max-w-md mx-auto">
        <p className="text-center">Carregando perguntas...</p>
      </div>
    </div>
  );

  if (error) return (
    <div className="bg-blue-600 flex flex-col gap-4 items-center justify-center min-h-screen p-4">
      <div className="bg-white p-6 md:p-8 rounded-lg space-y-4 w-full max-w-md mx-auto">
        <p className="text-center">{error}</p>
        <button 
          onClick={onBack}
          className="cursor-pointer font-semibold w-full px-2 py-2 rounded-lg"
        >
          Voltar
        </button>
      </div>
    </div>
  );

  if (showResult) return (
    <div className="bg-blue-600 flex flex-col gap-4 items-center justify-center min-h-screen p-4">
      <div className="bg-white p-6 md:p-8 rounded-lg space-y-4 w-full max-w-md mx-auto">
        <p className="text-center text-lg">Você acertou {score} de {quizData.length}!</p>
        <button 
          onClick={onBack}
          className="cursor-pointer font-semibold w-full px-2 py-2 rounded-lg"
        >
          Voltar
        </button>
      </div>
    </div>
  );

  const currentQuestion = quizData[currentQuestionIndex];

  return (
    <div className="bg-blue-600 flex flex-col gap-4 items-center justify-center min-h-screen p-4">
      <div className="bg-white p-6 md:p-8 rounded-lg space-y-4 w-full max-w-2xl mx-auto">
        <p className="text-sm md:text-base">Pergunta {currentQuestionIndex + 1} de {quizData.length}</p>
        <p className="text-lg md:text-xl font-medium">{currentQuestion.question}</p>
        
        <div className="space-y-3">
          {currentQuestion.options.map((option, idx) => {
            let color = "black";
            if (selectedAnswer) {
              color = option === selectedAnswer
                ? option === currentQuestion.correct_answer ? "green" : "red"
                : "black";
            }
            return (
              <button
                key={idx}
                onClick={() => handleAnswerClick(option)}
                disabled={!!selectedAnswer}
                style={{ color }}
                className="w-full text-left px-4 py-3 rounded-lg border text-sm md:text-base"
              >
                {option}
              </button>
            );
          })}
        </div>

        {selectedAnswer && (
          <button 
            onClick={handleNextQuestion}
            className="cursor-pointer font-semibold w-full px-2 py-2 rounded-lg text-sm md:text-base"
          >
            {currentQuestionIndex + 1 === quizData.length ? "Finalizar Quiz" : "Próxima Pergunta"}
          </button>
        )}
      </div>
    </div>
  );
}

export default Quiz;