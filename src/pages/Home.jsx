import React, {useEffect, useState} from 'react'
import axios from 'axios'

const API = 'http://localhost:4000'

function ProductCard({p}){
  return (
    <div className="bg-white rounded-lg shadow p-4">
      <img src={p.image} alt={p.title} className="w-full h-48 object-cover mb-3" loading="lazy" />
      <h3 className="font-medium text-gray-800 text-sm truncate">{p.title}</h3>
      <div className="flex items-center gap-2 mt-1">
        <span className="text-lg font-bold text-gray-800">${p.price}</span>
        {p.oldPrice && <span className="text-sm text-gray-400 line-through">${p.oldPrice}</span>}
      </div>
    </div>
  )
}

export default function Home(){
  const [products, setProducts] = useState([])

  useEffect(()=>{
    axios.get(`${API}/products`).then(r=>setProducts(r.data)).catch(()=>{
      // fallback to local sample if API not running
      setProducts([])
    })
  },[])

  return (
    <main className="container mx-auto px-4 py-8">
      <section className="text-center py-12">
        <h1 className="text-4xl font-bold">Big Savings on <span className="text-blue-600">Today's Deals</span></h1>
        <p className="text-gray-600 mt-3">Shop the best products at unbeatable prices.</p>
      </section>

      <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.length === 0 && <div className="col-span-full text-center text-gray-500">No products found — start the JSON Server: npm run start:api</div>}
        {products.map(p=> <ProductCard key={p.id} p={p} />)}
      </section>
    </main>
  )
}
