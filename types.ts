
export interface Ingredient {
  item: string;
  amount: string;
}

export interface Recipe {
  id: string;
  title: string;
  description: string;
  ingredients: Ingredient[];
  instructions: string[];
  cookingTime: string;
  servings: number;
  difficulty: 'Easy' | 'Intermediate' | 'Advanced';
  category: string;
  imageUrl: string;
  isAiGenerated?: boolean;
}

export type View = 'home' | 'search' | 'create' | 'saved' | 'detail';

export interface AppState {
  savedRecipes: Recipe[];
  view: View;
  selectedRecipe: Recipe | null;
  searchQuery: string;
}
