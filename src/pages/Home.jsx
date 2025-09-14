import React from 'react'
import { Link } from 'react-router-dom'

export default function Home(){
  return (
    <section>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
        <div>
          <h1 className="text-3xl font-bold">Healthy, quick & clean recipes</h1>
          <p className="mt-4 text-slate-600">Find recipes with minimal ingredients and short prep time.</p>
          <Link to="/recipes" className="mt-6 inline-block bg-indigo-600 text-white px-5 py-3 rounded">Browse recipes</Link>
        </div>
        <div>
          <img src="/hero.jpg" alt="Healthy food" className="w-full rounded-lg shadow" />
        </div>
      </div>
    </section>
  )
}
