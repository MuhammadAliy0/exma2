import React from 'react'
import { NavLink } from 'react-router-dom'

export default function Header(){
  return (
    <header className="bg-gradient-to-r from-indigo-700 to-slate-800 text-white">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-indigo-700 font-bold">HR</div>
          <span className="font-semibold">Healthy Recipe Finder</span>
        </div>
        <nav className="flex items-center gap-4">
          <NavLink to="/" end className={({isActive}) => isActive ? 'underline' : ''}>Home</NavLink>
          <NavLink to="/recipes" className={({isActive}) => isActive ? 'underline' : ''}>Recipes</NavLink>
          <NavLink to="/about" className={({isActive}) => isActive ? 'underline' : ''}>About</NavLink>
          <a href="/recipes" className="ml-4 bg-white text-indigo-700 px-4 py-2 rounded">Browse recipes</a>
        </nav>
      </div>
    </header>
  )
}
