import { useState } from "react"

function SelectDifficulty({ onDifficultyChange, isEmpty }) {
    const [selectedDifficulty, setSelectedDifficulty] = useState('')
    
    const handleChange = (e) => {
        const value = e.target.value
        setSelectedDifficulty(value)
        onDifficultyChange(value)
    }

    return (
        <div>
            <label className="font-semibold text-sm">
                Dificuldade
            </label>
            <select 
                value={selectedDifficulty}
                onChange={handleChange}
                className={`w-full px-2 py-2 border rounded-lg ${isEmpty ? "border-red-500" : ""}`}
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