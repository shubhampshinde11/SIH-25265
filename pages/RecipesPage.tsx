
import React, { useState } from 'react';
import { generateMilletRecipe } from '../services/geminiService';
import Spinner from '../components/Spinner';
import MotionPage from '../components/MotionPage';
import { Sparkles, ChefHat } from 'lucide-react';

const RecipesPage: React.FC = () => {
  const [ingredients, setIngredients] = useState('Finger Millet (Ragi) Flour, Jaggery, Milk');
  const [recipe, setRecipe] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleGenerateRecipe = async () => {
    if (!ingredients) {
      setError('Please enter some ingredients.');
      return;
    }
    setIsLoading(true);
    setError('');
    setRecipe('');
    try {
      const result = await generateMilletRecipe(ingredients);
      setRecipe(result);
    } catch (err) {
      setError('Failed to generate recipe. Please try again.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const formattedRecipe = recipe.split('\n').map((line, index) => {
      if (line.startsWith('**') && line.endsWith('**')) {
          return <h2 key={index} className="text-2xl font-bold text-brand-brown mt-4 mb-2">{line.replace(/\*\*/g, '')}</h2>;
      }
      if (line.startsWith('* ')) {
          return <li key={index} className="ml-5 list-disc">{line.substring(2)}</li>;
      }
      if (line.match(/^\d+\.\s/)) {
          return <li key={index} className="ml-5 list-decimal">{line.replace(/^\d+\.\s/, '')}</li>;
      }
      return <p key={index} className="my-1">{line}</p>;
  });

  return (
    <MotionPage>
      <div className="text-center mb-12">
        <ChefHat className="mx-auto h-16 w-16 text-brand-yellow" />
        <h1 className="mt-4 text-5xl font-extrabold text-brand-brown">Millet Recipe Generator</h1>
        <p className="mt-2 text-lg text-gray-600">Powered by Gemini - Turn your ingredients into delicious meals!</p>
      </div>

      <div className="max-w-3xl mx-auto bg-white p-8 rounded-lg shadow-xl">
        <div className="mb-6">
          <label htmlFor="ingredients" className="block text-lg font-medium text-gray-700 mb-2">
            Enter ingredients you have (e.g., ragi, jaggery, milk)
          </label>
          <textarea
            id="ingredients"
            rows={3}
            className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-brand-green focus:border-transparent transition"
            value={ingredients}
            onChange={(e) => setIngredients(e.target.value)}
            placeholder="e.g., Foxtail millet, onion, tomato, spices"
          />
        </div>
        <button
          onClick={handleGenerateRecipe}
          disabled={isLoading}
          className="w-full flex items-center justify-center gap-2 bg-brand-green text-white px-8 py-3 rounded-full font-semibold hover:bg-brand-green-dark transition-colors text-lg disabled:bg-gray-400"
        >
          {isLoading ? (
            <>
              <Spinner /> Generating...
            </>
          ) : (
            <>
              <Sparkles size={20} /> Generate Recipe
            </>
          )}
        </button>
        {error && <p className="text-red-500 mt-4 text-center">{error}</p>}
      </div>

      {recipe && (
        <div className="max-w-3xl mx-auto bg-white p-8 rounded-lg shadow-xl mt-8">
          <h2 className="text-3xl font-bold text-brand-brown mb-4 border-b pb-2">Your Custom Recipe</h2>
          <div className="prose max-w-none text-gray-800">
             {formattedRecipe}
          </div>
        </div>
      )}
    </MotionPage>
  );
};

export default RecipesPage;
