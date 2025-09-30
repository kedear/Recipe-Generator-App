
import React, { useState, useCallback } from 'react';
import { generateRecipe } from './services/geminiService';
import { Recipe } from './types';
import Header from './components/Header';
import RecipeDisplay from './components/RecipeDisplay';
import LoadingSpinner from './components/LoadingSpinner';
import ErrorMessage from './components/ErrorMessage';

const MEAL_TYPES = ['Any', 'Breakfast', 'Lunch', 'Dinner', 'Dessert', 'Snack'];

const App: React.FC = () => {
  const [ingredients, setIngredients] = useState<string>('');
  const [mealType, setMealType] = useState<string>('Any');
  const [dietaryRestrictions, setDietaryRestrictions] = useState<string>('');

  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerateRecipe = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    if (!ingredients.trim()) {
      setError('Please enter at least one ingredient.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setRecipe(null);
    try {
      const generatedRecipe = await generateRecipe(ingredients, mealType, dietaryRestrictions);
      setRecipe(generatedRecipe);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  }, [ingredients, mealType, dietaryRestrictions]);

  return (
    <div className="min-h-screen w-full bg-gray-900 bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white font-sans">
      <main className="container mx-auto px-4 py-8">
        <Header />

        <div className="w-full max-w-2xl mx-auto mt-8 p-6 bg-white/5 backdrop-blur-sm rounded-2xl shadow-lg border border-white/10">
          <form onSubmit={handleGenerateRecipe} className="space-y-6">
            <div>
              <label htmlFor="ingredients" className="block text-lg font-medium text-amber-300 mb-2">
                What ingredients do you have?
              </label>
              <textarea
                id="ingredients"
                value={ingredients}
                onChange={(e) => setIngredients(e.target.value)}
                placeholder="e.g., chicken breast, rice, broccoli, soy sauce"
                className="w-full h-28 p-3 bg-gray-800/50 border border-gray-600 rounded-lg focus:ring-2 focus:ring-amber-400 focus:border-amber-400 transition-all duration-300 text-gray-200 placeholder-gray-500"
                required
              />
            </div>
            <div className="grid md:grid-cols-2 gap-6">
                <div>
                    <label htmlFor="mealType" className="block text-lg font-medium text-amber-300 mb-2">
                        Meal Type
                    </label>
                    <select
                        id="mealType"
                        value={mealType}
                        onChange={(e) => setMealType(e.target.value)}
                        className="w-full p-3 bg-gray-800/50 border border-gray-600 rounded-lg focus:ring-2 focus:ring-amber-400 focus:border-amber-400 transition-all duration-300 text-gray-200"
                    >
                        {MEAL_TYPES.map(type => <option key={type} value={type}>{type}</option>)}
                    </select>
                </div>
                <div>
                    <label htmlFor="dietary" className="block text-lg font-medium text-amber-300 mb-2">
                        Dietary Restrictions (optional)
                    </label>
                    <input
                        id="dietary"
                        type="text"
                        value={dietaryRestrictions}
                        onChange={(e) => setDietaryRestrictions(e.target.value)}
                        placeholder="e.g., gluten-free, vegetarian"
                        className="w-full p-3 bg-gray-800/50 border border-gray-600 rounded-lg focus:ring-2 focus:ring-amber-400 focus:border-amber-400 transition-all duration-300 text-gray-200 placeholder-gray-500"
                    />
                </div>
            </div>
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 px-6 bg-amber-500 hover:bg-amber-600 disabled:bg-amber-500/50 disabled:cursor-not-allowed text-gray-900 font-bold text-lg rounded-lg shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2"
            >
                {isLoading ? 'Generating...' : 'Generate Recipe'}
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m3.5 2 2.1 2.1"/><path d="m18.4 2 2.1 2.1"/><path d="M21.5 7.6 22 10l-2.1 2.1"/><path d="M12 18.5 10 22l-2.1-2.1"/><path d="M2.5 12.4 2 10l2.1-2.1"/><path d="m12 2 2.1 2.1"/><path d="M12 22v-3.3"/><path d="M16 3.9c1.4.9 2.5 2.1 3.4 3.5"/><path d="M8 3.9C6.6 4.8 5.5 6 4.6 7.4"/><path d="M16.5 16.5c1.4-.9 2.5-2.1 3.4-3.5"/><path d="M8.5 16.5c-1.4-.9-2.5-2.1-3.4-3.5"/></svg>
            </button>
          </form>
        </div>

        <div className="mt-12">
          {isLoading && <LoadingSpinner />}
          {error && <ErrorMessage message={error} />}
          {recipe && <RecipeDisplay recipe={recipe} />}
        </div>
      </main>
    </div>
  );
};

export default App;
