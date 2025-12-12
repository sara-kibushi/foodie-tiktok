'use client';

import { Clock, Users, ChefHat } from 'lucide-react';
import { Recipe } from '@/types';

interface RecipeCardProps {
  recipe: Recipe;
}

export default function RecipeCard({ recipe }: RecipeCardProps) {
  return (
    <div className="bg-white/10 rounded-lg p-4 border border-white/20">
      <div className="flex items-center gap-2 mb-3">
        <ChefHat className="w-5 h-5 text-primary" />
        <h3 className="text-lg font-semibold text-white">{recipe.title}</h3>
      </div>

      <div className="flex gap-4 mb-4 text-white/80 text-sm">
        <div className="flex items-center gap-1">
          <Clock className="w-4 h-4" />
          <span>{recipe.cookingTime}分</span>
        </div>
        <div className="flex items-center gap-1">
          <Users className="w-4 h-4" />
          <span>{recipe.servingSize}人前</span>
        </div>
      </div>

      <div className="mb-4">
        <h4 className="text-white font-semibold mb-2 text-sm">材料</h4>
        <ul className="space-y-1">
          {recipe.ingredients.map((ingredient, index) => (
            <li key={index} className="text-white/80 text-sm">
              • {ingredient}
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h4 className="text-white font-semibold mb-2 text-sm">作り方</h4>
        <ol className="space-y-2">
          {recipe.instructions.map((instruction, index) => (
            <li key={index} className="text-white/80 text-sm flex gap-2">
              <span className="flex-shrink-0 w-6 h-6 bg-primary rounded-full flex items-center justify-center text-white text-xs font-semibold">
                {index + 1}
              </span>
              <span>{instruction}</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
