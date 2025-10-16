import React, { useState } from 'react';
import type { BilingualRecipe } from '../types';

const LanguageTab: React.FC<{ name: string; isActive: boolean; onClick: () => void; }> = ({ name, isActive, onClick }) => (
    <button
        onClick={onClick}
        className={`px-6 py-2 rounded-full text-lg font-semibold transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 ${
            isActive
                ? 'bg-amber-500 text-white focus:ring-amber-500'
                : 'text-gray-600 hover:bg-amber-100 focus:ring-amber-300'
        }`}
        role="tab"
        aria-selected={isActive}
    >
        {name}
    </button>
);

const RecipeSection: React.FC<{ title: string; children: React.ReactNode; borderColor: string; }> = ({ title, children, borderColor }) => (
    <div className="mb-8">
        <h4 className={`text-2xl font-bold text-gray-700 mb-4 border-b-2 ${borderColor} pb-2`}>{title}</h4>
        {children}
    </div>
);

const RecipeContent: React.FC<{
    description: string;
    ingredients: string[];
    instructions: string[];
    tips: string[];
    userIngredients: Set<string>;
}> = ({ description, ingredients, instructions, tips, userIngredients }) => {
    return (
        <div>
            <p className="text-lg text-gray-600 mb-8 italic">{description}</p>
            
            <RecipeSection title="Ingredients" borderColor="border-emerald-300">
                <ol className="list-decimal list-inside space-y-3 text-gray-700 text-lg">
                    {ingredients.map((ingredient, index) => {
                        const hasIngredient = [...userIngredients].some(userIng => ingredient.toLowerCase().includes(userIng));
                        return (
                             <li key={index} className={`flex items-start ${hasIngredient ? 'font-semibold text-emerald-800' : ''}`}>
                                {hasIngredient ? (
                                     <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2 text-emerald-500 flex-shrink-0 mt-1" viewBox="0 0 20 20" fill="currentColor">
                                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                    </svg>
                                ) : (
                                    <span className="w-6 mr-2 flex-shrink-0"></span>
                                )}
                                <span>{ingredient}</span>
                            </li>
                        );
                    })}
                </ol>
            </RecipeSection>

            <RecipeSection title="Instructions" borderColor="border-amber-300">
                <ol className="list-decimal list-inside space-y-4 text-gray-700 text-lg leading-relaxed">
                    {instructions.map((instruction, index) => (
                        <li key={index}>{instruction}</li>
                    ))}
                </ol>
            </RecipeSection>

            {tips.length > 0 && (
                <RecipeSection title="Chef's Tips" borderColor="border-sky-300">
                    <ul className="list-disc list-inside space-y-3 text-gray-700 text-lg">
                        {tips.map((tip, index) => (
                            <li key={index}>{tip}</li>
                        ))}
                    </ul>
                </RecipeSection>
            )}
        </div>
    );
};

const RecipeDisplay: React.FC<{ recipe: BilingualRecipe, userIngredients: string[] }> = ({ recipe, userIngredients }) => {
    const [activeLang, setActiveLang] = useState<'en' | 'bn'>('en');
    const userIngredientsSet = new Set(userIngredients);

    return (
        <div className="w-full max-w-4xl mx-auto mt-12 bg-white p-8 rounded-2xl shadow-lg border border-gray-200">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 text-center mb-2">
                {activeLang === 'en' ? recipe.dishNameEnglish : recipe.dishNameBengali}
            </h2>
            <p className="text-xl text-gray-500 text-center mb-8">
                {activeLang === 'bn' ? recipe.dishNameEnglish : recipe.dishNameBengali}
            </p>

            <div className="flex justify-center items-center gap-4 mb-8" role="tablist" aria-label="Language selection">
                <LanguageTab name="English" isActive={activeLang === 'en'} onClick={() => setActiveLang('en')} />
                <LanguageTab name="বাংলা" isActive={activeLang === 'bn'} onClick={() => setActiveLang('bn')} />
            </div>

            <div className="mt-4">
                {activeLang === 'en' ? (
                     <RecipeContent 
                        description={recipe.descriptionEnglish}
                        ingredients={recipe.ingredientsEnglish}
                        instructions={recipe.instructionsEnglish}
                        tips={recipe.tipsEnglish}
                        userIngredients={userIngredientsSet}
                     />
                ) : (
                    <RecipeContent 
                        description={recipe.descriptionBengali}
                        ingredients={recipe.ingredientsBengali}
                        instructions={recipe.instructionsBengali}
                        tips={recipe.tipsBengali}
                        userIngredients={userIngredientsSet}
                    />
                )}
            </div>
        </div>
    );
};

export default RecipeDisplay;
