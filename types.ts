
export interface Ingredient {
  amount: string;
  name: string;
}

export interface Recipe {
  recipeName: string;
  description: string;
  ingredients: Ingredient[];
  instructions: string[];
  amharicInstructions?: string[];
  prepTime: string;
  cookTime: string;
}