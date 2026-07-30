import React, {useState, useEffect} from 'react'
import axios from 'axios'

const API = 'http://localhost:4000'
const DEMO_EMAIL = 'admin@example.com'
const DEMO_PASS = 'password'

function Login({onAuth}){
  const [email,setEmail] = useState('')
  const [pass,setPass] = useState('')
  const [err,setErr] = useState('')
  function submit(e){
    e.preventDefault()
    if(email === DEMO_EMAIL && pass === DEMO_PASS){
      onAuth({email})
    } else setErr('Invalid credentials. Use admin@example.com / password')
  }
  return (
    <form onSubmit={submit} className="max-w-sm mx-auto p-4 border rounded">
      <h2 className="text-xl font-semibold mb-3">Admin Login</h2>
      {err && <div className="text-red-600 mb-2">{err}</div>}
      <input className="w-full mb-2 p-2 border" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
      <input className="w-full mb-2 p-2 border" placeholder="Password" value={pass} onChange={e=>setPass(e.target.value)} type="password" />
      <button className="w-full bg-blue-600 text-white p-2 rounded">Login</button>
    </form>
  )
}

export default function Admin(){
  const [user, setUser] = useState(null)
  const [products, setProducts] = useState([])
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState({title:'', price:0, image:''})

  useEffect(()=>{
    if(user) fetchProducts()
  },[user])

  function fetchProducts(){
    axios.get(`${API}/products`).then(r=>setProducts(r.data)).catch(()=>setProducts([]))
  }

  function startCreate(){ setEditing(null); setForm({title:'', price:0, image:''}) }
  function startEdit(p){ setEditing(p); setForm({title:p.title, price:p.price, image:p.image}) }

  function save(){
    if(editing){
      axios.put(`${API}/products/${editing.id}`, {...editing, ...form}).then(()=>fetchProducts())
    } else {
      axios.post(`${API}/products`, {...form}).then(()=>fetchProducts())
    }
  }

  function remove(id){
    if(!confirm('Delete product?')) return
    axios.delete(`${API}/products/${id}`).then(()=>fetchProducts())
  }

  if(!user) return <div className="container mx-auto px-4 py-8"><Login onAuth={setUser} /></div>

  return (
    <main className="container mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Admin Panel</h1>
        <div>
          <button onClick={()=>setUser(null)} className="px-3 py-1 border rounded">Logout</button>
        </div>
      </div>

      <section className="mb-6">
        <h2 className="font-semibold mb-2">Products</h2>
        <div className="mb-4">
          <button onClick={startCreate} className="px-3 py-1 bg-green-600 text-white rounded">New Product</button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {products.map(p=> (
            <div key={p.id} className="p-3 border rounded">
              <img src={p.image} alt={p.title} className="w-full h-36 object-cover mb-2" />
              <h3 className="font-medium">{p.title}</h3>
              <div className="flex gap-2 mt-2">
                <button onClick={()=>startEdit(p)} className="px-2 py-1 bg-blue-600 text-white rounded">Edit</button>
                <button onClick={()=>remove(p.id)} className="px-2 py-1 bg-red-600 text-white rounded">Delete</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="font-semibold mb-2">Product Editor</h2>
        <div className="max-w-md">
          <input className="w-full p-2 border mb-2" placeholder="Title" value={form.title} onChange={e=>setForm({...form, title:e.target.value})} />
          <input className="w-full p-2 border mb-2" placeholder="Image URL" value={form.image} onChange={e=>setForm({...form, image:e.target.value})} />
          <input className="w-full p-2 border mb-2" placeholder="Price" type="number" value={form.price} onChange={e=>setForm({...form, price: parseFloat(e.target.value)})} />
          <div className="flex gap-2">
            <button onClick={save} className="px-3 py-1 bg-blue-600 text-white rounded">Save</button>
            <button onClick={()=>{setEditing(null); setForm({title:'',price:0,image:''})}} className="px-3 py-1 border rounded">Clear</button>
          </div>
        </div>
      </section>
    </main>
  )
}
