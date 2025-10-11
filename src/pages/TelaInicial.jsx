import { useState } from "react"
import NumberOfQuestions from "../components/NumberOfQuestions"
import SelectCategory from "../components/SelectCategory"
import SelectDifficulty from "../components/SelectDifficulty"
import SelectType from "../components/SelectType"

function TelaInicial() {
    const [numberOfQuestions, setNumberOfQuestions] = useState('')
    const [category, setCategory] = useState('')
    const [difficulty, setDifficulty] = useState('')
    const [type, setType] = useState('')

    const handleStartQuiz = () => {
        const quizConfig = {
            questions: numberOfQuestions,
            category: category,
            difficulty: difficulty,
            type: type
        }

        console.log('Quiz Config:', quizConfig)
        alert(`Iniciando o Quiz`)
    }

    return (
        <div className="">
            <h1 className="">Quiz</h1>
            <div className="">
                <NumberOfQuestions onQuestionChange={setNumberOfQuestions} />
                <SelectCategory onCategoryChange={setCategory} />
                <SelectDifficulty onDifficultyChange={setDifficulty} />
                <SelectType onTypeChange={setType} />
                <button
                    onClick={handleStartQuiz}
                    className=""
                >
                    Iniciar Quiz
                </button>
            </div>
        </div>
    )
}

export default TelaInicial