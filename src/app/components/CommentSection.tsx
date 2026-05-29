"use client"
import React, { useState, useEffect } from 'react'
import axios from 'axios'

export default function CommentSection({ productId }) {
  const [comments, setComments] = useState([])
  const [newComment, setNewComment] = useState('')
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [isClient, setIsClient] = useState(false)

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
    loadComments()
  }, [productId])

  const loadComments = async () => {
    try {
      const res = await axios.get(`/api/comments/${productId}`)
      setComments(res.data)
    } catch (err) {
      console.error('Error loading comments:', err)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!user) {
      setError('Debes iniciar sesión para comentar')
      return
    }

    if (!newComment.trim()) {
      setError('El comentario no puede estar vacío')
      return
    }

    setLoading(true)
    setError('')
    
    try {
      await axios.post('/api/comments', {
        user_id: user.id,
        product_id: productId,
        comment: newComment
      })
      setNewComment('')
      loadComments()
    } catch (err: any) {
      setError(err.response?.data?.message || 'Error al enviar comentario')
    } finally {
      setLoading(false)
    }
  }

  if (!isClient) return null

  return (
    <div className="mt-8 bg-white shadow-md rounded-md p-6">
      <h3 className="text-2xl font-bold mb-6">Comentarios</h3>

      {/* Formulario de comentarios */}
      {user ? (
        <form onSubmit={handleSubmit} className="mb-6">
          <label className="block text-gray-700 text-sm font-bold mb-2">
            Comenta como <span className="text-blue-500">{user.name}</span>
          </label>
          {error && <p className="text-red-500 text-sm mb-2">{error}</p>}
          <textarea
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            placeholder="Escribe tu comentario aquí..."
            className="w-full border rounded p-3 mb-3 h-24 focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
          <button
            disabled={loading}
            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded disabled:opacity-50"
          >
            {loading ? 'Enviando...' : 'Comentar'}
          </button>
        </form>
      ) : (
        <p className="text-gray-600 mb-6">
          <a href="/login" className="text-blue-500 hover:text-blue-700 font-bold">
            Inicia sesión
          </a>
          {' '}para comentar
        </p>
      )}

      {/* Lista de comentarios */}
      <div className="space-y-4">
        {comments.length === 0 ? (
          <p className="text-gray-500">No hay comentarios aún</p>
        ) : (
          comments.map((comment) => (
            <div key={comment.id} className="border-l-4 border-blue-500 pl-4 py-2 bg-gray-50 rounded">
              <div className="flex justify-between items-start">
                <div>
                  <p className="font-bold text-gray-800">{comment.user_name}</p>
                  <p className="text-gray-500 text-xs">
                    {new Date(comment.created_at).toLocaleDateString('es-ES', { 
                      year: 'numeric', 
                      month: 'long', 
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </p>
                </div>
              </div>
              <p className="text-gray-700 mt-2">{comment.comment}</p>
            </div>
          ))
        )}
      </div>
    </div>
  )
}