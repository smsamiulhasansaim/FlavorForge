
import React from 'react';
import { Recipe } from '../types';
import { ArrowLeft, Clock, Users, Flame, Heart, Printer, Share2 } from 'lucide-react';

interface RecipeDetailProps {
  recipe: Recipe;
  onBack: () => void;
  isSaved: boolean;
  onToggleSave: () => void;
}

const RecipeDetail: React.FC<RecipeDetailProps> = ({ recipe, onBack, isSaved, onToggleSave }) => {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      <button 
        onClick={onBack}
        className="flex items-center gap-2 text-stone-500 hover:text-stone-900 mb-8 transition-colors"
      >
        <ArrowLeft size={20} />
        Back to recipes
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left Column: Image and Info */}
        <div className="lg:col-span-7">
          <div className="relative rounded-3xl overflow-hidden mb-8 aspect-video shadow-xl">
            <img src={recipe.imageUrl} alt={recipe.title} className="w-full h-full object-cover" />
          </div>

          <div className="flex flex-wrap gap-4 mb-8">
            <div className="flex-1 bg-white p-6 rounded-2xl border border-stone-100 flex flex-col items-center justify-center text-center">
              <Clock className="text-orange-500 mb-2" size={24} />
              <span className="text-stone-400 text-xs font-bold uppercase">Time</span>
              <span className="font-bold">{recipe.cookingTime}</span>
            </div>
            <div className="flex-1 bg-white p-6 rounded-2xl border border-stone-100 flex flex-col items-center justify-center text-center">
              <Users className="text-orange-500 mb-2" size={24} />
              <span className="text-stone-400 text-xs font-bold uppercase">Servings</span>
              <span className="font-bold">{recipe.servings} people</span>
            </div>
            <div className="flex-1 bg-white p-6 rounded-2xl border border-stone-100 flex flex-col items-center justify-center text-center">
              <Flame className="text-orange-500 mb-2" size={24} />
              <span className="text-stone-400 text-xs font-bold uppercase">Level</span>
              <span className="font-bold">{recipe.difficulty}</span>
            </div>
          </div>

          <h2 className="text-3xl font-bold mb-6">Instructions</h2>
          <div className="space-y-6">
            {recipe.instructions.map((step, index) => (
              <div key={index} className="flex gap-6 group">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-orange-100 text-orange-600 font-bold flex items-center justify-center group-hover:bg-orange-500 group-hover:text-white transition-colors">
                  {index + 1}
                </div>
                <p className="text-stone-600 leading-relaxed pt-2">
                  {step}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Title and Ingredients */}
        <div className="lg:col-span-5 space-y-8">
          <div>
            <div className="flex items-center gap-2 text-orange-500 text-sm font-bold uppercase tracking-widest mb-2">
              <span>{recipe.category}</span>
              {recipe.isAiGenerated && <span>• Created by AI</span>}
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">{recipe.title}</h1>
            <p className="text-stone-500 text-lg leading-relaxed">{recipe.description}</p>
          </div>

          <div className="flex gap-3">
            <button 
              onClick={onToggleSave}
              className={`flex-1 flex items-center justify-center gap-2 py-4 rounded-xl font-bold transition-all ${
                isSaved 
                  ? 'bg-rose-500 text-white shadow-lg shadow-rose-500/30' 
                  : 'bg-white border-2 border-stone-100 text-stone-700 hover:border-orange-200'
              }`}
            >
              <Heart size={20} fill={isSaved ? "currentColor" : "none"} />
              {isSaved ? 'Saved to Collection' : 'Save Recipe'}
            </button>
            <button className="p-4 rounded-xl border-2 border-stone-100 text-stone-600 hover:bg-stone-50">
              <Printer size={20} />
            </button>
            <button className="p-4 rounded-xl border-2 border-stone-100 text-stone-600 hover:bg-stone-50">
              <Share2 size={20} />
            </button>
          </div>

          <div className="bg-stone-100/50 p-8 rounded-3xl">
            <h3 className="text-2xl font-bold mb-6">Ingredients</h3>
            <ul className="space-y-4">
              {recipe.ingredients.map((ing, idx) => (
                <li key={idx} className="flex justify-between items-center pb-4 border-b border-stone-200/50 last:border-0 last:pb-0">
                  <span className="text-stone-800 font-medium">{ing.item}</span>
                  <span className="text-stone-500 text-sm">{ing.amount}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecipeDetail;
