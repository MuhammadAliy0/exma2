import React from 'react'
export default function IngredientsList({ items }){
  return (
    <ul className="list-disc ml-5 space-y-1">
      {items.map((it, idx) => <li key={idx}>{it}</li>)}
    </ul>
  )
}
