import React, { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import RecipeCard from '../components/RecipeCard'
import RecipeFilters from '../components/RecipeFilters'
import SkeletonCard from '../components/SkeletonCard'
import useRecipes from '../hooks/useRecipes'
import { buildQueryObject } from '../utils/query'

export default function Recipes(){
  const [searchParams, setSearchParams] = useSearchParams()
  const paramsObj = useMemo(()=> buildQueryObject(searchParams), [searchParams.toString()])
  const { data, loading, error } = useRecipes({ searchParams: paramsObj })

  const setParams = (fnOrObj) => {
    const next = typeof fnOrObj === 'function' ? fnOrObj(paramsObj) : { ...paramsObj, ...fnOrObj }
    Object.keys(next).forEach(k => { if (next[k] === '' || next[k] == null) delete next[k] })
    setSearchParams(next)
  }

  const onClear = () => setSearchParams({})

  return (
    <div className="space-y-6">
      <RecipeFilters params={paramsObj} setParams={setParams} onClear={onClear} />

      {loading && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {Array.from({length:6}).map((_,i)=> <SkeletonCard key={i} />)}
        </div>
      )}

      {error && <div className="text-red-600">{error.message || 'Something went wrong'}</div>}

      {data && data.data && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {data.data.map(r => <RecipeCard key={r.id} recipe={r} />)}
        </div>
      )}

      {data && data.data && data.data.length === 0 && (
        <div className="text-center text-slate-600">No recipes found. Try clearing filters.</div>
      )}
    </div>
  )
}
