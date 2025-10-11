import { useState } from "react"

function NumberOfQuestions({ onQuestionChange }) {
    const [numberOfQuestions, setNumberOfQuestions] = useState('')

    const handleChange = (e) => {
        const value = e.target.value
        setNumberOfQuestions(value)
        onQuestionChange(value)
    }
    return (
        <div>
            <label className="">
                Número de Questões
            </label>
            <input 
                type="number"
                value={numberOfQuestions}
                onChange={handleChange}
                className=""
            />
        </div>
    )
}

export default NumberOfQuestions