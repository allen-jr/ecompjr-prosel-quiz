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
            <label className="font-semibold text-sm">
                Número de Questões
            </label>
            <input 
                type="number"
                value={numberOfQuestions}
                onChange={handleChange}
                className={`w-full px-2 py-2 border-2 rounded-lg ${notValid ? "border-red-500" : "border-black"}`}
                placeholder="Ex: 10"
            />
        </div>
    )
}

export default NumberOfQuestions