
import React from 'react';
import { Recipe } from '../types';
import { Clock, Users, Flame, Heart, Sparkles } from 'lucide-react';

interface RecipeCardProps {
  recipe: Recipe;
  onOpen: (recipe: Recipe) => void;
  isSaved: boolean;
  onToggleSave: () => void;
}

const RecipeCard: React.FC<RecipeCardProps> = ({ recipe, onOpen, isSaved, onToggleSave }) => {
  return (
    <div 
      className="group bg-white rounded-3xl overflow-hidden border border-stone-100 hover:shadow-2xl hover:shadow-orange-500/10 transition-all duration-300 transform hover:-translate-y-1"
    >
      <div className="relative h-64 overflow-hidden">
        <img 
          src={recipe.imageUrl} 
          alt={recipe.title} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          onClick={() => onOpen(recipe)}
        />
        <div className="absolute top-4 left-4 flex gap-2">
          <span className="bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-stone-800 uppercase tracking-wider">
            {recipe.difficulty}
          </span>
          {recipe.isAiGenerated && (
            <span className="bg-orange-500/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-white flex items-center gap-1">
              <Sparkles size={12} /> AI
            </span>
          )}
        </div>
        <button 
          onClick={(e) => {
            e.stopPropagation();
            onToggleSave();
          }}
          className={`absolute top-4 right-4 p-2 rounded-full backdrop-blur-md transition-all ${
            isSaved ? 'bg-rose-500 text-white' : 'bg-white/80 text-stone-600 hover:bg-white'
          }`}
        >
          <Heart size={20} fill={isSaved ? "currentColor" : "none"} />
        </button>
      </div>
      
      <div className="p-6 cursor-pointer" onClick={() => onOpen(recipe)}>
        <span className="text-orange-500 text-xs font-bold uppercase tracking-widest">{recipe.category}</span>
        <h3 className="text-xl font-bold mt-2 mb-3 leading-tight group-hover:text-orange-500 transition-colors">
          {recipe.title}
        </h3>
        <p className="text-stone-500 text-sm line-clamp-2 mb-6">
          {recipe.description}
        </p>
        
        <div className="flex items-center justify-between pt-4 border-t border-stone-50">
          <div className="flex items-center gap-4 text-stone-400 text-sm">
            <span className="flex items-center gap-1">
              <Clock size={16} className="text-stone-300" />
              {recipe.cookingTime}
            </span>
            <span className="flex items-center gap-1">
              <Users size={16} className="text-stone-300" />
              {recipe.servings}
            </span>
          </div>
          <Flame size={20} className="text-orange-500 opacity-20 group-hover:opacity-100 transition-opacity" />
        </div>
      </div>
    </div>
  );
};

export default RecipeCard;
