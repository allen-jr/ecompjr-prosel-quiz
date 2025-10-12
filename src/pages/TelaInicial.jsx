import { useState } from "react"
import NumberOfQuestions from "../components/NumberOfQuestions"
import Quiz from "./Quiz"
import SelectCategory from "../components/SelectCategory"
import SelectDifficulty from "../components/SelectDifficulty"
import SelectType from "../components/SelectType"

function TelaInicial() {
    const [numberOfQuestions, setNumberOfQuestions] = useState('')
    const [category, setCategory] = useState('')
    const [difficulty, setDifficulty] = useState('')
    const [type, setType] = useState('')
    const [currentScreen, setCurrentScreen] = useState('inicial')
    const [isEmpty, setIsEmpty] = useState(false)
    // Função que verifica se os campos estão vazios, se não, inicia o quiz
    const handleStartQuiz = () => {
        if (!numberOfQuestions || !category || !difficulty || !type) {
            setIsEmpty(true)
            alert("Preencha Todos Os Campos!")
        } else {
            setCurrentScreen('quiz')
        }
    }
    // Zera os dados quando o usuário retorna a tela inicial
    const handleBackFromQuiz = () => {
        setNumberOfQuestions('')
        setCategory('')
        setDifficulty('')
        setType('')
        setIsEmpty(false)
        setCurrentScreen('inicial')
    }
    // Inicia o quiz após a verificação dos campos
    if (currentScreen === 'quiz') {
        return (
            <Quiz 
                questions={numberOfQuestions}
                category={category}
                difficulty={difficulty}
                type={type}
                onBack={handleBackFromQuiz}
            />
        )
    }
    // Retorno da tela principal
    return (
        <div className="bg-blue-600 flex flex-col gap-4 items-center justify-center min-h-screen p-4">
            <h1 className="font-bold text-2xl md:text-4xl text-white text-center">Quiz</h1>
            <div className="bg-white p-6 md:p-8 rounded-lg space-y-4 w-full max-w-md">
                <NumberOfQuestions 
                    onQuestionChange={setNumberOfQuestions} 
                    isEmpty={isEmpty && !numberOfQuestions}
                />
                <SelectCategory 
                    onCategoryChange={setCategory} 
                    isEmpty={isEmpty && !category}
                />
                <SelectDifficulty 
                    onDifficultyChange={setDifficulty}
                    isEmpty={isEmpty && !difficulty}
                />
                <SelectType
                    onTypeChange={setType}
                    isEmpty={isEmpty && !type}
                />
                <button
                    onClick={handleStartQuiz}
                    className="cursor-pointer font-semibold w-full px-2 py-2 rounded-lg text-sm md:text-base"
                >
                    Iniciar Quiz
                </button>
            </div>
        </div>
    )
}

export default TelaInicial