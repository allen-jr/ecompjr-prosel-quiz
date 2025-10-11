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

    const handleStartQuiz = () => {
        const quizConfig = {
            questions: numberOfQuestions,
            category: category,
            difficulty: difficulty,
            type: type
        }

        console.log('Quiz Config:', quizConfig)
        setCurrentScreen('quiz')
    }

    if (currentScreen === 'quiz') {
        return (
            <Quiz 
                quizConfig={{
                    questions: numberOfQuestions,
                    category: category,
                    difficulty: difficulty,
                    type: type
                }}
                onBack={() => setCurrentScreen('inicial')}
            />
        )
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