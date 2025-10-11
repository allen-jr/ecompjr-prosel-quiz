import { useState } from "react"

function SelectDifficulty({ onDifficultyChange }) {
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
                className=""
            >
                <option value=""></option>
            </select>
        </div>
    )
}

export default SelectDifficulty