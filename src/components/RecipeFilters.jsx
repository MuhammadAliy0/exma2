import React from 'react'

export default function RecipeFilters({ params, setParams, onClear }){
  const set = (k,v) => setParams(prev => ({ ...prev, [k]: v }))

  return (
    <div className="bg-white p-4 rounded-lg shadow-sm">
      <div className="flex gap-4 flex-wrap">
        <div>
          <label className="block text-xs">Max prep (min)</label>
          <input type="number" value={params.maxPrep || ''} onChange={e => set('maxPrep', e.target.value)} className="mt-1 p-2 border rounded w-24" />
        </div>
        <div>
          <label className="block text-xs">Max cook (min)</label>
          <input type="number" value={params.maxCook || ''} onChange={e => set('maxCook', e.target.value)} className="mt-1 p-2 border rounded w-24" />
        </div>
        <div>
          <label className="block text-xs">Diet</label>
          <select value={params.diet || ''} onChange={e => set('diet', e.target.value)} className="mt-1 p-2 border rounded">
            <option value="">Any</option>
            <option value="vegetarian">Vegetarian</option>
            <option value="vegan">Vegan</option>
            <option value="gluten-free">Gluten-free</option>
          </select>
        </div>
        <div className="ml-auto flex items-end gap-2">
          <button onClick={onClear} className="px-3 py-2 border rounded">Clear</button>
        </div>
      </div>
    </div>
  )
}
