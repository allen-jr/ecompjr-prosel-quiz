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
    const [notValid, setNotValid] = useState(false)

    const handleStartQuiz = () => {
        if (!numberOfQuestions || numberOfQuestions.trim() === '' || !category || category.trim() === '' || !difficulty || difficulty.trim() === '' || !type || type.trim() === '') {
            setNotValid(true)
            return
        }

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
                <NumberOfQuestions 
                    onQuestionChange={setNumberOfQuestions} 
                    notValid={notValid && !numberOfQuestions}
                />
                <SelectCategory 
                    onCategoryChange={setCategory} 
                    notValid={notValid && !category}
                />
                <SelectDifficulty 
                    onDifficultyChange={setDifficulty}
                    notValid={notValid && !difficulty}
                />
                <SelectType
                    onTypeChange={setType}
                    notValid={notValid && !type}
                />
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