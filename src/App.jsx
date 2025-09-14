import React, { Suspense, lazy } from 'react'
import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Recipes from './pages/Recipes'
const About = lazy(() => import('./pages/About'))
const RecipeDetails = lazy(() => import('./pages/RecipeDetails'))

export default function App(){
  return (
    <Layout>
      <Suspense fallback={<div className="p-8">Loading...</div>}>
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/about" element={<About/>} />
          <Route path="/recipes" element={<Recipes/>} />
          <Route path="/recipes/:id" element={<RecipeDetails/>} />
        </Routes>
      </Suspense>
    </Layout>
  )
}
