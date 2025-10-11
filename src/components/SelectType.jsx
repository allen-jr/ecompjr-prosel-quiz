import { useState } from "react"

function SelectType({ onTypeChange }) {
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
                className=""
            >
                <option value=""></option>
            </select>
        </div>
    )
}

export default SelectType