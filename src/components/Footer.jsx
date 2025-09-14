import React from 'react'
export default function Footer(){
  return (
    <footer className="bg-slate-50 py-6 text-center text-sm text-slate-600">
      © {new Date().getFullYear()} Healthy Recipe Finder
    </footer>
  )
}
