import { useState } from "react"

function NumberOfQuestions({ onQuestionChange, notValid }) {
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
                className={`border-2 ${notValid ? "border-red-500" : "border-gray-500"}`}
                placeholder="Ex: 10"
            />
        </div>
    )
}

export default NumberOfQuestions