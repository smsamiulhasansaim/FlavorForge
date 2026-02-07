
import React, { useState, useEffect, useMemo } from 'react';
import { AppState, Recipe, View } from './types';
import { INITIAL_RECIPES, CATEGORIES } from './constants';
import Navbar from './components/Navbar';
import RecipeCard from './components/RecipeCard';
import RecipeDetail from './components/RecipeDetail';
import AICreator from './components/AICreator';
import { Search, Heart, Sparkles, ChefHat } from 'lucide-react';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>(() => {
    const saved = localStorage.getItem('flavorforge_saved');
    return {
      savedRecipes: saved ? JSON.parse(saved) : [],
      view: 'home',
      selectedRecipe: null,
      searchQuery: ''
    };
  });

  const [activeCategory, setActiveCategory] = useState('All');

  useEffect(() => {
    localStorage.setItem('flavorforge_saved', JSON.stringify(state.savedRecipes));
  }, [state.savedRecipes]);

  const toggleSaveRecipe = (recipe: Recipe) => {
    setState(prev => {
      const isSaved = prev.savedRecipes.some(r => r.id === recipe.id);
      if (isSaved) {
        return { ...prev, savedRecipes: prev.savedRecipes.filter(r => r.id !== recipe.id) };
      } else {
        return { ...prev, savedRecipes: [...prev.savedRecipes, recipe] };
      }
    });
  };

  const filteredRecipes = useMemo(() => {
    let list = state.view === 'saved' ? state.savedRecipes : INITIAL_RECIPES;
    
    if (activeCategory !== 'All' && state.view === 'home') {
      list = list.filter(r => r.category === activeCategory);
    }
    
    if (state.searchQuery) {
      const q = state.searchQuery.toLowerCase();
      list = list.filter(r => 
        r.title.toLowerCase().includes(q) || 
        r.description.toLowerCase().includes(q) ||
        r.category.toLowerCase().includes(q)
      );
    }
    
    return list;
  }, [state.view, state.savedRecipes, activeCategory, state.searchQuery]);

  const setView = (view: View) => {
    setState(prev => ({ ...prev, view, selectedRecipe: null }));
    if (view === 'home') setActiveCategory('All');
  };

  const openRecipe = (recipe: Recipe) => {
    setState(prev => ({ ...prev, selectedRecipe: recipe, view: 'detail' }));
  };

  return (
    <div className="min-h-screen pb-20 md:pb-0">
      <Navbar 
        view={state.view} 
        setView={setView} 
        savedCount={state.savedRecipes.length}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {state.view === 'home' && (
          <>
            <section className="mb-12 relative overflow-hidden rounded-3xl bg-stone-900 text-white p-8 md:p-16">
              <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 bg-orange-500 rounded-full blur-[100px] opacity-20"></div>
              <div className="relative z-10 max-w-2xl">
                <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
                  Discover Your Next <span className="text-orange-400">Masterpiece</span>
                </h1>
                <p className="text-stone-300 text-lg mb-8">
                  Browse thousands of chef-curated recipes or let our AI culinary assistant build something special just for you.
                </p>
                <div className="flex flex-wrap gap-4">
                  <button 
                    onClick={() => setView('create')}
                    className="bg-orange-500 hover:bg-orange-600 px-6 py-3 rounded-xl font-semibold flex items-center gap-2 transition-all transform hover:scale-105"
                  >
                    <Sparkles size={20} />
                    Create with AI
                  </button>
                  <div className="relative flex-1 min-w-[280px]">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400" size={20} />
                    <input 
                      type="text" 
                      placeholder="Search ingredients or dishes..."
                      className="w-full bg-white/10 border border-white/20 rounded-xl py-3 pl-12 pr-4 text-white placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-orange-500"
                      value={state.searchQuery}
                      onChange={(e) => setState(prev => ({ ...prev, searchQuery: e.target.value }))}
                    />
                  </div>
                </div>
              </div>
            </section>

            <section className="mb-12">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold">Explore Categories</h2>
              </div>
              <div className="flex gap-3 overflow-x-auto pb-4 scrollbar-hide">
                {CATEGORIES.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`whitespace-nowrap px-6 py-2 rounded-full border transition-all ${
                      activeCategory === cat 
                        ? 'bg-orange-500 border-orange-500 text-white' 
                        : 'bg-white border-stone-200 text-stone-600 hover:border-orange-200'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-8">Featured Recipes</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredRecipes.map(recipe => (
                  <RecipeCard 
                    key={recipe.id} 
                    recipe={recipe} 
                    onOpen={openRecipe}
                    isSaved={state.savedRecipes.some(r => r.id === recipe.id)}
                    onToggleSave={() => toggleSaveRecipe(recipe)}
                  />
                ))}
              </div>
              {filteredRecipes.length === 0 && (
                <div className="text-center py-20 bg-stone-100 rounded-3xl">
                  <ChefHat className="mx-auto text-stone-400 mb-4" size={48} />
                  <p className="text-stone-500 text-lg">No recipes found. Try a different search or category!</p>
                </div>
              )}
            </section>
          </>
        )}

        {state.view === 'create' && (
          <AICreator 
            onRecipeGenerated={(recipe) => {
              openRecipe(recipe);
            }} 
          />
        )}

        {state.view === 'saved' && (
          <section>
            <div className="flex items-center gap-3 mb-8">
              <Heart className="text-rose-500 fill-rose-500" size={32} />
              <h2 className="text-3xl font-bold">Your Saved Collection</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {state.savedRecipes.map(recipe => (
                <RecipeCard 
                  key={recipe.id} 
                  recipe={recipe} 
                  onOpen={openRecipe}
                  isSaved={true}
                  onToggleSave={() => toggleSaveRecipe(recipe)}
                />
              ))}
            </div>
            {state.savedRecipes.length === 0 && (
              <div className="text-center py-20 border-2 border-dashed border-stone-200 rounded-3xl">
                <Heart className="mx-auto text-stone-300 mb-4" size={48} />
                <p className="text-stone-500 text-lg">Your collection is empty. Start saving recipes you love!</p>
                <button 
                  onClick={() => setView('home')}
                  className="mt-6 text-orange-500 font-semibold hover:underline"
                >
                  Explore popular recipes
                </button>
              </div>
            )}
          </section>
        )}

        {state.view === 'detail' && state.selectedRecipe && (
          <RecipeDetail 
            recipe={state.selectedRecipe} 
            onBack={() => setView('home')}
            isSaved={state.savedRecipes.some(r => r.id === state.selectedRecipe?.id)}
            onToggleSave={() => toggleSaveRecipe(state.selectedRecipe!)}
          />
        )}
      </main>

      {/* Mobile Bottom Nav */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-stone-200 px-6 py-3 flex justify-between items-center z-50">
        <button onClick={() => setView('home')} className={`flex flex-col items-center gap-1 ${state.view === 'home' ? 'text-orange-500' : 'text-stone-400'}`}>
          <ChefHat size={24} />
          <span className="text-xs">Browse</span>
        </button>
        <button onClick={() => setView('create')} className={`flex flex-col items-center gap-1 ${state.view === 'create' ? 'text-orange-500' : 'text-stone-400'}`}>
          <Sparkles size={24} />
          <span className="text-xs">AI Kitchen</span>
        </button>
        <button onClick={() => setView('saved')} className={`flex flex-col items-center gap-1 ${state.view === 'saved' ? 'text-orange-500' : 'text-stone-400'}`}>
          <Heart size={24} />
          <span className="text-xs">Saved</span>
        </button>
      </div>
    </div>
  );
};

export default App;
