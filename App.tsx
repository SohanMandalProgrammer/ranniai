import React, { useState } from 'react';
import Header from './components/Header';
import IngredientInput from './components/IngredientInput';
import LoadingSpinner from './components/LoadingSpinner';
import RecipeDisplay from './components/RecipeDisplay';
import { generateRecipe } from './services/geminiService';
import type { BilingualRecipe } from './types';

const App: React.FC = () => {
    const [ingredients, setIngredients] = useState<string[]>([]);
    const [recipe, setRecipe] = useState<BilingualRecipe | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    const handleAddIngredient = (ingredient: string) => {
        setIngredients(prev => [...prev, ingredient]);
    };

    const handleRemoveIngredient = (ingredientToRemove: string) => {
        setIngredients(prev => prev.filter(ing => ing !== ingredientToRemove));
    };

    const handleGenerateRecipes = async () => {
        if (ingredients.length === 0) return;
        
        setIsLoading(true);
        setError(null);
        setRecipe(null);

        try {
            const generated = await generateRecipe(ingredients);
            setRecipe(generated);
        } catch (err: any) {
            setError(err.message || 'An unknown error occurred.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 font-sans antialiased">
            <main className="container mx-auto px-4 py-8">
                <Header />

                <IngredientInput
                    ingredients={ingredients}
                    onAddIngredient={handleAddIngredient}
                    onRemoveIngredient={handleRemoveIngredient}
                    onGenerate={handleGenerateRecipes}
                    isLoading={isLoading}
                />

                {isLoading && <LoadingSpinner />}

                {error && (
                    <div className="mt-8 max-w-2xl mx-auto text-center p-4 bg-red-100 text-red-700 rounded-lg border border-red-200">
                        <p className="font-semibold">Oops! Something went wrong.</p>
                        <p>{error}</p>
                    </div>
                )}

                {recipe && (
                    <RecipeDisplay recipe={recipe} userIngredients={ingredients} />
                )}
            </main>
             <footer className="text-center py-6 text-gray-400 text-sm">
                <p>Powered by Google Gemini</p>
            </footer>
        </div>
    );
};

export default App;
