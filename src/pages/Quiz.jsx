import { useEffect, useState } from "react"

function Quiz({ quizConfig, onBack}) {
    const [currentQuestion, setCurrentQuestion] = useState(1)
    const totalQuestions = parseInt(quizConfig.questions)

    useEffect(() => {
        setCurrentQuestion(1)
    }, [quizConfig])

    return (
        <div className="">
            <div className="">
                Questão {currentQuestion} / {totalQuestions}
            </div>

            <div>
                <button onClick={onBack}>
                    Voltar a Tela Inicial
                </button>
            </div>
        </div>
    )
}

export default Quiz