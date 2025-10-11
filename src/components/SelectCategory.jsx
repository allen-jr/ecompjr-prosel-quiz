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
            <label className="font-medium text-sm">
                Categoria
            </label>
            <select
                value={selectedCategory}
                onChange={handleChange}
                className={`w-full px-2 py-2 border-2 rounded-lg ${notValid ? "border-red-500" : "border-black"}`}
            >
                <option value="" disabled>Selecione</option>
                <option value="9">Conhecimentos Gerais</option>
                <option value="10">Entretenimento: Livros</option>
                <option value="11">Entretenimento: Filmes</option>
                <option value="12">Entretenimento: Música</option>
                <option value="13">Entretenimento: Musicais e Teatro</option>
                <option value="14">Entretenimento: Televisão</option>
                <option value="15">Entretenimento: Video Games</option>
                <option value="16">Entretenimento: Jogos de Tabuleiro</option>
                <option value="17">Ciência e Natureza</option>
                <option value="18">Ciência: Computadores</option>
                <option value="19">Ciência: Matemática</option>
                <option value="20">Mitologia</option>
                <option value="21">Esportes</option>
                <option value="22">Geografia</option>
                <option value="23">História</option>
                <option value="24">Política</option>
                <option value="25">Arte</option>
                <option value="26">Celebridades</option>
                <option value="27">Animais</option>
                <option value="28">Veículos</option>
                <option value="29">Entretenimento: Quadrinhos</option>
                <option value="30">Ciência: Gadgets</option>
                <option value="31">Entretenimento: Anime e Mangá</option>
                <option value="32">Entretenimento: Cartoon e Animação</option>
            </select>
        </div>
    )
}

export default SelectCategory