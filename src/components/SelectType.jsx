import { useState } from "react"

function SelectType({ onTypeChange, notValid }) {
    const [selectedType, setSelectedType] = useState('')
    
    const handleChange = (e) => {
        const value = e.target.value
        setSelectedType(value)
        onTypeChange(value)
    }

    return (
        <div>
            <label className="">
                Tipo
            </label>
            <select 
                value={selectedType}
                onChange={handleChange}
                className={`border-2 ${notValid ? "border-red-500" : "border-gray-500"}`}
            >
                <option value="" disabled>Selecione</option>
                <option value="multipleChoice">Multipla Escolha</option>
                <option value="trueOrFalse">Verdadeiro ou Falso</option>
            </select>
        </div>
    )
}

export default SelectType