import { useCallback, useEffect, useState } from 'react'
import { apiRequest } from '../services/api.js'
import { AuthContext } from './authContext.js'

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  const refreshUser = useCallback(async () => {
    try {
      const response = await apiRequest('/auth/me')
      setUser(response.data.user)
      return response.data.user
    } catch {
      setUser(null)
      return null
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    Promise.resolve().then(refreshUser)
  }, [refreshUser])

  async function signIn(credentials, accountType = 'customer') {
    const endpoint = accountType === 'admin' ? '/auth/admin/login' : '/auth/login'
    const response = await apiRequest(endpoint, { method: 'POST', body: credentials })
    setUser(response.data.user)
    return response.data.user
  }

  async function signUp(details) {
    const response = await apiRequest('/auth/register', { method: 'POST', body: details })
    setUser(response.data.user)
    return response.data.user
  }

  async function signOut() {
    try {
      await apiRequest('/auth/logout', { method: 'POST' })
    } finally {
      setUser(null)
    }
  }

  async function toggleSavedProduct(product) {
    if (!user) throw new Error('Sign in to save instruments')
    if (!product?._id) throw new Error('This instrument is not available from the API yet')

    const saved = (user.savedProductIds || []).includes(product._id)
    const response = await apiRequest(`/users/me/saved-products/${product._id}`, { method: saved ? 'DELETE' : 'POST' })
    const savedProductIds = response.data.map((item) => item._id)
    setUser((currentUser) => currentUser ? { ...currentUser, savedProductIds } : currentUser)
    return !saved
  }

  const value = {
    user,
    loading,
    signIn,
    signUp,
    signOut,
    refreshUser,
    toggleSavedProduct,
    isProductSaved: (productId) => Boolean(user?.savedProductIds?.includes(productId)),
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
