import { createContext, useContext, useState, useEffect, ReactNode } from 'react'

interface User {
  id: string
  name: string
  email: string
  role: 'admin' | 'user' | 'viewer'
  avatar?: string | null
}

interface AuthState {
  user: User | null
  isAuthenticated: boolean
  token: string | null
}

interface AuthContextValue extends AuthState {
  login: (email: string, password: string) => Promise<boolean>
  logout: () => void
}

const AuthContext = createContext<AuthContextValue | null>(null)

const DEMO_USERS: Array<User & { password: string }> = [
  {
    id: 'user-1',
    name: 'Alex Johnson',
    email: 'demo@example.com',
    password: 'Demo@1234',
    role: 'admin',
    avatar: null,
  },
]

export function AuthProvider({ children }: { children: ReactNode }) {
  const [auth, setAuth] = useState<AuthState>(() => {
    // Restore from localStorage (also allows test injection via localStorage)
    try {
      const stored = localStorage.getItem('auth')
      if (stored) return JSON.parse(stored)
    } catch {}
    return { user: null, isAuthenticated: false, token: null }
  })

  // Sync to localStorage whenever auth state changes
  useEffect(() => {
    localStorage.setItem('auth', JSON.stringify(auth))
  }, [auth])

  const login = async (email: string, password: string): Promise<boolean> => {
    // Simulate async API call
    await new Promise((r) => setTimeout(r, 400))

    const user = DEMO_USERS.find(
      (u) => u.email === email && u.password === password
    )

    if (user) {
      const { password: _, ...userWithoutPassword } = user
      const newAuth: AuthState = {
        user: userWithoutPassword,
        isAuthenticated: true,
        token: `demo-token-${Date.now()}`,
      }
      setAuth(newAuth)
      return true
    }
    return false
  }

  const logout = () => {
    setAuth({ user: null, isAuthenticated: false, token: null })
    localStorage.removeItem('auth')
  }

  return (
    <AuthContext.Provider value={{ ...auth, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider')
  return ctx
}
