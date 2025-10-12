function Resultado({ rightAnswer, totalQuestions, onBack }) {
    return (
        <div className="bg-blue-600 flex flex-col gap-4 items-center justify-center min-h-screen p-4">
            <div className="bg-white p-6 md:p-8 rounded-lg space-y-4 w-full max-w-md mx-auto">
                <p className="text-center text-lg">Você acertou {rightAnswer} de {totalQuestions} questões!</p>
                <button 
                    onClick={onBack}
                    className="cursor-pointer font-semibold w-full px-2 py-2 rounded-lg"
                >
                    Jogar Novamente
                </button>
            </div>
        </div>
    );
}

export default Resultado;