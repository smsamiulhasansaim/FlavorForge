
import React from 'react';
import { View } from '../types';
import { ChefHat, Heart, Sparkles, User } from 'lucide-react';

interface NavbarProps {
  view: View;
  setView: (view: View) => void;
  savedCount: number;
}

const Navbar: React.FC<NavbarProps> = ({ view, setView, savedCount }) => {
  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-stone-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div 
            className="flex items-center gap-2 cursor-pointer group" 
            onClick={() => setView('home')}
          >
            <div className="bg-orange-500 p-2 rounded-lg group-hover:rotate-12 transition-transform">
              <ChefHat className="text-white" size={24} />
            </div>
            <span className="text-2xl font-bold tracking-tight">Flavor<span className="text-orange-500">Forge</span></span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            <button 
              onClick={() => setView('home')}
              className={`font-medium transition-colors ${view === 'home' ? 'text-orange-500' : 'text-stone-600 hover:text-orange-500'}`}
            >
              Explore
            </button>
            <button 
              onClick={() => setView('create')}
              className={`font-medium flex items-center gap-2 transition-colors ${view === 'create' ? 'text-orange-500' : 'text-stone-600 hover:text-orange-500'}`}
            >
              <Sparkles size={18} />
              AI Kitchen
            </button>
            <button 
              onClick={() => setView('saved')}
              className={`font-medium relative transition-colors ${view === 'saved' ? 'text-orange-500' : 'text-stone-600 hover:text-orange-500'}`}
            >
              Collection
              {savedCount > 0 && (
                <span className="absolute -top-2 -right-4 bg-orange-500 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                  {savedCount}
                </span>
              )}
            </button>
          </div>

          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-stone-100 rounded-full transition-colors">
              <User className="text-stone-600" size={24} />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
