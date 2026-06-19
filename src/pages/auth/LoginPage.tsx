import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { Mail, Lock, Eye, EyeOff, ArrowRight } from 'lucide-react'
import { useAuthStore } from '../../store/auth.store'
import { Button } from '../../components/ui/Button'
import { Input } from '../../components/ui/Input'

export const LoginPage: React.FC = () => {
  const navigate = useNavigate()
  const { login } = useAuthStore()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPass, setShowPass] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    await new Promise((r) => setTimeout(r, 600))
    const ok = login(email, password)
    setLoading(false)
    if (ok) {
      navigate('/dashboard', { replace: true })
    } else {
      setError('Invalid email or password. Try the demo credentials below.')
    }
  }

  return (
    <div>
      <h2 className="text-2xl font-bold text-white mb-1">Welcome back</h2>
      <p className="text-gray-400 mb-8">Sign in to your XARA account</p>

      {error && (
        <div className="mb-4 px-4 py-3 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 text-sm">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <Input
          label="Email address"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@company.com"
          leftIcon={<Mail className="w-4 h-4" />}
          required
          autoFocus
        />
        <Input
          label="Password"
          type={showPass ? 'text' : 'password'}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter your password"
          leftIcon={<Lock className="w-4 h-4" />}
          rightIcon={
            <button type="button" onClick={() => setShowPass((p) => !p)}>
              {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          }
          required
        />

        <Button type="submit" loading={loading} size="lg" rightIcon={<ArrowRight className="w-4 h-4" />} className="mt-2 w-full">
          Sign In
        </Button>
      </form>

      {/* Demo credentials */}
      <div className="mt-6 p-4 rounded-xl bg-dark-600/60 border border-dark-400">
        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Demo Credentials</p>
        {[
          { label: 'Super Admin', email: 'super@xara.com', pass: 'super123', color: 'text-brand-400' },
          { label: 'Company Admin', email: 'admin@company.com', pass: 'admin123', color: 'text-emerald-400' },
        ].map((cred) => (
          <button
            key={cred.email}
            type="button"
            onClick={() => { setEmail(cred.email); setPassword(cred.pass); setError('') }}
            className="w-full text-left mb-2 last:mb-0 px-3 py-2 rounded-lg bg-dark-500 hover:bg-dark-400 transition-colors"
          >
            <span className={`text-xs font-semibold ${cred.color}`}>{cred.label}</span>
            <span className="block text-xs text-gray-400 mt-0.5">{cred.email} / {cred.pass}</span>
          </button>
        ))}
      </div>

      <p className="mt-6 text-center text-sm text-gray-500">
        Don't have an account?{' '}
        <Link to="/register" className="text-brand-400 hover:text-brand-300 font-medium">Register</Link>
      </p>
    </div>
  )
}
