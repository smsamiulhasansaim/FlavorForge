
import React, { useState } from 'react';
import { generateRecipeFromIngredients } from '../services/geminiService';
import { Recipe } from '../types';
import { Sparkles, Loader2, Wand2, ChefHat, Info } from 'lucide-react';

interface AICreatorProps {
  onRecipeGenerated: (recipe: Recipe) => void;
}

const AICreator: React.FC<AICreatorProps> = ({ onRecipeGenerated }) => {
  const [ingredients, setIngredients] = useState('');
  const [loading, setLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState('');

  const handleGenerate = async () => {
    if (!ingredients.trim()) return;
    
    setLoading(true);
    try {
      setLoadingStep('Analyzing ingredients...');
      await new Promise(r => setTimeout(r, 1000));
      
      setLoadingStep('Forging a new recipe structure...');
      const recipe = await generateRecipeFromIngredients(ingredients);
      
      setLoadingStep('Finalizing flavors...');
      await new Promise(r => setTimeout(r, 800));
      
      onRecipeGenerated(recipe);
    } catch (error) {
      console.error(error);
      alert('Something went wrong generating your recipe. Please try again.');
    } finally {
      setLoading(false);
      setLoadingStep('');
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-12">
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-2 bg-orange-100 text-orange-600 px-4 py-2 rounded-full text-sm font-bold uppercase tracking-wider mb-4">
          <Sparkles size={16} />
          Gemini-Powered Kitchen
        </div>
        <h2 className="text-4xl md:text-5xl font-bold mb-4">What's in your <span className="text-orange-500 italic">pantry?</span></h2>
        <p className="text-stone-500 text-lg">List a few ingredients, and FlavorForge will design a custom gourmet recipe just for you.</p>
      </div>

      <div className="bg-white p-8 md:p-12 rounded-[40px] shadow-xl shadow-stone-200 border border-stone-100">
        <div className="mb-8">
          <label className="block text-sm font-bold text-stone-700 uppercase tracking-widest mb-3 px-1">
            Ingredients List
          </label>
          <textarea
            placeholder="e.g. Chicken breast, baby spinach, heavy cream, parmesan, garlic..."
            className="w-full min-h-[160px] p-6 text-xl bg-stone-50 border-2 border-stone-100 rounded-3xl focus:border-orange-500 focus:bg-white focus:outline-none transition-all resize-none placeholder-stone-300"
            value={ingredients}
            onChange={(e) => setIngredients(e.target.value)}
          />
        </div>

        <div className="flex flex-col items-center gap-6">
          <button
            onClick={handleGenerate}
            disabled={loading || !ingredients.trim()}
            className={`w-full md:w-auto px-12 py-5 rounded-2xl font-bold text-lg flex items-center justify-center gap-3 transition-all transform hover:scale-105 active:scale-95 ${
              loading 
                ? 'bg-stone-200 text-stone-400 cursor-not-allowed' 
                : 'bg-orange-500 text-white shadow-xl shadow-orange-500/30 hover:bg-orange-600'
            }`}
          >
            {loading ? (
              <>
                <Loader2 className="animate-spin" size={24} />
                Building your masterpiece...
              </>
            ) : (
              <>
                <Wand2 size={24} />
                Generate Recipe
              </>
            )}
          </button>

          {loading && (
            <p className="text-orange-500 font-medium animate-pulse">
              {loadingStep}
            </p>
          )}

          {!loading && (
            <div className="flex items-center gap-2 text-stone-400 text-sm bg-stone-100 px-4 py-2 rounded-lg">
              <Info size={16} />
              <span>AI will also generate a custom photo for your dish.</span>
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
        <div className="text-center p-6">
          <div className="w-12 h-12 bg-white rounded-xl shadow-md flex items-center justify-center mx-auto mb-4 text-orange-500">
            <ChefHat size={24} />
          </div>
          <h4 className="font-bold mb-2">Chef Logic</h4>
          <p className="text-sm text-stone-500">Uses professional culinary ratios to ensure your AI dish actually tastes great.</p>
        </div>
        <div className="text-center p-6">
          <div className="w-12 h-12 bg-white rounded-xl shadow-md flex items-center justify-center mx-auto mb-4 text-orange-500">
            <Sparkles size={24} />
          </div>
          <h4 className="font-bold mb-2">Infinite Variety</h4>
          <p className="text-sm text-stone-500">Never eat the same boring meal twice. Get unique variations every single time.</p>
        </div>
        <div className="text-center p-6">
          <div className="w-12 h-12 bg-white rounded-xl shadow-md flex items-center justify-center mx-auto mb-4 text-orange-500">
            <Wand2 size={24} />
          </div>
          <h4 className="font-bold mb-2">Smart Subbing</h4>
          <p className="text-sm text-stone-500">Input what you have, and Gemini handles the chemistry of ingredient pairing.</p>
        </div>
      </div>
    </div>
  );
};

export default AICreator;
