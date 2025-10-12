import { useEffect, useState } from "react";
import axios from "axios";

function Quiz({ questions, category, difficulty, type, onBack }) {
  const [questionsData, setQuestionsData] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [rightAnswer, setRightAnswer] = useState(0);
  const [loading, setLoading] = useState(true);
  const [selectedAnswer, setSelectedAnswer] = useState("");
  const [showResult, setShowResult] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchQuestions = async () => {
      // Ativa a mensagem de carregamento
      setLoading(true);
      setError("");

      try {
        // Cria os parâmetros da URL com os filtros recebidos pelos props
        const params = new URLSearchParams({
          amount: String(questions),
          category,
          difficulty,
          type
        });
        // Pega as questões com os filtros recebidos
        const url = `https://opentdb.com/api.php?${params.toString()}`;
        const res = await axios.get(url);
        // Decodifica entidades HTML
        const decodeHTML = (text) => {
          const txt = document.createElement("textarea");
          txt.innerHTML = text;
          return txt.value;
        };
        // Formata as questões da API, combina a certa com as erradas e as embaralha
        const formatted = res.data.results.map((item) => ({
          question: decodeHTML(item.question),
          correct_answer: decodeHTML(item.correct_answer),
          options: [...item.incorrect_answers, item.correct_answer]
            .map(decodeHTML)
            .sort(() => Math.random() - 0.5),
        }));
        // Atualiza o banco com as questões formatadas
        setQuestionsData(formatted);
        // Desativa a mesagem de carregamento
        setLoading(false);
      } catch {
        setError("Erro ao carregar questões");
        setLoading(false);
      }
    };
    // Adiciona um delay de 500ms antes de buscar as perguntas, criado após alguns problemas de carregamento
    const timeoutId = setTimeout(fetchQuestions, 500);
    return () => clearTimeout(timeoutId);
  }, [questions, category, difficulty, type]);
  // Função chamada quando o usuário clica em uma questão, se estiver certa, incrementa o contador
  const handleAnswerClick = (answer) => {
    setSelectedAnswer(answer);
    if (answer === questionsData[currentQuestion].correct_answer) {
      setRightAnswer((prev) => prev + 1);
    }
  };
  // Função chamada quando o usuário clica em próxima questão, verifica se ainda existem questões, se não, mostra a tela de resultado
  const handleNextQuestion = () => {
    if (currentQuestion + 1 < questionsData.length) {
      setCurrentQuestion((prev) => prev + 1);
      setSelectedAnswer("");
    } else {
      setShowResult(true);
    }
  };
  // Tela de carregamento, mostrada quando as questões estão sendo buscadas na API
  if (loading) return (
    <div className="bg-blue-600 flex flex-col gap-4 items-center justify-center min-h-screen p-4">
      <div className="bg-white p-6 md:p-8 rounded-lg w-full max-w-md mx-auto">
        <p className="text-center">Carregando perguntas...</p>
      </div>
    </div>
  );
  // Tela de erro, mostrada quando ocorre algum erro na busca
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
  // Tela de resultado, mostrada quando o usuário termina de responder todas as questões
  if (showResult) return (
    <div className="bg-blue-600 flex flex-col gap-4 items-center justify-center min-h-screen p-4">
      <div className="bg-white p-6 md:p-8 rounded-lg space-y-4 w-full max-w-md mx-auto">
        <p className="text-center text-lg">Você acertou {rightAnswer} de {questionsData.length}!</p>
        <button 
          onClick={onBack}
          className="cursor-pointer font-semibold w-full px-2 py-2 rounded-lg"
        >
          Voltar
        </button>
      </div>
    </div>
  );
  // Obtem os dados da pergunta atual
  const currentQuestionData = questionsData[currentQuestion];
  // Tela principal, onde são mostradas as questões
  return (
    <div className="bg-blue-600 flex flex-col gap-4 items-center justify-center min-h-screen p-4">
      <div className="bg-white p-6 md:p-8 rounded-lg space-y-4 w-full max-w-2xl mx-auto">
        <p className="text-sm md:text-base">Pergunta {currentQuestion + 1} de {questionsData.length}</p>
        <p className="text-lg md:text-xl font-medium">{currentQuestionData.question}</p>
        
        <div className="space-y-3">
          {currentQuestionData.options.map((option, idx) => {
            let color = "black";
            if (selectedAnswer) {
              color = option === selectedAnswer ? option === currentQuestionData.correct_answer ? "green" : "red" : "black";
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
            {currentQuestion + 1 === questionsData.length ? "Finalizar Quiz" : "Próxima Questão"}
          </button>
        )}
      </div>
    </div>
  );
}

export default Quiz;