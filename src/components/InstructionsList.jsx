import React from 'react'
export default function InstructionsList({ steps }){
  return (
    <ol className="list-decimal ml-5 space-y-2">
      {steps.map((s, i) => <li key={i}>{s}</li>)}
    </ol>
  )
}
