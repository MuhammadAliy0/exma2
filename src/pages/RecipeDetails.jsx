import React, { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import axios from '../api/axios'
import SkeletonCard from '../components/SkeletonCard'
import IngredientsList from '../components/IngredientsList'
import InstructionsList from '../components/InstructionsList'

export default function RecipeDetails(){
  const { id } = useParams()
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(()=>{
    async function fetch(){
      setLoading(true)
      try{
        const res = await axios.get(`/recipes/${id}`)
        setData(res.data)
      }catch(err){ setError(err) }
      finally{ setLoading(false) }
    }
    fetch()
  }, [id])

  if (loading) return <SkeletonCard />
  if (error) return <div className="text-red-600">{error.message || 'Error'}</div>
  if (!data) return null

  const recipe = data.data || data

  return (
    <article className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2">
        <img src={recipe.image} alt={recipe.title} className="w-full rounded" />
        <h1 className="text-2xl font-bold mt-4">{recipe.title}</h1>
        <p className="text-slate-600 mt-2">{recipe.description}</p>

        <section className="mt-6">
          <h2 className="font-semibold">Ingredients</h2>
          <IngredientsList items={recipe.ingredients || []} />
        </section>

        <section className="mt-6">
          <h2 className="font-semibold">Instructions</h2>
          <InstructionsList steps={recipe.instructions || []} />
        </section>
      </div>

      <aside className="lg:col-span-1 bg-white p-4 rounded shadow">
        <div>Prep: {recipe.prepTime}</div>
        <div>Cook: {recipe.cookTime}</div>
        <div className="mt-4"><Link to="/recipes" className="text-indigo-600">Back to recipes</Link></div>
      </aside>
    </article>
  )
}
