import { useState } from "react"

function SelectCategory({ onCategoryChange, notValid }) {
    const [selectedCategory, setSelectedCategory] = useState('')
    
    const handleChange = (e) => {
        const value = e.target.value
        setSelectedCategory(value)
        onCategoryChange(value)
    }

    return (
        <div>
            <label className="">
                Categoria
            </label>
            <select
                value={selectedCategory}
                onChange={handleChange}
                className={`border-2 ${notValid ? "border-red-500" : "border-gray-500"}`}
            >
                <option value="" disabled>Selecione</option>
                <option value="value1">Categoria 1</option>
                <option value="value2">Categoria 2</option>
                <option value="value3">Categoria 3</option>
            </select>
        </div>
    )
}

export default SelectCategory