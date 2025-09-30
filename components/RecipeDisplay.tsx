import React, { useState } from 'react';
import { Recipe } from '../types';
import { generateRecipeImage } from '../services/geminiService';
import ErrorMessage from './ErrorMessage';

interface RecipeDisplayProps {
  recipe: Recipe;
}

const ClockIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
);

const CameraIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg 
        xmlns="http://www.w3.org/2000/svg" 
        width="24" 
        height="24" 
        viewBox="0 0 24 24" 
        fill="none" 
        stroke="currentColor" 
        strokeWidth="2" 
        strokeLinecap="round" 
        strokeLinejoin="round" 
        {...props}
    >
        <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"></path>
        <circle cx="12" cy="13" r="3"></circle>
    </svg>
);

const ImageLoadingSpinner: React.FC = () => {
    return (
      <div className="flex flex-col items-center justify-center gap-4 p-8 text-white">
        <div className="w-16 h-16 border-4 border-dashed rounded-full animate-spin border-teal-400"></div>
        <p className="text-lg font-medium">Visualizing your dish...</p>
      </div>
    );
  };

const RecipeDisplay: React.FC<RecipeDisplayProps> = ({ recipe }) => {
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [isGeneratingImage, setIsGeneratingImage] = useState<boolean>(false);
  const [imageError, setImageError] = useState<string | null>(null);

  const handleGenerateImage = async () => {
    setIsGeneratingImage(true);
    setImageError(null);
    setImageUrl(null);
    try {
      const base64Image = await generateRecipeImage(recipe.recipeName, recipe.description);
      setImageUrl(`data:image/jpeg;base64,${base64Image}`);
    } catch (err) {
      setImageError(err instanceof Error ? err.message : 'Failed to generate image.');
    } finally {
      setIsGeneratingImage(false);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl p-6 md:p-8 text-white border border-white/20">
      <div className="animate-fade-in">
        
        {/* Image Generation Section */}
        {imageUrl && (
            <div className="mb-6 rounded-lg overflow-hidden shadow-lg border border-white/20">
                <img src={imageUrl} alt={recipe.recipeName} className="w-full h-auto object-cover" />
            </div>
        )}

        {isGeneratingImage && (
             <div className="w-full aspect-square bg-gray-800/50 rounded-lg flex items-center justify-center mb-6">
                <ImageLoadingSpinner />
             </div>
        )}

        <h2 className="text-3xl md:text-4xl font-extrabold text-center bg-clip-text text-transparent bg-gradient-to-r from-amber-200 to-yellow-400 mb-2">
          {recipe.recipeName}
        </h2>
        <p className="text-center text-gray-300 italic mb-6">{recipe.description}</p>
        
        {/* Button to generate image */}
        {!imageUrl && !isGeneratingImage && (
             <div className="flex justify-center mb-6">
                 <button
                    onClick={handleGenerateImage}
                    disabled={isGeneratingImage}
                    className="py-2 px-5 bg-teal-500 hover:bg-teal-600 disabled:bg-teal-500/50 disabled:cursor-not-allowed text-white font-bold rounded-lg shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2"
                >
                    <CameraIcon className="w-5 h-5" />
                    Visualize Dish
                </button>
             </div>
        )}
        
        {imageError && (
          <div className="flex flex-col items-center gap-4 mb-6">
            <ErrorMessage message={imageError} />
            <button
              onClick={handleGenerateImage}
              className="text-sm text-amber-300 hover:text-amber-400 underline"
            >
              Try again
            </button>
          </div>
        )}

        <div className="flex justify-center gap-6 md:gap-10 mb-8 border-b border-white/20 pb-6">
          <div className="flex items-center gap-2 text-lg">
            <ClockIcon className="w-6 h-6 text-amber-300" />
            <div>
                <span className="font-bold">Prep:</span> {recipe.prepTime}
            </div>
          </div>
          <div className="flex items-center gap-2 text-lg">
            <ClockIcon className="w-6 h-6 text-amber-300" />
            <div>
                <span className="font-bold">Cook:</span> {recipe.cookTime}
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-1">
            <h3 className="text-2xl font-bold mb-4 text-amber-300">Ingredients</h3>
            <ul className="space-y-2">
              {recipe.ingredients.map((ing, index) => (
                <li key={index} className="flex gap-2">
                  <span className="text-amber-400 font-semibold">{ing.amount}</span>
                  <span className="text-gray-200">{ing.name}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-2">
            <h3 className="text-2xl font-bold mb-4 text-amber-300">Instructions (English)</h3>
            <ol className="space-y-4">
              {recipe.instructions.map((step, index) => (
                <li key={index} className="flex items-start gap-3">
                  <div className="flex-shrink-0 bg-amber-400 text-gray-900 rounded-full w-8 h-8 flex items-center justify-center font-bold text-lg mt-1">
                    {index + 1}
                  </div>
                  <p className="text-gray-200">{step}</p>
                </li>
              ))}
            </ol>

            {recipe.amharicInstructions && recipe.amharicInstructions.length > 0 && (
              <div className="mt-8 pt-6 border-t border-white/20">
                <h3 className="text-2xl font-bold mb-4 text-amber-300">Instructions (Amharic)</h3>
                <ol className="space-y-4">
                  {recipe.amharicInstructions.map((step, index) => (
                    <li key={`amharic-${index}`} className="flex items-start gap-3">
                      <div className="flex-shrink-0 bg-amber-400 text-gray-900 rounded-full w-8 h-8 flex items-center justify-center font-bold text-lg mt-1">
                        {index + 1}
                      </div>
                      <p className="text-gray-200" lang="am" dir="ltr">{step}</p>
                    </li>
                  ))}
                </ol>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecipeDisplay;
