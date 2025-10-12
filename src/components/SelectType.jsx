import { useState } from "react"

function SelectType({ onTypeChange, isEmpty }) {
    const [selectedType, setSelectedType] = useState('')
    
    const handleChange = (e) => {
        const value = e.target.value
        setSelectedType(value)
        onTypeChange(value)
    }

    return (
        <div>
            <label className="font-semibold text-sm">
                Tipo
            </label>
            <select 
                value={selectedType}
                onChange={handleChange}
                className={`w-full px-2 py-2 border rounded-lg ${isEmpty ? "border-red-500" : ""}`}
            >
                <option value="" disabled>Selecione</option>
                <option value="multiple">Multipla Escolha</option>
                <option value="boolean">Verdadeiro ou Falso</option>
            </select>
        </div>
    )
}

export default SelectType