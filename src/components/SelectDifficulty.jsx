import { useState } from "react"

function SelectDifficulty({ onDifficultyChange, notValid }) {
    const [selectedDifficulty, setSelectedDifficulty] = useState('')
    
    const handleChange = (e) => {
        const value = e.target.value
        setSelectedDifficulty(value)
        onDifficultyChange(value)
    }

    return (
        <div>
            <label className="">
                Dificuldade
            </label>
            <select 
                value={selectedDifficulty}
                onChange={handleChange}
                className={`border-2 ${notValid ? "border-red-500" : "border-gray-500"}`}
            >
                <option value="" disabled>Selecione</option>
                <option value="easy">Fácil</option>
                <option value="medium">Médio</option>
                <option value="hard">Difícil</option>
            </select>
        </div>
    )
}

export default SelectDifficulty