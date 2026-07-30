import React from 'react'
import { Link } from 'react-router-dom'

export default function Header(){
  return (
    <header className="bg-white shadow-sm sticky top-0 z-40">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="text-2xl font-bold text-gray-800 flex items-center gap-2">
          <span className="text-blue-600">eSeller</span>Store
        </Link>
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
          <Link to="/" className="hover:text-blue-600">Home</Link>
          <Link to="/admin" className="hover:text-blue-600">Admin</Link>
        </nav>
        <div className="md:hidden">
          <Link to="/admin" className="text-sm px-3 py-2 bg-blue-600 text-white rounded">Admin</Link>
        </div>
      </div>
    </header>
  )
}
