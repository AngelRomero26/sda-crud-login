"use client"
import React, { useState } from 'react'
import Link from 'next/link'
import axios from 'axios'
import { useRouter } from 'next/navigation'

export default function RegisterPage() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      const res = await axios.post('/api/auth/register', { name, email, password })
      console.log(res.data)
      alert('Registro exitoso. Por favor inicia sesión')
      router.push('/login')
    } catch (err: any) {
      setError(err.response?.data?.message || 'Error al registrarse')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex justify-center items-center h-[calc(100vh-10rem)]">
      <div className="bg-white shadow-md rounded-md px-8 pt-6 pb-8 mb-4 w-96">
        <h2 className="text-2xl font-bold mb-6">Registrarse</h2>
        
        {error && <p className="text-red-500 mb-4">{error}</p>}
        
        <form onSubmit={handleSubmit}>
          <label className="block text-gray-700 text-sm font-bold mb-2">Nombre:</label>
          <input 
            type="text" 
            placeholder="Tu nombre"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="shadow appearance-none border rounded w-full py-2 px-3 mb-4"
            required
          />

          <label className="block text-gray-700 text-sm font-bold mb-2">Email:</label>
          <input 
            type="email" 
            placeholder="tu@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="shadow appearance-none border rounded w-full py-2 px-3 mb-4"
            required
          />

          <label className="block text-gray-700 text-sm font-bold mb-2">Contraseña:</label>
          <input 
            type="password" 
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="shadow appearance-none border rounded w-full py-2 px-3 mb-6"
            required
          />

          <button disabled={loading} className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded w-full disabled:opacity-50">
            {loading ? 'Registrando...' : 'Registrarse'}
          </button>
        </form>

        <p className="text-center mt-4">
          ¿Ya tienes cuenta? <Link href="/login" className="text-blue-500 hover:text-blue-700">Inicia sesión</Link>
        </p>
      </div>
    </div>
  )
}