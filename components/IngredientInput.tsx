
import React, { useState } from 'react';

interface IngredientInputProps {
    ingredients: string[];
    onAddIngredient: (ingredient: string) => void;
    onRemoveIngredient: (ingredient: string) => void;
    onGenerate: () => void;
    isLoading: boolean;
}

const IngredientPill: React.FC<{ ingredient: string, onRemove: (ingredient: string) => void }> = ({ ingredient, onRemove }) => (
    <div className="flex items-center bg-emerald-100 text-emerald-800 text-sm font-medium pl-3 pr-2 py-1 rounded-full">
        {ingredient}
        <button onClick={() => onRemove(ingredient)} className="ml-2 text-emerald-600 hover:text-emerald-900 focus:outline-none">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
        </button>
    </div>
);

const IngredientInput: React.FC<IngredientInputProps> = ({ ingredients, onAddIngredient, onRemoveIngredient, onGenerate, isLoading }) => {
    const [currentIngredient, setCurrentIngredient] = useState('');

    const handleAdd = () => {
        if (currentIngredient.trim() && !ingredients.includes(currentIngredient.trim().toLowerCase())) {
            onAddIngredient(currentIngredient.trim().toLowerCase());
            setCurrentIngredient('');
        }
    };
    
    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            handleAdd();
        }
    };

    return (
        <div className="w-full max-w-2xl mx-auto bg-white p-6 rounded-2xl shadow-lg border border-gray-200">
            <div className="flex flex-col sm:flex-row gap-3">
                <input
                    type="text"
                    value={currentIngredient}
                    onChange={(e) => setCurrentIngredient(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="e.g., chicken breast, tomatoes, rice"
                    className="flex-grow p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition"
                    disabled={isLoading}
                />
                <button
                    onClick={handleAdd}
                    className="px-6 py-3 bg-emerald-500 text-white font-semibold rounded-lg hover:bg-emerald-600 transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 disabled:bg-emerald-300"
                    disabled={isLoading}
                >
                    Add Ingredient
                </button>
            </div>

            <div className="mt-6">
                <div className="flex flex-wrap gap-2 min-h-[40px]">
                    {ingredients.map(ingredient => (
                        <IngredientPill key={ingredient} ingredient={ingredient} onRemove={onRemoveIngredient} />
                    ))}
                     {ingredients.length === 0 && (
                        <p className="text-gray-400 italic self-center">Your ingredients will appear here...</p>
                    )}
                </div>
            </div>

            <div className="mt-6 text-center">
                <button
                    onClick={onGenerate}
                    className="w-full sm:w-auto px-10 py-4 bg-amber-500 text-white font-bold text-lg rounded-lg hover:bg-amber-600 transition-colors focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 disabled:bg-amber-300 disabled:cursor-not-allowed"
                    disabled={ingredients.length === 0 || isLoading}
                >
                    {isLoading ? 'Generating...' : 'Generate Recipes'}
                </button>
            </div>
        </div>
    );
};

export default IngredientInput;
