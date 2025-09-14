import React from 'react'
export default function SkeletonCard(){
  return (
    <div className="animate-pulse border rounded-lg p-4">
      <div className="bg-slate-200 h-40 w-full mb-4"></div>
      <div className="h-4 bg-slate-200 mb-2 w-3/4"></div>
      <div className="h-3 bg-slate-200 w-1/2"></div>
    </div>
  )
}
