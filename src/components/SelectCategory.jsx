import { useState } from "react"

function SelectCategory({ onCategoryChange }) {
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
                className=""
            >
                <option value=""></option>
            </select>
        </div>
    )
}

export default SelectCategory