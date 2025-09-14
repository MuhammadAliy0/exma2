import { useState, useEffect } from 'react'
import axios from '../api/axios'

export default function useRecipes({ searchParams }){
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(()=>{
    async function fetchData(){
      setLoading(true)
      setError(null)
      try{
        const res = await axios.get('/recipes', { params: searchParams })
        // expected format: { data: [...], meta: { ... } }
        setData(res.data)
      }catch(err){
        setError(err)
      }finally{ setLoading(false) }
    }
    fetchData()
  }, [JSON.stringify(searchParams)])

  return { data, loading, error }
}
