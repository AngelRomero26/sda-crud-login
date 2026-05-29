"use client"
import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

function Navbar() {
  const [user, setUser] = useState(null)
  const [isClient, setIsClient] = useState(false)
  const router = useRouter()

  useEffect(() => {
    setIsClient(true)
    const userData = localStorage.getItem('user')
    if (userData) {
      try {
        setUser(JSON.parse(userData))
      } catch (e) {
        console.error('Error parsing user data:', e)
      }
    }
  }, [])

  const handleLogout = () => {
    localStorage.removeItem('user')
    setUser(null)
    router.push('/')
    router.refresh()
  }

  if (!isClient) return null

  return (
    <nav className='bg-slate-800 text-white py-3 mb-2'>
        <div className="container mx-auto flex justify-between items-center">
            <Link href="/"> 
                <h3 className='text-3xl font-bold'>NextMySQL</h3>
            </Link>

            <ul className='flex gap-6 items-center'>
                {user && (
                  <li>
                      <Link href="/new" className='text-sky-500 hover:text-sky-400 font-medium'>
                          Nuevo Producto
                      </Link>
                  </li>
                )}
                
                {user ? (
                  <>
                    <li className='text-white'>
                      Bienvenido, <span className='font-bold'>{user?.name || 'Usuario'}</span>
                    </li>
                    <li>
                      <button 
                        onClick={handleLogout}
                        className='bg-red-500 hover:bg-red-600 px-4 py-2 rounded font-medium'
                      >
                        Cerrar Sesión
                      </button>
                    </li>
                  </>
                ) : (
                  <>
                    <li>
                        <Link href="/login" className='text-sky-500 hover:text-sky-400 font-medium'>
                            Iniciar Sesión
                        </Link>
                    </li>
                    <li>
                        <Link href="/register" className='bg-sky-500 hover:bg-sky-600 px-4 py-2 rounded font-medium'>
                            Registrarse
                        </Link>
                    </li>
                  </>
                )}
            </ul>
        </div>
    </nav>
  )
}

export default Navbar

