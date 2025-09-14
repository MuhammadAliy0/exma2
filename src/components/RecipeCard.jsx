import React from 'react'
import { Link } from 'react-router-dom'

export default function RecipeCard({ recipe }){
  return (
    <article className="border rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition">
      <Link to={`/recipes/${recipe.id}`} className="block">
        <img src={recipe.image} alt={recipe.title} className="w-full h-44 object-cover" />
        <div className="p-4">
          <h3 className="font-semibold text-lg">{recipe.title}</h3>
          <p className="text-sm text-slate-600 mt-1">{recipe.shortDescription}</p>
          <div className="mt-3 text-xs text-slate-500">Prep: {recipe.prepTime} • Cook: {recipe.cookTime}</div>
        </div>
      </Link>
    </article>
  )
}
