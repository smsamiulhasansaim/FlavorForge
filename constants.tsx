
import { Recipe } from './types';

export const INITIAL_RECIPES: Recipe[] = [
  {
    id: '1',
    title: 'Sun-Dried Tomato Pesto Pasta',
    description: 'A vibrant, zesty pasta dish bursting with Mediterranean flavors and a creamy finish.',
    ingredients: [
      { item: 'Pasta (Penne or Fusilli)', amount: '500g' },
      { item: 'Sun-dried tomatoes', amount: '1 cup' },
      { item: 'Fresh basil', amount: '2 cups' },
      { item: 'Pine nuts', amount: '1/4 cup' },
      { item: 'Parmesan cheese', amount: '1/2 cup' },
      { item: 'Olive oil', amount: '1/2 cup' },
      { item: 'Garlic', amount: '3 cloves' }
    ],
    instructions: [
      'Boil pasta in salted water until al dente.',
      'Blend tomatoes, basil, pine nuts, garlic, and oil until smooth.',
      'Toss the hot pasta with the pesto and parmesan.',
      'Garnish with extra basil and serve immediately.'
    ],
    cookingTime: '20 mins',
    servings: 4,
    difficulty: 'Easy',
    category: 'Pasta',
    imageUrl: 'https://picsum.photos/seed/pasta/800/600'
  },
  {
    id: '2',
    title: 'Honey Garlic Glazed Salmon',
    description: 'Perfectly seared salmon fillets with a sweet and savory honey garlic butter glaze.',
    ingredients: [
      { item: 'Salmon fillets', amount: '4 pieces' },
      { item: 'Honey', amount: '1/3 cup' },
      { item: 'Soy sauce', amount: '2 tbsp' },
      { item: 'Lemon juice', amount: '1 tbsp' },
      { item: 'Garlic', amount: '4 cloves, minced' },
      { item: 'Butter', amount: '2 tbsp' }
    ],
    instructions: [
      'Season salmon with salt and pepper.',
      'Sear salmon in a pan with butter for 5 minutes per side.',
      'In a small bowl, whisk honey, soy sauce, lemon, and garlic.',
      'Pour glaze over salmon and simmer until thickened.'
    ],
    cookingTime: '15 mins',
    servings: 2,
    difficulty: 'Intermediate',
    category: 'Seafood',
    imageUrl: 'https://picsum.photos/seed/salmon/800/600'
  },
  {
    id: '3',
    title: 'Truffle Mushroom Risotto',
    description: 'Creamy Arborio rice slow-cooked with earthy wild mushrooms and a hint of truffle oil.',
    ingredients: [
      { item: 'Arborio rice', amount: '1.5 cups' },
      { item: 'Mixed mushrooms', amount: '300g' },
      { item: 'Vegetable broth', amount: '4 cups' },
      { item: 'Shallots', amount: '2, minced' },
      { item: 'White wine', amount: '1/2 cup' },
      { item: 'Truffle oil', amount: '1 tsp' }
    ],
    instructions: [
      'Sauté shallots and mushrooms until browned.',
      'Add rice and toast for 2 minutes.',
      'Deglaze with wine, then add broth one ladle at a time.',
      'Stir continuously until rice is creamy. Finish with truffle oil.'
    ],
    cookingTime: '40 mins',
    servings: 4,
    difficulty: 'Advanced',
    category: 'Italian',
    imageUrl: 'https://picsum.photos/seed/risotto/800/600'
  }
];

export const CATEGORIES = ['All', 'Pasta', 'Seafood', 'Italian', 'Healthy', 'Quick', 'Desserts'];
